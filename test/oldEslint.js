import {
  rules,
} from '../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

/**
 * The rule with what ESLint 7 gives it: no `context.languageOptions`, and
 *   `getScope` on the context instead of the `SourceCode`.
 * @param {import('eslint').Rule.RuleModule} rule
 * @returns {import('eslint').Rule.RuleModule}
 */
const asInEslint7 = (rule) => {
  return {
    create (context) {
      const {
        sourceCode,
      } = context;

      return rule.create(Object.create(context, {
        getScope: {
          value () {
            return sourceCode.scopeManager.globalScope;
          },
        },
        languageOptions: {
          value: undefined,
        },
        sourceCode: {
          value: Object.create(sourceCode, {
            getScope: {
              value: undefined,
            },
          }),
        },
      }));
    },
    meta: rule.meta,
  };
};

describe('ESLint 7', () => {
  for (const [
    ruleName,
    expected,
  ] of Object.entries({
      'no-undefined-types': 'The type \'Missing\' is undefined.',
      'prefer-import-tag': 'Inline `import()` found; prefer `@import`',
    })) {
    it(`runs \`${ruleName}\``, () => {
      const messages = new Linter().verify(`
        /**
         * @param {Missing} a
         * @param {import('eslint').Linter} b
         */
        function quux (a, b) {}
      `, [
        {
          plugins: {
            jsdoc: {
              rules: {
                [ruleName]: asInEslint7(
                  /** @type {Record<string, import('eslint').Rule.RuleModule>} */ (
                    rules
                  )[ruleName],
                ),
              },
            },
          },
          rules: {
            [`jsdoc/${ruleName}`]: 'error',
          },
        },
      ]);

      expect(messages.map(({
        message,
      }) => {
        return message;
      })).to.deep.equal([
        expected,
      ]);
    });
  }
});
