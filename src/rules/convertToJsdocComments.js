import {
  getSettings,
} from '../iterateJsdoc.js';
import {
  enforcedContexts,
  getContextObject,
  getIndent,
  usesCrlf,
} from '../jsdocUtils.js';
import {
  getDecorator,
  getFollowingComment,
  getNonJsdocComment,
  getReducedASTNode,
} from '@es-joy/jsdoccomment';

const defaultAllowedPrefixes = [
  '@ts-', '@license', '@license-end',
  'istanbul ', 'c8 ', 'v8 ', 'eslint', 'prettier-',
  // ESLint's own `global`, `globals` and `exported` directives
  'global ', 'globals ', 'exported ',
];

/**
 * Whether a comment's text starts with an allowed prefix. A prefix ending in
 *   a space (`'global '`) also matches any other whitespace or the end of the
 *   comment, as ESLint reads `/* global\n  $ *\/` and `/*global*\/` as
 *   directives too.
 * @param {string} text
 * @param {string} prefix
 * @returns {boolean}
 */
const startsWithPrefix = (text, prefix) => {
  if (!prefix.endsWith(' ')) {
    return text.startsWith(prefix);
  }

  const word = prefix.trimEnd();
  return text.startsWith(word) && (
    text.length === word.length || (/\s/v).test(text[word.length])
  );
};

// TypeScript reads `/// <reference ... />` (and the AMD directives) only as
//   `///` line comments, so converting one would silently drop the directive.
const tripleSlashDirective = /^\/\s*<(?:reference|amd-module|amd-dependency)\s/v;

// Shared by `create` and `meta.defaultOptions` so the two cannot drift.
// `contexts` is omitted so `settings.contexts` still applies when unset.
const defaultOptions = {
  allowedPrefixes: defaultAllowedPrefixes,
  contextsAfter: /** @type {string[]} */ ([]),
  contextsBeforeAndAfter: [
    'VariableDeclarator', 'TSPropertySignature', 'PropertyDefinition',
  ],
  enableFixer: true,
  enforceJsdocLineStyle: 'multi',
  lineOrBlockStyle: 'both',
};

