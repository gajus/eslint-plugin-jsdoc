import iterateJsdoc from '../iterateJsdoc.js';

/**
 * @param {import('eslint').Rule.Node|null} node
 * @returns {boolean}
 */
const isAccessor = (node) => {
  const methodNode = node?.type === 'FunctionExpression' ? node.parent : node;

  return [
    'get', 'set',
  ].includes(/** @type {{kind?: string}} */ (methodNode)?.kind ?? '');
};

export default iterateJsdoc(({
  context,
  jsdoc,
  node,
  utils,
}) => {
  const {
    noOptionalParamNames,
  } = context.options[0] || {};
  const paramTags = utils.getPresentTags([
    'param', 'arg', 'argument',
  ]);

  /**
   * Sets the name on its own line, which is the line where a type over
   *   several lines ends, not the tag line.
   * @param {import('comment-parser').Spec} tag
   * @param {string} name
   * @returns {void}
   */
  const setName = (tag, name) => {
    utils.changeTag(tag, ...tag.source.map(({
      tokens,
    }) => {
      return tokens.name ?
        {
          name,
        } :
        {};
    }));
  };

  for (const tag of paramTags) {
    if (noOptionalParamNames && tag.optional) {
      utils.reportJSDoc(`Optional param names are not permitted on @${tag.tag}.`, tag, () => {
        setName(tag, tag.name.replace(/([^=]*)(=.+)?/v, '$1'));
      });
    } else if (tag.default) {
      utils.reportJSDoc(`Defaults are not permitted on @${tag.tag}.`, tag, () => {
        setName(tag, tag.name.replace(/([^=]*)(=.+)?/v, '[$1]'));
      });
    }
  }

  // A getter or setter has no initializer which a `@default` could repeat;
  //   its `@default` documents the default value of the property
  if (isAccessor(node)) {
    return;
  }

  const defaultTags = utils.getPresentTags([
    'default', 'defaultvalue',
  ]);
  for (const tag of defaultTags) {
    if (tag.description.trim()) {
      const lastValueLine = tag.source.findLastIndex(({
        tokens,
      }) => {
        return Boolean(tokens.description.trim());
      });
      // Text after a blank line may be documentation, not part of the value.
      const hasBlankLine = tag.source.some(({
        tokens,
      }, index) => {
        return index > 0 && index < lastValueLine && !tokens.description.trim();
      });

      utils.reportJSDoc(`Default values are not permitted on @${tag.tag}.`, tag, hasBlankLine ? null : () => {
        if (lastValueLine > 0) {
          if (tag.source[lastValueLine].tokens.end) {
            utils.moveClosingDelimiterToOwnLine();
          }

          jsdoc.source.splice(jsdoc.source.indexOf(tag.source[0]) + 1, lastValueLine);
          tag.source.splice(1, lastValueLine);
        }

        utils.changeTag(tag, {
          description: '',
          postTag: '',
        });
      });
    }
  }
}, {
  contextDefaults: true,
  meta: {
    docs: {
      description: 'This rule reports defaults being used on the relevant portion of `@param` or `@default`.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-defaults.md#repos-sticky-header',
    },
    fixable: 'code',
    schema: [
      {
        additionalProperties: false,
        properties: {
          contexts: {
            description: `Set this to an array of strings representing the AST context (or an object with
optional \`context\` and \`comment\` properties) where you wish the rule to be applied.

\`context\` defaults to \`any\` and \`comment\` defaults to no specific comment context.

Overrides the default contexts (\`ArrowFunctionExpression\`, \`FunctionDeclaration\`,
\`FunctionExpression\`). Set to \`"any"\` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., \`@callback\` or \`@function\` (or its aliases \`@func\` or
\`@method\`) (including those associated with an \`@interface\`).

See the ["AST and Selectors"](../advanced.md#ast-and-selectors)
section of our Advanced docs for more on the expected format.`,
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
          noOptionalParamNames: {
            description: `Set this to \`true\` to report the presence of optional parameters. May be
used if the project is insisting on optionality being indicated by
the presence of ES6 default parameters (bearing in mind that such
"defaults" are only applied when the supplied value is missing or
\`undefined\` but not for \`null\` or other "falsey" values).`,
            type: 'boolean',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
  reportPart: 'name',
});
