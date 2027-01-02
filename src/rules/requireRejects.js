import iterateJsdoc from '../iterateJsdoc.js';
import getArgumentParams from '../utils/getArgumentParams.js';

/**
 * Checks if a Promise executor calls its second parameter, be it directly or
 * in a nested function such as a callback
 * @param {import('estree').ArrowFunctionExpression|import('estree').FunctionExpression} executor
 * @param {import('eslint').Scope.ScopeManager} scopeManager
 * @returns {boolean}
 */
const callsRejector = (executor, scopeManager) => {
  const rejector = getArgumentParams(executor.params)[1];

  return scopeManager.getDeclaredVariables(executor).some(({
    identifiers,
    references,
  }) => {
    return identifiers[0] === rejector && references.some(({
      identifier,
    }) => {
      const parent = /** @type {import('estree').CallExpression} */ (
        /** @type {import('eslint').Rule.Node} */ (identifier).parent
      );

      return parent.type === 'CallExpression' && parent.callee === identifier;
    });
  });
};

/**
 * Checks if a node or its children contain Promise rejection patterns
 * @param {import('eslint').Rule.Node} node
 * @param {import('eslint').Scope.ScopeManager} scopeManager
 * @param {boolean} [innerFunction]
 * @param {boolean} [isAsync]
 * @returns {boolean}
 */
// eslint-disable-next-line complexity -- Temporary
const hasRejectValue = (node, scopeManager, innerFunction, isAsync) => {
  if (!node) {
    return false;
  }

  switch (node.type) {
    case 'ArrowFunctionExpression':
    case 'FunctionDeclaration':
    case 'FunctionExpression': {
      // For inner functions in async contexts, check if they throw
      // (they could be called and cause rejection)
      if (innerFunction) {
        // Preserve the enclosing function's async context when checking nested
        //   functions, at any depth
        return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.body), scopeManager, true, isAsync);
      }

      // This is the top-level function we're checking
      return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.body), scopeManager, true, node.async);
    }

    // The documented function rejects along with a promise it awaits
    case 'AwaitExpression': {
      return isAsync === true &&
        hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.argument), scopeManager, innerFunction, isAsync);
    }

    case 'BlockStatement': {
      return node.body.some((bodyNode) => {
        return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (bodyNode), scopeManager, innerFunction, isAsync);
      });
    }

    case 'CallExpression': {
      // Check for Promise.reject()
      if (node.callee.type === 'MemberExpression' &&
          node.callee.object.type === 'Identifier' &&
          node.callee.object.name === 'Promise' &&
          node.callee.property.type === 'Identifier' &&
          node.callee.property.name === 'reject') {
        return true;
      }

      // Check for reject() call (in Promise executor context)
      if (node.callee.type === 'Identifier' && node.callee.name === 'reject') {
        return true;
      }

      // Check if this is calling an inner function that might reject
      if (innerFunction && node.callee.type === 'Identifier') {
        // We found a function call inside - check if it could be calling a function that rejects
        // We'll handle this in function body traversal
        return false;
      }

      return false;
    }

    case 'ConditionalExpression': {
      return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.consequent), scopeManager, innerFunction, isAsync) ||
        hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.alternate), scopeManager, innerFunction, isAsync);
    }

    case 'DoWhileStatement':
    case 'ForInStatement':
    case 'ForOfStatement':
    case 'ForStatement':
    case 'LabeledStatement':
    case 'WhileStatement':

    case 'WithStatement': {
      return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.body), scopeManager, innerFunction, isAsync);
    }

    case 'ExpressionStatement': {
      return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.expression), scopeManager, innerFunction, isAsync);
    }

    case 'IfStatement': {
      return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.consequent), scopeManager, innerFunction, isAsync) || hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.alternate), scopeManager, innerFunction, isAsync);
    }

    case 'LogicalExpression': {
      return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.left), scopeManager, innerFunction, isAsync) ||
        hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.right), scopeManager, innerFunction, isAsync);
    }

    case 'NewExpression': {
      // Check for new Promise((resolve, reject) => { reject(...) })
      if (node.callee.type === 'Identifier' && node.callee.name === 'Promise' && node.arguments.length > 0) {
        const executor = node.arguments[0];
        if (executor.type === 'ArrowFunctionExpression' || executor.type === 'FunctionExpression') {
          // Check if the executor has reject() calls
          return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (executor.body), scopeManager, false, false) ||
            callsRejector(executor, scopeManager);
        }
      }

      return false;
    }

    case 'ReturnStatement': {
      if (node.argument) {
        return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.argument), scopeManager, innerFunction, isAsync);
      }

      return false;
    }

    case 'SwitchStatement': {
      return node.cases.some(
        (someCase) => {
          return someCase.consequent.some((nde) => {
            return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (nde), scopeManager, innerFunction, isAsync);
          });
        },
      );
    }

    // Throw statements in async functions become rejections
    case 'ThrowStatement': {
      return isAsync === true;
    }

    // A rejection in the `try` block escapes only when there is no `catch`; one
    //   in the `catch` or `finally` block always does.
    case 'TryStatement': {
      return (!node.handler && hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.block), scopeManager, innerFunction, isAsync)) ||
        hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.handler && node.handler.body), scopeManager, innerFunction, isAsync) ||
        hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node.finalizer), scopeManager, innerFunction, isAsync);
    }

    // Only an awaited value, as a promise which is just stored may be handled later
    case 'VariableDeclaration': {
      return node.declarations.some(({
        init,
      }) => {
        return init?.type === 'AwaitExpression' &&
          hasRejectValue(/** @type {import('eslint').Rule.Node} */ (init), scopeManager, innerFunction, isAsync);
      });
    }

    default: {
      return false;
    }
  }
};

