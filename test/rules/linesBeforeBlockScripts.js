import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';
import * as espree from 'espree';

// The parsers of Vue, Svelte and Astro files are not installed here, so this
//   one adds the same tokens for the start of the script as they do
/**
 * @param {string[]} tokenValues The tokens which the parser has for the start
 * @param {string} [nodeType] The node of the start, if it has one
 * @returns {import('eslint').Linter.Parser}
 */
const getParser = (tokenValues, nodeType) => {
  return {
    /**
     * @param {string} code
     * @returns {import('eslint').Linter.ESLintParseResult}
     */
    parseForESLint (code) {
      const end = tokenValues.join('').length;
      const ast = /** @type {import('eslint').AST.Program} */ (
        /** @type {unknown} */ (espree.parse(' '.repeat(end) + code.slice(end), {
          comment: true,
          ecmaVersion: 'latest',
          loc: true,
          range: true,
          sourceType: 'module',
          tokens: true,
        }))
      );

      /**
       * @param {number} from
       * @param {number} to
       * @returns {Pick<import('eslint').AST.Token, "loc"|"range">}
       */
      const getPosition = (from, to) => {
        return {
          loc: {
            end: {
              column: to,
              line: 1,
            },
            start: {
              column: from,
              line: 1,
            },
          },
          range: [
            from, to,
          ],
        };
      };

      let position = 0;
      ast.tokens.unshift(...tokenValues.map((value) => {
        const start = position;
        position += value.length;
        return /** @type {import('eslint').AST.Token} */ ({
          ...getPosition(start, position),
          type: 'Punctuator',
          value,
        });
      }));
      if (nodeType) {
        ast.body.unshift(/** @type {import('estree').Statement} */ (/** @type {unknown} */ ({
          ...getPosition(0, end),
          type: nodeType,
        })));
      }

      ast.range = [
        0, code.length,
      ];

      return {
        ast,
        visitorKeys: {
          ...espree.VisitorKeys,
          SvelteStartTag: [],
        },
      };
    },
  };
};

describe('`lines-before-block` at the start of a script', () => {
  for (const [
    name,
    parser,
    start,
  ] of /** @type {[string, import('eslint').Linter.Parser, string][]} */ ([
      [
        'Vue', getParser([
          '<script>',
        ]), '<script>',
      ],
      [
        'Svelte', getParser([
          '<', 'script', '>',
        ], 'SvelteStartTag'), '<script>',
      ],
      [
        'Astro', getParser([
          '---',
        ]), '---',
      ],
    ])) {
    /**
     * @param {string} code
     * @param {object} [options]
     * @returns {(number|string)[][]}
     */
    const getMessages = (code, options = {}) => {
      return new Linter().verify(start + code, {
        languageOptions: {
          parser,
        },
        plugins: {
          jsdoc: index,
        },
        rules: {
          'jsdoc/lines-before-block': [
            'error', options,
          ],
        },
      }).map(({
        line,
        message,
      }) => {
        return [
          line, message,
        ];
      });
    };

    const block = '\n/**\n * The answer\n */\nconst answer = 42;\n';

    it(`does not require a line before the first block (${name})`, () => {
      expect(getMessages(block)).to.deep.equal([]);
    });

    it(`requires it with \`checkBlockStarts\` and after code (${name})`, () => {
      const message = 'Required 1 line(s) before JSDoc block';
      expect(getMessages(block, {
        checkBlockStarts: true,
      })).to.deep.equal([
        [
          2, message,
        ],
      ]);
      expect(getMessages('\nconst isMore = 2 >' + block.replace('const answer = 42', '1'))).to.deep.equal([
        [
          3, message,
        ],
      ]);
    });
  }
});
