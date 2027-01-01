import exportParser from '../exportParser.js';
import iterateJsdoc from '../iterateJsdoc.js';
import {
  getJSDocComment,
  parseComment,
} from '@es-joy/jsdoccomment';

/**
 * We can skip checking for a throws value, in case the documentation is inherited
 * or the method is either a constructor or an abstract method.
 * @param {import('../iterateJsdoc.js').Utils} utils a reference to the utils which are used to probe if a tag is present or not.
 * @returns {boolean} true in case deep checking can be skipped; otherwise false.
 */
const canSkip = (utils) => {
  return utils.hasATag([
    // inheritdoc implies that all documentation is inherited
    // see https://jsdoc.app/tags-inheritdoc.html
    //
    // Abstract methods are by definition incomplete,
    // so it is not necessary to document that they throw an error.
    'abstract',
    'virtual',

    // The designated type can itself document `@throws`
    'satisfies',
    'type',
  ]) ||
    utils.avoidDocs(false);
};

/**
 * Calls made by the statements of a function which are able to escape it, i.e.,
 * not those in nested functions (other than ones called where they are
 * written), classes, or a `try` block with a `catch`.
 * @param {import('@typescript-eslint/types').TSESTree.Node|null|undefined} root
 * @param {import('eslint').SourceCode.VisitorKeys} visitorKeys
 * @returns {import('@typescript-eslint/types').TSESTree.CallExpression[]}
 */
const getEscapingCalls = (root, visitorKeys) => {
  /** @type {import('@typescript-eslint/types').TSESTree.CallExpression[]} */
  const calls = [];

  // A stack rather than recursion, as a long `a() + a()` chain or `else if`
  //  ladder nests deeply enough to overflow the call stack
  const stack = [
    root,
  ];
  while (stack.length) {
    const node = stack.pop();
    if (!node || [
      'ArrowFunctionExpression',
      'ClassBody',
      'FunctionDeclaration',
      'FunctionExpression',
    ].includes(node.type)) {
      continue;
    }

    if (node.type === 'CallExpression') {
      calls.push(node);
      const {
        callee,
      } = node;
      if ((callee.type === 'ArrowFunctionExpression' || callee.type === 'FunctionExpression') &&
        !callee.async && !callee.generator) {
        stack.push(callee.body);
      }
    }

    const keys = node.type === 'TryStatement' && node.handler ?
      [
        'handler', 'finalizer',
      ] :
      /* c8 ignore next -- A parser may not list its own node types */
      visitorKeys[node.type] ?? [];
    for (const key of keys) {
      const child = /** @type {Record<string, import('@typescript-eslint/types').TSESTree.Node>} */ (
        /** @type {unknown} */ (node)
      )[key];
      for (const item of [
        child,
      ].flat()) {
        stack.push(item);
      }
    }
  }

  return calls;
};

/**
 * Whether calling the name runs a function of this file which documents that it
 * throws.
 * @param {import('@typescript-eslint/types').TSESTree.CallExpression} call
 * @param {import('eslint').Rule.RuleContext} context
 * @param {import('../iterateJsdoc.js').Settings} settings
 * @param {string[]} tagNames
 * @returns {boolean}
 */
const callsDocumentedThrower = (call, context, settings, tagNames) => {
  const {
    callee,
  } = call;
  if (callee.type !== 'Identifier') {
    return false;
  }

  const {
    sourceCode,
  } = context;

  /** @type {import('eslint').Scope.Scope|null} */
  let scope = (sourceCode.getScope &&
  /* c8 ignore next 3 */
  sourceCode.getScope(/** @type {import('estree').Node} */ (/** @type {unknown} */ (call)))) ||
  // @ts-expect-error ESLint 8
  context.getScope();
  while (scope && !scope.set.has(callee.name)) {
    scope = scope.upper;
  }

  // Each definition, as TypeScript overloads may carry the documentation
  return Boolean(scope?.set.get(callee.name)?.defs.some((def) => {
    const func = /** @type {import('@typescript-eslint/types').TSESTree.FunctionExpression} */ (
      def.type === 'Variable' && def.parent?.kind === 'const' &&
        def.node.id.type === 'Identifier' ?
        def.node.init :
        def.type === 'FunctionName' && def.node
    );

    // Calling an async or generator function does not throw
    if (!func || func.async || func.generator || ![
      'ArrowFunctionExpression',
      'FunctionDeclaration',
      'FunctionExpression',
      'TSDeclareFunction',
    ].includes(func.type)) {
      return false;
    }

    const comment = getJSDocComment(sourceCode, func, settings);
    return Boolean(comment) && parseComment(
      /** @type {import('estree').Comment} */ (comment),
    ).tags.some(({
      tag,
      type,
    }) => {
      return tagNames.includes(tag) && type.trim() !== 'never';
    });
  }));
};