/** @type {import('eslint').Rule.RuleModule} */
export default {
  create (context) {
    /**
     * @typedef {import('eslint').AST.Token | import('estree').Comment | {
     *   type: import('eslint').AST.TokenType|"Line"|"Block"|"Shebang",
     *   range: [number, number],
     *   value: string
     * }} Token
     */

    /**
     * @callback AddComment
     * @param {boolean|undefined} inlineCommentBlock
     * @param {Token} comment
     * @param {string} indent
     * @param {number} lines
     * @param {import('eslint').Rule.RuleFixer} fixer
     */

    /* c8 ignore next -- Fallback to deprecated method */
    const {
      // @ts-expect-error ESLint < 10
      sourceCode = context.getSourceCode(),
    } = context;
    const settings = getSettings(context);
    if (!settings) {
      return {};
    }

    const {
      allowedPrefixes = defaultOptions.allowedPrefixes,
      contexts = settings.contexts || [],
      contextsAfter = defaultOptions.contextsAfter,
      contextsBeforeAndAfter = defaultOptions.contextsBeforeAndAfter,
      enableFixer = defaultOptions.enableFixer,
      enforceJsdocLineStyle = defaultOptions.enforceJsdocLineStyle,
      lineOrBlockStyle = defaultOptions.lineOrBlockStyle,
      /* c8 ignore next -- Guard for ESLint versions that ignore meta.defaultOptions */
    } = context.options[0] ?? {};

    let reportingNonJsdoc = false;

    /**
     * The comments reported as needing to be JSDoc, so that a comment found
     *   for both a declarator and the function in it is reported once
     * @type {Set<object>}
     */
    const reportedComments = new Set();

    const lineBreak = usesCrlf(sourceCode) ? '\r\n' : '\n';

    /**
     * @param {string} messageId
     * @param {import('estree').Comment|Token} comment
     * @param {import('eslint').Rule.Node} node
     * @param {import('eslint').Rule.ReportFixer|null} fixer
     */
    const report = (messageId, comment, node, fixer) => {
      const loc = {
        end: {
          column: 0,
          /* c8 ignore next 2 -- Guard */
          // @ts-expect-error Ok
          line: (comment.loc?.start?.line ?? 1),
        },
        start: {
          column: 0,
          /* c8 ignore next 2 -- Guard */
          // @ts-expect-error Ok
          line: (comment.loc?.start?.line ?? 1),
        },
      };

      context.report({
        fix: enableFixer ? fixer : null,
        loc,
        messageId,
        node,
      });
    };

    /**
     * @param {import('eslint').Rule.Node} node
     * @param {import('eslint').AST.Token | import('estree').Comment | {
     *   type: import('eslint').AST.TokenType|"Line"|"Block"|"Shebang",
     *   range: [number, number],
     *   value: string
     * }} comment
     * @param {AddComment} addComment
     * @param {import('../iterateJsdoc.js').Context[]} ctxts
     */
    const getFixer = (node, comment, addComment, ctxts) => {
      return /** @type {import('eslint').Rule.ReportFixer} */ (fixer) => {
        // Default to one line break if the `minLines`/`maxLines` settings allow
        const lines = settings.minLines === 0 && settings.maxLines >= 1 ? 1 : settings.minLines;
        let baseNode =
          /**
           * @type {import('@typescript-eslint/types').TSESTree.Node|import('eslint').Rule.Node}
           */ (
            getReducedASTNode(node, sourceCode)
          );

        const decorator = getDecorator(
          /** @type {import('eslint').Rule.Node} */
          (baseNode),
        );
        if (decorator) {
          baseNode = /** @type {import('@typescript-eslint/types').TSESTree.Decorator} */ (
            decorator
          );
        }

        const indent = getIndent({
          text: sourceCode.getText(
            /** @type {import('eslint').Rule.Node} */ (baseNode),
            /** @type {import('eslint').AST.SourceLocation} */
            (
              /** @type {import('eslint').Rule.Node} */ (baseNode).loc
            ).start.column,
          ),
        });

        const {
          inlineCommentBlock,
        } =
          /**
           * @type {{
           *     context: string,
           *     inlineCommentBlock: boolean,
           *     minLineCount: import('../iterateJsdoc.js').Integer
           *   }[]}
           */ (ctxts).find((contxt) => {
            if (typeof contxt === 'string') {
              return false;
            }

            const {
              context: ctxt,
            } = contxt;
            return ctxt === node.type;
          }) || {};

        return addComment(inlineCommentBlock, comment, indent, lines, fixer);
      };
    };

    /**
     * @param {import('eslint').AST.Token | import('estree').Comment | {
     *   type: import('eslint').AST.TokenType|"Line"|"Block"|"Shebang",
     *   range: [number, number],
     *   value: string
     * }} comment
     * @param {import('eslint').Rule.Node} node
     * @param {AddComment} addComment
     * @param {import('../iterateJsdoc.js').Context[]} ctxts
     * @param {Token} [locComment] Comment to anchor the report location to,
     *   e.g., the first comment of a stacked group of line comments, so the
     *   report does not read as though only the last line were at fault.
     * @param {Token[]} [commentGroup] The comments which the fixer would
     *   convert. Defaults to just `comment`.
     */
    const reportings = (comment, node, addComment, ctxts, locComment, commentGroup = [
      /** @type {Token} */ (comment),
    ]) => {
      // A `*/` inside a comment's text would end the generated JSDoc block
      // early, so leave such comments for the user to convert
      const fixer = commentGroup.some(({
        value,
      }) => {
        return value.includes('*/');
      }) ?
        null :
        getFixer(node, comment, addComment, ctxts);

      if (comment.type === 'Block') {
        if (lineOrBlockStyle === 'line') {
          return;
        }

        report('blockCommentsJsdocStyle', comment, node, fixer);
        return;
      }

      if (comment.type === 'Line') {
        if (lineOrBlockStyle === 'block') {
          return;
        }

        report('lineCommentsJsdocStyle', locComment ?? comment, node, fixer);
      }
    };

    /**
     * Walks backward from a `//` comment which immediately precedes a node,
     * collecting any directly adjacent (no intervening blank line) `//`
     * comments stacked above it, so that the fixer can convert the whole
     * run into a single JSDoc block instead of leaving all but the last
     * line behind.
     * @param {Token} comment
     * @returns {Token[]}
     */
    const getPrecedingLineCommentGroup = (comment) => {
      const group = [
        comment,
      ];
      let current = comment;

      for (;;) {
        const prev = /** @type {Token|null} */ (
          sourceCode.getTokenBefore(
            /** @type {import('eslint').AST.Token} */ (current),
            {
              includeComments: true,
            },
          )
        );

        if (
          !prev ||
          prev.type !== 'Line' ||
          // @ts-expect-error Ok
          prev.loc.end.line !== current.loc.start.line - 1 ||
          tripleSlashDirective.test(prev.value) ||
          /** @type {string[]} */
          (allowedPrefixes).some((prefix) => {
            return startsWithPrefix(prev.value.trimStart(), prefix);
          })
        ) {
          break;
        }

        group.unshift(prev);
        current = prev;
      }

      return group;
    };

    /**
     * Builds the opening portion of the JSDoc comment, i.e. everything before
     * the closing delimiter. When more than one comment is supplied (e.g., a
     * stacked group of `//` lines), each is rendered on its own JSDoc line.
     * @param {string} indent
     * @param {Token[]} comments
     * @param {boolean|undefined} inlineCommentBlock
     * @returns {string}
     */
    const getCommentOpening = (indent, comments, inlineCommentBlock) => {
      // Comments with line breaks are always converted to the `multi` style
      if (inlineCommentBlock || enforceJsdocLineStyle === 'single' && !comments.some((comment) => {
        return comment.value.includes('\n');
      })) {
        return `/** ${comments.map((comment) => {
          return comment.value.trim();
        }).join(' ')} `;
      }

      if (comments.length === 1) {
        const body = comments[0].value.trimEnd();

        // When the comment's text already begins on its own line (e.g. a
        // multi-line block comment), there is no need for the fixer to add a
        // leading blank `*` line.
        if ((/^[ \t]*\r?\n/v).test(body)) {
          return `/**${body.replace(/^[ \t]+/v, '')}${lineBreak}${indent}`;
        }

        // Separate a leading slash from the JSDoc star to avoid creating `*/`.
        return `/**${lineBreak}${indent}*${body.replace(/^\//v, ' /')}${lineBreak}${indent}`;
      }

      const inner = comments.map((comment) => {
        return `${indent}*${comment.value.trimEnd().replace(/^\//v, ' /')}`;
      }).join(lineBreak);

      return `/**${lineBreak}${inner}${lineBreak}${indent}`;
    };

    /**
     * Whether `node` is a declarator after the first of its declaration
     * @param {import('eslint').Rule.Node} node
     * @returns {boolean}
     */
    const isLaterDeclarator = (node) => {
      return node.type === 'VariableDeclarator' &&
      /** @type {import('estree').VariableDeclaration} */ (
        node.parent
      ).declarations[0] !== node;
    };

    /**
     * @param {Token} comment
     * @returns {boolean}
     */
    const isAfterCodeOnItsLine = (comment) => {
      const tokenBefore = sourceCode.getTokenBefore(comment, {
        includeComments: true,
      });

      // A later declarator has at least the `,` before it
      return /** @type {{loc: import('estree').SourceLocation}} */ (
        /** @type {unknown} */ (tokenBefore)
      ).loc.end.line === /** @type {{loc: import('estree').SourceLocation}} */ (
        /** @type {unknown} */ (comment)
      ).loc.start.line;
    };

    /**
     * @type {import('../iterateJsdoc.js').CheckJsdoc}
     */
    const checkNonJsdoc = (_info, _handler, node) => {
      // The comment before the first declarator is before its declaration
      //   (`// The size.\nconst size = 1;`), or before its `export`
      const comment = getNonJsdocComment(
        sourceCode,
        node.type === 'VariableDeclarator' && !isLaterDeclarator(node) ?
          /** @type {import('eslint').Rule.Node} */ (node.parent) :
          node,
        settings,
      );

      if (
        !comment ||
        comment.type === 'Line' && tripleSlashDirective.test(comment.value) ||
        // The comment after the code of its line (`let x = 0, // x`) is for
        //   that code, not for the declarator on the next line
        isLaterDeclarator(node) && isAfterCodeOnItsLine(comment) ||
        /** @type {string[]} */
        (allowedPrefixes).some((prefix) => {
          return startsWithPrefix(comment.value.trimStart(), prefix);
        })
      ) {
        return;
      }

      reportingNonJsdoc = true;
      if (reportedComments.has(comment)) {
        return;
      }

      reportedComments.add(comment);

      const commentGroup = comment.type === 'Line' ?
        getPrecedingLineCommentGroup(/** @type {Token} */ (comment)) :
        [
          /** @type {Token} */ (comment),
        ];

      /** @type {AddComment} */
      const addComment = (inlineCommentBlock, commentToAdd, indent, lines, fixer) => {
        const insertion = getCommentOpening(indent, commentGroup, inlineCommentBlock) +
            `*/${lineBreak.repeat((lines || 1) - 1)}`;

        return fixer.replaceTextRange(
          [
            /* c8 ignore next -- Guard */
            commentGroup[0].range?.[0] ?? 0,
            /* c8 ignore next -- Guard */
            commentToAdd.range?.[1] ?? 0,
          ],
          insertion,
        );
      };

      reportings(comment, node, addComment, contexts, commentGroup[0], commentGroup);
    };

    /**
     * @param {import('eslint').Rule.Node} node
     * @param {import('../iterateJsdoc.js').Context[]} ctxts
     */
    const checkNonJsdocAfter = (node, ctxts) => {
      // The comment after a later declarator (`let x = 0, // x` and
      //   `y = 0; // y`) is not for the declaration, before which it would go
      if (isLaterDeclarator(node)) {
        return;
      }

      const comment = getFollowingComment(sourceCode, node);

      if (
        !comment ||
        comment.value.startsWith('*') ||
        /** @type {string[]} */
        (allowedPrefixes).some((prefix) => {
          return startsWithPrefix(comment.value.trimStart(), prefix);
        })
      ) {
        return;
      }

      /** @type {AddComment} */
      const addComment = (inlineCommentBlock, commentToAdd, indent, lines, fixer) => {
        const insertion = getCommentOpening(indent, [
          /** @type {Token} */ (commentToAdd),
        ], inlineCommentBlock) +
            `*/${lineBreak.repeat((lines || 1) - 1)}${lines ? `${lineBreak}${indent.slice(0, -1)}` : ' '}`;

        const declaration = /** @type {import('eslint').Rule.Node} */ (
          node.type === 'VariableDeclarator' ? node.parent : node
        );
        // The block goes before `export`, not between it and the declaration
        const target = declaration.parent?.type === 'ExportNamedDeclaration' ||
          declaration.parent?.type === 'ExportDefaultDeclaration' ?
          declaration.parent :
          declaration;

        return [
          fixer.remove(
          /** @type {import('eslint').AST.Token} */
            (commentToAdd),
          ), fixer.insertTextBefore(
            target,
            insertion,
          ),
        ];
      };

      reportings(comment, node, addComment, ctxts);
    };

    // Todo: add contexts to check after (and handle if want both before and after)
    return {
      ...getContextObject(
        enforcedContexts(context, true, settings),
        checkNonJsdoc,
        undefined,
        true,
      ),
      ...getContextObject(
        contextsAfter,
        (_info, _handler, node) => {
          checkNonJsdocAfter(node, contextsAfter);
        },
        undefined,
        true,
      ),
      ...getContextObject(
        contextsBeforeAndAfter,
        (_info, _handler, node) => {
          // Whether this node (not an earlier one) has a comment before it
          reportingNonJsdoc = false;
          checkNonJsdoc({}, null, node);
          if (!reportingNonJsdoc) {
            checkNonJsdocAfter(node, contextsBeforeAndAfter);
          }
        },
        undefined,
        true,
      ),
    };
  },
  meta: {
    defaultOptions: [
      defaultOptions,
    ],

    docs: {
      description: 'Converts non-JSDoc comments preceding or following nodes into JSDoc ones',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/convert-to-jsdoc-comments.md#repos-sticky-header',
    },

    fixable: 'code',

    messages: {
      blockCommentsJsdocStyle: 'Block comments should be JSDoc-style.',
      lineCommentsJsdocStyle: 'Line comments should be JSDoc-style.',
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          allowedPrefixes: {
            description: `An array of prefixes to allow at the beginning of a comment.

Defaults to \`['@ts-', '@license', '@license-end', 'istanbul ', 'c8 ', 'v8 ', 'eslint', 'prettier-', 'global ', 'globals ', 'exported ']\`.

A prefix ending in a space also matches a tab, a line break or the end of
the comment (so \`/* global\` on its own line is allowed).

Supplying your own value overrides the defaults.`,
            items: {
              type: 'string',
            },
            type: 'array',
          },
          contexts: {
            description: `The contexts array which will be checked for preceding content.

Can either be strings or an object with a \`context\` string and an optional, default \`false\` \`inlineCommentBlock\` boolean.

Defaults to \`ArrowFunctionExpression\`, \`FunctionDeclaration\`,
\`FunctionExpression\`, \`TSDeclareFunction\`.`,
            items: {
              anyOf: [
                {
                  type: 'string',
                },
                {
                  additionalProperties: false,
                  properties: {
                    context: {
                      type: 'string',
                    },
                    inlineCommentBlock: {
                      type: 'boolean',
                    },
                  },
                  type: 'object',
                },
              ],
            },
            type: 'array',
          },
          contextsAfter: {
            description: `The contexts array which will be checked for content on the same line after.

Can either be strings or an object with a \`context\` string and an optional, default \`false\` \`inlineCommentBlock\` boolean.

Defaults to an empty array.`,
            items: {
              anyOf: [
                {
                  type: 'string',
                },
                {
                  additionalProperties: false,
                  properties: {
                    context: {
                      type: 'string',
                    },
                    inlineCommentBlock: {
                      type: 'boolean',
                    },
                  },
                  type: 'object',
                },
              ],
            },
            type: 'array',
          },
          contextsBeforeAndAfter: {
            description: `The contexts array which will be checked for content before and on the same
line after.

Can either be strings or an object with a \`context\` string and an optional, default \`false\` \`inlineCommentBlock\` boolean.

Defaults to \`VariableDeclarator\`, \`TSPropertySignature\`, \`PropertyDefinition\`.`,
            items: {
              anyOf: [
                {
                  type: 'string',
                },
                {
                  additionalProperties: false,
                  properties: {
                    context: {
                      type: 'string',
                    },
                    inlineCommentBlock: {
                      type: 'boolean',
                    },
                  },
                  type: 'object',
                },
              ],
            },
            type: 'array',
          },
          enableFixer: {
            description: 'Set to `false` to disable fixing.',
            type: 'boolean',
          },
          enforceJsdocLineStyle: {
            description: `What policy to enforce on the conversion of non-JSDoc comments without
line breaks. (Non-JSDoc (mulitline) comments with line breaks will always
be converted to \`multi\` style JSDoc comments.)

- \`multi\` - Convert to multi-line style
\`\`\`js
/**
 * Some text
 */
\`\`\`
- \`single\` - Convert to single-line style
\`\`\`js
/** Some text */
\`\`\`

Defaults to \`multi\`.`,
            enum: [
              'multi', 'single',
            ],
            type: 'string',
          },
          lineOrBlockStyle: {
            description: `What style of comments to which to apply JSDoc conversion.

- \`block\` - Applies to block-style comments (\`/* ... */\`)
- \`line\` - Applies to line-style comments (\`// ...\`)
- \`both\` - Applies to both block and line-style comments

Defaults to \`both\`.`,
            enum: [
              'block', 'line', 'both',
            ],
            type: 'string',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
};
