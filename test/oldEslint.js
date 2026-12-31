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

describe('defaults in the schemas', () => {
  // ESLint before 9.15 adds these to the options of the user
  it('are the same as in `defaultOptions`', () => {
    for (const [
      ruleName,
      {
        meta,
      },
    ] of Object.entries(rules ?? {})) {
      const schemas = /** @type {{properties?: {[key: string]: {default?: unknown}}}[]} */ (meta?.schema ?? []);
      const defaultOptions = /** @type {{[key: string]: unknown}[]} */ (meta?.defaultOptions ?? []);
      for (const [
        idx,
        options,
      ] of defaultOptions.entries()) {
        for (const [
          name,
          value,
        ] of Object.entries(options)) {
          const property = schemas[idx]?.properties?.[name];
          // ESLint fills in the objects in `defaultOptions` while it runs
          if (property && 'default' in property && typeof property.default !== 'object') {
            expect(property.default, `${ruleName}: ${name}`).to.deep.equal(value);
          }
        }
      }
    }
  });
});