/**
 * We can skip checking for a rejects value, in case the documentation is inherited
 * or the method is abstract.
 * @param {import('../iterateJsdoc.js').Utils} utils
 * @returns {boolean}
 */
const canSkip = (utils) => {
  return utils.hasATag([
    'abstract',
    'virtual',
    'satisfies',
    'type',
  ]) ||
    utils.avoidDocs();
};

export default iterateJsdoc(({
  node,
  report,
  sourceCode,
  utils,
}) => {
  if (canSkip(utils)) {
    return;
  }

  const tagName = /** @type {string} */ (utils.getPreferredTagName({
    tagName: 'rejects',
  }));
  if (!tagName) {
    return;
  }

  const tags = utils.getTags(tagName);
  const iteratingFunction = utils.isIteratingFunction();

  const [
    tag,
  ] = tags;
  const missingRejectsTag = typeof tag === 'undefined' || tag === null;

  const shouldReport = () => {
    if (!missingRejectsTag) {
      return false;
    }

    // Check if this is an async function or returns a Promise
    const isAsync = utils.isAsync();
    if (!isAsync && !iteratingFunction) {
      return false;
    }

    // For async functions, check for throw statements
    // For regular functions, check for Promise.reject or reject calls
    return hasRejectValue(/** @type {import('eslint').Rule.Node} */ (node), sourceCode.scopeManager);
  };

  if (shouldReport()) {
    report('Promise-rejecting function requires `@rejects` tag');
  }
}, {
  contextDefaults: true,
  meta: {
    docs: {
      description: 'Requires that Promise rejections are documented with `@rejects` tags.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-rejects.md#repos-sticky-header',
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          contexts: {
            description: `Set this to an array of strings representing the AST context
(or objects with optional \`context\` and \`comment\` properties) where you wish
the rule to be applied.

\`context\` defaults to \`any\` and \`comment\` defaults to no specific comment context.

Overrides the default contexts (\`ArrowFunctionExpression\`, \`FunctionDeclaration\`,
\`FunctionExpression\`).`,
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
document block avoids the need for a \`@rejects\`. Defaults to an array
with \`inheritdoc\`. If you set this array, it will overwrite the default,
so be sure to add back \`inheritdoc\` if you wish its presence to cause
exemption of the rule.

A block with \`@abstract\`, \`@virtual\` or \`@type\` is always exempt,
whatever this option holds. Getters and setters are not checked.`,
            items: {
              type: 'string',
            },
            type: 'array',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