export default iterateJsdoc(({
  context,
  node,
  report,
  settings,
  sourceCode,
  utils,
}) => {
  // A preflight check. We do not need to run a deep check for abstract
  //  functions.
  if (canSkip(utils)) {
    return;
  }

  const {
    checkLocalCalls = false,
    publicOnly = false,
  } = context.options[0] || {};

  const tagName = /** @type {string} */ (utils.getPreferredTagName({
    tagName: 'throws',
  }));
  if (!tagName) {
    return;
  }

  const tags = utils.getTagsWithAliases(tagName);
  const iteratingFunction = utils.isIteratingFunction();

  // In case the code returns something, we expect a return value in JSDoc.
  const [
    tag,
  ] = tags;
  const missingThrowsTag = typeof tag === 'undefined' || tag === null;

  const hasThrowingCall = () => {
    const func = /** @type {import('@typescript-eslint/types').TSESTree.FunctionExpression} */ (
      /** @type {unknown} */ (node)
    );

    // What an async function calls ends up as a rejection
    return checkLocalCalls && !func.async &&
      getEscapingCalls(func.body, sourceCode.visitorKeys).some((call) => {
        return callsDocumentedThrower(call, context, settings, [
          tagName, 'exception', 'throws',
        ]);
      });
  };

  const shouldReport = () => {
    if (!missingThrowsTag) {
      if (tag.type.trim() === 'never' && iteratingFunction && utils.hasThrowValue()) {
        report(`JSDoc @${tagName} declaration set to "never" but throw value found.`);
      }

      return false;
    }

    // Only the missing tag is limited to exports; a wrong `@throws {never}` is
    //  still reported for functions which are not exported
    return iteratingFunction && (utils.hasThrowValue() || hasThrowingCall()) &&
      !exportParser.isSkippedAsNotPublic(publicOnly, node, sourceCode, settings);
  };

  if (shouldReport()) {
    report(`Missing JSDoc @${tagName} declaration.`);
  }
}, {
  contextDefaults: true,
  meta: {
    docs: {
      description: 'Requires that throw statements are documented with `@throws` tags.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-throws.md#repos-sticky-header',
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          checkLocalCalls: {
            default: false,
            description: `Also report a missing \`@throws\` when a function directly calls a
function declared in the same file whose JSDoc block has \`@throws\` (or
\`@exception\`) with a type other than \`never\`, unless the call is in a
\`try\` block having a \`catch\`. Calls of async, generator, imported and
member functions, or of functions declared with \`let\` or \`var\`, are not
checked. Defaults to \`false\`.`,
            type: 'boolean',
          },
          contexts: {
            description: `Set this to an array of strings representing the AST context
(or objects with optional \`context\` and \`comment\` properties) where you wish
the rule to be applied.

\`context\` defaults to \`any\` and \`comment\` defaults to no specific comment context.

Overrides the default contexts (\`ArrowFunctionExpression\`, \`FunctionDeclaration\`,
\`FunctionExpression\`). Set to \`"any"\` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., \`@callback\` or \`@function\` (or its aliases \`@func\` or
\`@method\`) (including those associated with an \`@interface\`).`,
            items: {
              anyOf: [
                {
                  type: 'string',
                },
                {
                  additionalProperties: false,
                  properties: {
                    comment: {
                      type: 'string',
                    },
                    context: {
                      type: 'string',
                    },
                  },
                  type: 'object',
                },
              ],
            },
            type: 'array',
          },
          exemptedBy: {
            description: `Array of tags (e.g., \`['type']\`) whose presence on the
document block avoids the need for a \`@throws\`. Defaults to an array
with \`inheritdoc\`. If you set this array, it will overwrite the default,
so be sure to add back \`inheritdoc\` if you wish its presence to cause
exemption of the rule.`,
            items: {
              type: 'string',
            },
            type: 'array',
          },
          publicOnly: {
            description: `This option will insist that a missing \`@throws\` is only reported for
functions that are exported from the module (a \`@throws\` declared as
\`never\` on a function which does throw is still reported).
May be a boolean or object. If set to \`true\`, the defaults below will be
used. If unset, reporting will not be limited to exports.

This object supports the following optional boolean keys (\`false\` unless
otherwise noted):

- \`ancestorsOnly\` - Optimization to only check node ancestors to check if node is exported
- \`esm\` - ESM exports are checked (Defaults to \`true\`)
- \`cjs\` - CommonJS exports are checked (Defaults to \`true\`)
- \`window\` - Window global exports are checked`,
            oneOf: [
              {
                default: false,
                type: 'boolean',
              },
              {
                additionalProperties: false,
                default: {},
                properties: {
                  ancestorsOnly: {
                    type: 'boolean',
                  },
                  cjs: {
                    type: 'boolean',
                  },
                  esm: {
                    type: 'boolean',
                  },
                  window: {
                    type: 'boolean',
                  },
                },
                type: 'object',
              },
            ],
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
