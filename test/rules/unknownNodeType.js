import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';
import * as espree from 'espree';

// `RuleTester` cannot drop a visitor key, so check here that the rules
//   iterating all blocks still reach the nodes under a node type the parser
//   gives no visitor keys for (ESLint then uses the keys of the node itself)
describe('a node type without visitor keys', () => {
  it('still checks the blocks under it', () => {
    const visitorKeys = Object.fromEntries(
      Object.entries(espree.VisitorKeys).filter(([
        type,
      ]) => {
        return type !== 'ExportNamedDeclaration';
      }),
    );
    const messages = new Linter().verify(
      'export const x = {\n  /** The value. */\n  value: 1,\n};\n',
      {
        languageOptions: {
          parser: {
            /**
             * @param {string} code
             * @returns {import('eslint').Linter.ESLintParseResult}
             */
            parseForESLint (code) {
              return {
                ast: /** @type {import('eslint').AST.Program} */ (
                  /** @type {unknown} */ (espree.parse(code, {
                    comment: true,
                    ecmaVersion: 'latest',
                    loc: true,
                    range: true,
                    sourceType: 'module',
                    tokens: true,
                  }))
                ),
                visitorKeys: /** @type {import('eslint').SourceCode.VisitorKeys} */ (
                  /** @type {unknown} */ (visitorKeys)
                ),
              };
            },
          },
          sourceType: 'module',
        },
        plugins: {
          jsdoc: index,
        },
        rules: {
          'jsdoc/informative-docs': 'error',
        },
      },
    );
    expect(messages.map(({
      line,
      ruleId,
    }) => {
      return [
        ruleId, line,
      ];
    })).to.deep.equal([
      [
        'jsdoc/informative-docs', 2,
      ],
    ]);
  });
});
