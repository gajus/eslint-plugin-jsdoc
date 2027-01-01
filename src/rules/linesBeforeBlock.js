import iterateJsdoc from '../iterateJsdoc.js';
import {
  usesCrlf,
} from '../jsdocUtils.js';

/**
 * Punctuators that begin a logical group should not require a line before it skipped. Specifically
 * `[` starts an array, `{` starts an object or block, `(` starts a grouping, and `=` starts a
 * declaration (like a variable or a type alias). The parsers of Vue and Astro files have a token
 * for the start of the script, `<script>` and `---`.
 */
const startPunctuators = new Set([
  '(', '---', '<script>', '=', '[', '{',
]);

/**
 * The parser of Svelte files has a token for each part of `<script>` instead
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('eslint').AST.Token|import('estree').Comment} token
 * @returns {boolean}
 */
const isSvelteScriptStart = (sourceCode, token) => {
  return token.value === '>' && /** @type {{type?: string}|null} */ (
    sourceCode.getNodeByRangeIndex(/** @type {[number, number]} */ (token.range)[0])
  )?.type === 'SvelteStartTag';
};

/**
 * A comment that applies to the line after it, such as
 *   `// eslint-disable-next-line` or `// @ts-expect-error`
 */
const nextLineDirective = /^\s*(?:(?:eslint|oxlint)-disable-next-line|@ts-(?:expect-error|ignore)|(?:istanbul|c8|v8) ignore next|prettier-ignore|biome-ignore|deno-lint-ignore)(?:\s|$)/v;

/**
 * The directive comments on the lines right above the block apply to it, so
 *   the lines are counted, and added, above them: the first of them (or the
 *   block), and the token before it
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('eslint').AST.Token|import('estree').Comment} jsdocNode
 * @returns {{
 *   blockStart: import('eslint').AST.Token|import('estree').Comment,
 *   tokenBefore: import('eslint').AST.Token|import('estree').Comment|null
 * }}
 */
const skipDirectivesBefore = (sourceCode, jsdocNode) => {
  let blockStart = jsdocNode;
  // One token at a time: `getTokensBefore` would build a list of every token
  //   from the start of the file, for every block
  let tokenBefore = sourceCode.getTokenBefore(jsdocNode, {
    includeComments: true,
  });
  while (
    tokenBefore &&
    (tokenBefore.type === 'Line' || tokenBefore.type === 'Block') &&
    nextLineDirective.test(tokenBefore.value) &&
    /** @type {number} */ (blockStart.loc?.start?.line) -
    /** @type {number} */ (tokenBefore.loc?.end?.line) === 1
  ) {
    const prior = sourceCode.getTokenBefore(tokenBefore, {
      includeComments: true,
    });
    // A directive after code on its line is for that code
    if (prior?.loc?.end?.line === tokenBefore.loc?.start?.line) {
      break;
    }

    blockStart = tokenBefore;
    tokenBefore = prior;
  }

  return {
    blockStart,
    tokenBefore,
  };
};

export default iterateJsdoc(({
  context,
  jsdocNode,
  report,
  sourceCode,
  utils,
}) => {
  const {
    checkBlockStarts,
    excludedTags = [
      'type',
    ],
    ignoreSameLine = true,
    ignoreSingleLines = true,
    lines = 1,
  } = context.options[0] || {};

  if (utils.hasATag(excludedTags)) {
    return;
  }

  const {
    blockStart,
    tokenBefore,
  } = skipDirectivesBefore(
    sourceCode,
    /** @type {import('estree').Comment} */ (/** @type {unknown} */ (jsdocNode)),
  );
  if (
    !tokenBefore || (
      tokenBefore.type === 'Punctuator' &&
      !checkBlockStarts &&
      (startPunctuators.has(tokenBefore.value) || isSvelteScriptStart(sourceCode, tokenBefore))
    )
  ) {
    return;
  }

  const startLine = /** @type {number} */ (blockStart.loc?.start?.line);
  const endLine = /** @type {number} */ (tokenBefore.loc?.end?.line);
  const lineDiff = startLine - endLine;

  if (lineDiff <= lines) {
    const sameLine = lineDiff === 0;

    if (sameLine && ignoreSameLine) {
      return;
    }

    if (ignoreSingleLines && jsdocNode.loc?.start.line === jsdocNode.loc?.end.line) {
      return;
    }

    /** @type {import('eslint').Rule.ReportFixer} */
    const fix = (fixer) => {
      let indent = '';
      if (sameLine) {
        const spaceDiff = /** @type {number} */ (jsdocNode.loc?.start?.column) -
        /** @type {number} */ (tokenBefore.loc?.end?.column);
        // @ts-expect-error Should be a comment
        indent = /** @type {import('estree').Comment} */ (
          jsdocNode
        ).value.match(/^\*\n([\t ]*) \*/v)?.[1]?.slice(spaceDiff);
        if (!indent) {
          /** @type {import('eslint').AST.Token|import('estree').Comment|undefined} */
          let tokenPrior = tokenBefore;
          let startColumn;
          while (tokenPrior && tokenPrior?.loc?.start?.line === startLine) {
            startColumn = tokenPrior.loc?.start?.column;
            tokenPrior = sourceCode.getTokenBefore(tokenPrior, {
              includeComments: true,
            }) ?? undefined;
          }

          indent = ' '.repeat(
            /* c8 ignore next */
            /** @type {number} */ (startColumn ? startColumn - 1 : 0),
          );
        }
      }

      const lineBreak = usesCrlf(sourceCode) ? '\r\n' : '\n';

      return fixer.insertTextAfter(
        /** @type {import('eslint').AST.Token} */
        (tokenBefore),
        lineBreak.repeat(sameLine ? lines : lines - (lineDiff - 1)) +
        (sameLine ? lineBreak + indent : ''),
      );
    };

    report(`Required ${lines} line(s) before JSDoc block`, fix);
  }
}, {
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description: 'Enforces minimum number of newlines before JSDoc comment blocks',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/lines-before-block.md#repos-sticky-header',
    },
    fixable: 'code',
    schema: [
      {
        additionalProperties: false,
        properties: {
          checkBlockStarts: {
            description: `Whether to additionally check the start of blocks, such as classes or functions.
Defaults to \`false\`.`,
            type: 'boolean',
          },
          excludedTags: {
            description: `An array of tags whose presence in the JSDoc block will prevent the
application of the rule. Defaults to \`['type']\` (i.e., if \`@type\` is present,
lines before the block will not be added).`,
            items: {
              type: 'string',
            },
            type: 'array',
          },
          ignoreSameLine: {
            description: `This option excludes cases where the JSDoc block occurs on the same line as a
preceding code or comment. Defaults to \`true\`.`,
            type: 'boolean',
          },
          ignoreSingleLines: {
            description: `This option excludes cases where the JSDoc block is only one line long.
Defaults to \`true\`.`,
            type: 'boolean',
          },
          lines: {
            description: 'The minimum number of lines to require. Defaults to 1.',
            type: 'integer',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
