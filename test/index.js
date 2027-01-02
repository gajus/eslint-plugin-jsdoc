import {
  buildForbidRuleDefinition,
} from '../src/buildForbidRuleDefinition.js';
import jsdocDefault, {
  configs,
  jsdoc,
  rules as pluginRules,
} from '../src/index.js';
import {
  runRuleTests,
} from './rules/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';
import {
  defineConfig,
} from 'eslint/config';
import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

describe('jsdoc()', () => {
  it('Builds simple plugins config', () => {
    const cfg = jsdoc();
    expect(cfg.plugins?.jsdoc).to.equal(jsdocDefault);
    expect(cfg.settings).to.deep.equal({
      jsdoc: {},
    });
  });

  it('Builds config with additional plugin', () => {
    const pluginCfg = /** @type {Record<string, import('eslint').ESLint.Plugin>} */ ({
      something: {
        configs: {
          testConfig: {
            rules: {
              semi: 'off',
            },
          },
        },
      },
    });
    const cfg = jsdoc({
      plugins: pluginCfg,
    });
    expect(cfg.plugins?.jsdoc).to.equal(jsdocDefault);
    expect(cfg.plugins?.something).to.equal(pluginCfg.something);
    expect(cfg.settings).to.deep.equal({
      jsdoc: {},
    });
  });

  it('Builds config reflecting copied properties', () => {
    const expected = {
      basePath: 'aPath',
      files: [
        'someFiles',
      ],
      ignores: [
        'ignore1', 'dist',
      ],
      language: 'json/jsonc',
      languageOptions: {
        ecmaVersion: /** @type {const} */ (2_023),
      },
      linterOptions: {
        noInlineConfig: true,
      },
      name: 'test',
      processor: 'abc',
    };

    const config = structuredClone(expected);
    const cfg = jsdoc(config);
    expect(cfg.plugins?.jsdoc).to.equal(jsdocDefault);
    expect(cfg.settings).to.deep.equal({
      jsdoc: {},
    });
    for (const [
      prop,
      val,
    ] of Object.entries(expected)) {
      expect(cfg[
        /** @type {keyof import('eslint').Linter.Config} */ (prop)
      ]).to.deep.equal(val);
    }
  });

  it('Builds simple plugins config with rules', () => {
    const rules = /** @type {{[key in keyof import('../src/rules.d.ts').Rules]?: import('eslint').Linter.RuleEntry<import('../src/rules.d.ts').Rules[key]>}} */ ({
      'jsdoc/check-alignment': [
        'error',
        {
          innerIndent: 0,
        },
      ],
    });
    const cfg = jsdoc({
      rules,
    });
    expect(cfg.plugins?.jsdoc).to.equal(jsdocDefault);
    expect(cfg.settings).to.deep.equal({
      jsdoc: {},
    });
    expect(cfg.rules).to.deep.equal(rules);
  });

  it('Throws with bad config', () => {
    expect(() => {
      jsdoc({
        // @ts-expect-error Deliberately bad argument
        config: '__proto__',
      });
    }).to.throw(TypeError);
  });

  it('Builds supplied config', () => {
    const cfg = jsdoc({
      config: 'flat/recommended',
    });

    expect(cfg.settings).to.deep.equal({
      jsdoc: {
        structuredTags: {
          next: {
            required: [
              'type',
            ],
          },
          rejects: {
            required: [
              'type',
            ],
          },
        },
      },
    });
  });

  it('Builds supplied config keeping the settings of the config', () => {
    const cfg = jsdoc({
      config: 'flat/recommended-tsdoc',
    });

    expect(cfg.settings).to.deep.equal({
      jsdoc: {
        structuredTags: {
          next: {
            required: [
              'type',
            ],
          },
          rejects: {
            required: [
              'type',
            ],
          },
        },
        tagNamePreference: {
          template: 'typeParam',
          virtual: 'virtual',
        },
      },
    });
  });

  it('Builds supplied config merging its settings with the user\'s', () => {
    const cfg = jsdoc({
      config: 'flat/recommended-tsdoc',
      settings: {
        tagNamePreference: {
          returns: 'return',
        },
      },
    });

    expect(cfg.settings?.jsdoc).to.deep.include({
      tagNamePreference: {
        returns: 'return',
        template: 'typeParam',
        virtual: 'virtual',
      },
    });

    // The shared config is not changed
    expect(configs['flat/recommended-tsdoc'].settings).to.deep.equal({
      jsdoc: {
        tagNamePreference: {
          template: 'typeParam',
          virtual: 'virtual',
        },
      },
    });
  });

  it('Builds supplied config with only the user\'s settings without `mergeSettings`', () => {
    const cfg = jsdoc({
      config: 'flat/recommended-tsdoc',
      mergeSettings: false,
      settings: {
        mode: 'typescript',
      },
    });

    expect(cfg.settings).to.deep.equal({
      jsdoc: {
        mode: 'typescript',
      },
    });
  });

  it('Builds supplied config with merged settings', () => {
    const cfg = jsdoc({
      config: 'flat/recommended',
      settings: {
        structuredTags: {
          see: {
            name: 'namepath-referencing',
            required: [
              'name',
            ],
          },
        },
      },
    });

    expect(cfg.settings).to.deep.equal({
      jsdoc: {
        structuredTags: {
          next: {
            required: [
              'type',
            ],
          },
          rejects: {
            required: [
              'type',
            ],
          },
          see: {
            name: 'namepath-referencing',
            required: [
              'name',
            ],
          },
        },
      },
    });
  });

  it('Builds supplied config with non-merged settings', () => {
    const cfg = jsdoc({
      config: 'flat/recommended',
      mergeSettings: false,
      settings: {
        structuredTags: {
          see: {
            name: 'namepath-referencing',
            required: [
              'name',
            ],
          },
        },
      },
    });

    expect(cfg.settings).to.deep.equal({
      jsdoc: {
        structuredTags: {
          see: {
            name: 'namepath-referencing',
            required: [
              'name',
            ],
          },
        },
      },
    });
  });

  it('does not change the shared config between calls', () => {
    const first = jsdoc({
      config: 'flat/recommended',
      files: [
        'src/**',
      ],
      rules: {
        'jsdoc/require-description': 'error',
      },
    });
    const second = jsdoc({
      config: 'flat/recommended',
      files: [
        'test/**',
      ],
    });

    expect(first).to.not.equal(second);
    expect(first.files).to.deep.equal([
      'src/**',
    ]);
    expect(second.files).to.deep.equal([
      'test/**',
    ]);
    expect(second.rules?.['jsdoc/require-description']).to.not.equal('error');
    expect(configs['flat/recommended'].files).to.equal(undefined);
    expect(configs['flat/recommended'].rules?.['jsdoc/require-description']).to.not.equal('error');
  });

  it('returns a copy of a config array', () => {
    const cfg = /** @type {unknown} */ (jsdoc({
      // @ts-expect-error Array configs are not in the `config` type
      config: 'examples-and-default-expressions',
    }));

    expect(Array.isArray(cfg)).to.equal(true);
    expect(cfg).to.not.equal(configs['examples-and-default-expressions']);
    expect(cfg).to.have.length(configs['examples-and-default-expressions'].length);
  });

  it('throws when no jsdoc plugin is present with `extraRuleDefinitions`', () => {
    expect(() => {
      jsdoc({
        config: 'flat/stylistic-typescript-flavor',
        extraRuleDefinitions: {
          forbid: {},
        },
        plugins: {
          jsdoc: {},
        },
      });
    }).to.throw();
  });
});

describe('"all" configs', () => {
  const alwaysOff = [
    'jsdoc/check-examples',
    'jsdoc/match-name',
    'jsdoc/no-missing-syntax',
    'jsdoc/no-restricted-syntax',
    'jsdoc/no-unnecessary-type-assertion',
    'jsdoc/require-tags',
    'jsdoc/text-escaping',
  ];

  /** @type {Record<'flat/all'|'flat/all-typescript'|'flat/all-typescript-flavor', string[]>} */
  const keptOff = {
    'flat/all': [
      'jsdoc/no-types',
      'jsdoc/ts-ban-ts-comment',
      'jsdoc/ts-method-signature-style',
      'jsdoc/ts-no-unnecessary-template-expression',
      'jsdoc/ts-prefer-function-type',
    ],
    'flat/all-typescript': [
      'jsdoc/no-undefined-types',
      'jsdoc/require-param-type',
      'jsdoc/require-property-type',
      'jsdoc/require-returns-type',
    ],
    'flat/all-typescript-flavor': [
      'jsdoc/no-types',
      'jsdoc/no-undefined-types',
    ],
  };

  const allRuleNames = Object.keys(/** @type {NonNullable<typeof pluginRules>} */ (pluginRules)).map((ruleName) => {
    return `jsdoc/${ruleName}`;
  }).toSorted();

  for (const configName of /** @type {(keyof typeof keptOff)[]} */ (Object.keys(keptOff))) {
    it(`turns on all rules but the excluded ones in \`${configName}\``, () => {
      const config = /** @type {import('eslint').Linter.Config} */ (
        configs[configName]
      );
      const configRules = config.rules ?? {};
      const offRules = Object.keys(configRules).filter((ruleName) => {
        return configRules[ruleName] === 'off';
      }).toSorted();

      expect(config.name).to.equal(`jsdoc/${configName}`);
      expect(Object.keys(configRules).toSorted()).to.deep.equal(allRuleNames);
      expect(offRules).to.deep.equal([
        ...alwaysOff,
        ...keptOff[configName],
      ].toSorted());
    });
  }

  it('uses "error" in the `-error` variants', () => {
    const config = /** @type {import('eslint').Linter.Config} */ (
      configs['flat/all']
    );
    const errorConfig = /** @type {import('eslint').Linter.Config} */ (
      configs['flat/all-error']
    );

    expect(config.rules?.['jsdoc/require-description']).to.equal('warn');
    expect(errorConfig.rules?.['jsdoc/require-description']).to.equal('error');
  });
});

describe('flat config names', () => {
  it('names each `flat/` config after its key', () => {
    for (const [
      configName,
      config,
    ] of Object.entries(configs)) {
      if (!configName.startsWith('flat/') || Array.isArray(config)) {
        continue;
      }

      expect(config.name).to.equal(`jsdoc/${configName}`);
    }
  });
});

describe('disallowedRootTypes in configs', () => {
  const param = 'jsdoc/check-param-names';
  const property = 'jsdoc/check-property-names';
  const code = `
/**
 * @typedef {object} Options
 * @property {number} cfg
 * @property {string} cfg.id
 */

/**
 * @param {boolean} cfg
 * @param {string} cfg.id
 */
function render (cfg) {}
`;

  /**
   * @param {import('eslint').Linter.Config[]} preset
   * @param {string} filename
   * @param {string} [source]
   */
  const lint = (preset, filename, source = code) => {
    return new Linter().verify(source, preset, filename).map(({
      ruleId,
    }) => {
      return ruleId;
    }).filter((ruleId) => {
      return !ruleId || ruleId === param || ruleId === property;
    });
  };

  it('sets the root types and severity in each preset family', () => {
    const types = [
      'string', 'boolean', 'number', 'void', 'undefined', 'null',
    ];
    for (const [
      name,
      config,
    ] of Object.entries(configs)) {
      if (Array.isArray(config) || !/^(?:flat\/)?(?:recommended|all|logical)/v.test(name)) {
        continue;
      }

      const severity = name.endsWith('-error') ? 'error' : 'warn';
      const ts = name.includes('-tsdoc') ||
        name.includes('-typescript') && !name.includes('-flavor');
      expect(config.rules?.[param], name).to.deep.equal([
        severity, {
          disallowedRootTypes: ts ? [] : types,
        },
      ]);
      expect(config.rules?.[property], name).to.deep.equal([
        severity, {
          disallowedRootTypes: types,
        },
      ]);
    }
  });

  it('Leaves the lines of a block to the `stylistic` and `all` configs', () => {
    const source = `/**
 * Adds two numbers.
 *
 * @param {number} a The first number.
 *
 * @param {number} b The second number.
 * @returns {number} The sum.
 */
export function add (a, b) {
  return a + b;
}
`;
    for (const [
      name,
      config,
    ] of Object.entries(configs)) {
      if (Array.isArray(config) || !/^flat\/(?:recommended|all|stylistic)/v.test(name)) {
        continue;
      }

      const reports = new Linter().verify(source, config).map(({
        ruleId,
      }) => {
        return ruleId;
      });
      if (name.startsWith('flat/recommended')) {
        expect(reports, name).to.not.include('jsdoc/tag-lines');
      } else {
        expect(reports, name).to.include('jsdoc/tag-lines');
      }
    }
  });

  it('checks both roots in JS and only properties in TS', () => {
    const mixed = configs['flat/recommended-mixed'];
    expect(lint(mixed, 'file.js')).to.deep.equal([
      property, param,
    ]);
    expect(lint(mixed, 'file.ts')).to.deep.equal([
      property,
    ]);
  });

  it('rejects void, undefined and null roots with documented properties', () => {
    const mixed = configs['flat/recommended-mixed'];
    for (const type of [
      'void', 'undefined', 'null',
    ]) {
      const source = code.replace('{number}', `{${type}}`).replace('{boolean}', `{${type}}`);
      expect(lint(mixed, 'file.js', source), type).to.deep.equal([
        property, param,
      ]);
      expect(lint(mixed, 'file.ts', source), type).to.deep.equal([
        property,
      ]);
    }
  });

  it('clears the JS parameter list in TS without disabling path checks', () => {
    const preset = [
      configs['flat/recommended'],
      ...configs['flat/recommended-mixed'],
    ];
    expect(lint(preset, 'file.ts')).to.deep.equal([
      property,
    ]);
    expect(lint(preset, 'file.ts', code.replace('param {string} cfg.id', 'param {string} other.id'))).to.deep.equal([
      property, param,
    ]);
  });

  it('lets an empty or custom list replace the preset', () => {
    const stringRoot = code.replace('{number}', '{string}');
    expect(lint([
      configs['flat/recommended'],
    ], 'file.js', stringRoot)).to.deep.equal([
      property, param,
    ]);
    const preset = jsdoc({
      config: 'flat/recommended',
      rules: {
        [param]: [
          'warn', {
            disallowedRootTypes: [],
          },
        ],
        [property]: [
          'warn', {
            disallowedRootTypes: [
              'string',
            ],
          },
        ],
      },
    });
    expect(lint([
      preset,
    ], 'file.js')).to.deep.equal([]);
    expect(lint([
      preset,
    ], 'file.js', stringRoot)).to.deep.equal([
      property,
    ]);
  });
});

describe('`no-types` in configs', () => {
  it('is not turned on by the `typescript-flavor` configs, whose types are in the JSDoc', () => {
    for (const [
      configName,
      config,
    ] of Object.entries(configs)) {
      if (!configName.includes('typescript-flavor') || Array.isArray(config)) {
        continue;
      }

      expect(config.rules?.['jsdoc/no-types'] ?? 'off', configName).to.equal('off');
    }
  });

  it('is turned on by `flat/logical-typescript`', () => {
    const config = /** @type {import('eslint').Linter.Config} */ (configs['flat/logical-typescript']);
    expect(config.rules?.['jsdoc/no-types']).to.equal('warn');
  });
});

describe('`no-undefined-types` in configs', () => {
  it('is not turned on by the `typescript` and `typescript-flavor` configs, as TypeScript reports undefined types', () => {
    for (const [
      configName,
      config,
    ] of Object.entries(configs)) {
      if (!configName.includes('typescript') || Array.isArray(config)) {
        continue;
      }

      expect(config.rules?.['jsdoc/no-undefined-types'] ?? 'off', configName).to.equal('off');
    }
  });
});

describe('buildForbidRuleDefinition', () => {
  it('Falls back in description when `description` and `contextName` are missing', () => {
    const rule = buildForbidRuleDefinition({
      contexts: [
        {
          comment: 'JsdocBlock:has(JsdocTag[tag=yields]:not([parsedType.type]))',
          context: 'any',
          message: '@yields should have a type',
        },
      ],
    });
    expect(rule.meta?.docs?.description).to.equal(
      'Reports when certain comment structures are present.',
    );
  });

  it('Can supply `url`', () => {
    const rule = buildForbidRuleDefinition({
      contexts: [
        {
          comment: 'JsdocBlock:has(JsdocTag[tag=yields]:not([parsedType.type]))',
          context: 'any',
          message: '@yields should have a type',
        },
      ],
      url: 'https://example.com',
    });
    expect(rule.meta?.docs?.url).to.equal(
      'https://example.com',
    );
  });
});

describe('`defineConfig`', () => {
  it('works with `defineConfig`', () => {
    expect(() => {
      defineConfig({
        plugins: {
          jsdoc: jsdocDefault,
        },
      });
    }).not.to.throw();
  });
});

for (const [
  contextName,
  contexts,
  assertions,
  description,
] of
  /**
   * @type {[
   *   string,
   *   (string|{message: string; context: string; comment: string;})[],
   *   import('./rules/index.js').TestCases,
   *   string?
   * ][]
   * }
   */ ([
    [
      'Any',
      [
        {
          comment: 'JsdocBlock:has(JsdocTypeName[value="any"])',
          context: 'any',
          message: '`any` is not allowed; use a more specific type',
        },
      ],
      {
        invalid: [
          {
            code: `
              /**
               * @param {Promise<any>}
               */
              function quux () {

              }
            `,
            errors: [
              {
                line: 2,
                message: '`any` is not allowed; use a more specific type',
              },
            ],
          },
        ],
        valid: [
          {
            code: `
              /**
               * @param {Promise<NotAny>}
               */
              function quux () {

              }
            `,
          },
        ],
      },
    ],
    [
      'AnyNoMessage',
      [
        {
          comment: 'JsdocBlock:has(JsdocTypeName[value="any"])',
          context: 'any',
        },
      ],
      {
        invalid: [
          {
            code: `
              /**
               * @param {Promise<any>}
               */
              function quux () {

              }
            `,
            errors: [
              {
                line: 2,
                message: 'Syntax is restricted: any with JsdocBlock:has(JsdocTypeName[value="any"])',
              },
            ],
          },
        ],
        valid: [
          {
            code: `
              /**
               * @param {Promise<NotAny>}
               */
              function quux () {

              }
            `,
          },
        ],
      },
    ],
    [
      'FunctionDeclaration',
      [
        {
          context: 'FunctionDeclaration',
          message: '`FunctionDeclaration` is not allowed with JSDoc; use another function type',
        },
      ],
      {
        invalid: [
          {
            code: `
              /**
               *
               */
              function quux () {

              }
            `,
            errors: [
              {
                line: 2,
                message: '`FunctionDeclaration` is not allowed with JSDoc; use another function type',
              },
            ],
          },
        ],
        valid: [
          {
            code: `
              /**
               *
               */
              const quux = function () {

              };
            `,
          },
        ],
      },
    ],
    [
      'FunctionDeclarationNoMessage',
      [
        {
          context: 'FunctionDeclaration',
        },
      ],
      {
        invalid: [
          {
            code: `
              /**
               *
               */
              function quux () {

              }
            `,
            errors: [
              {
                line: 2,
                message: 'Syntax is restricted: FunctionDeclaration',
              },
            ],
          },
        ],
        valid: [
          {
            code: `
              /**
               *
               */
              const quux = function () {

              };
            `,
          },
        ],
      },
    ],
    [
      'EnumAndAccess',
      [
        {
          comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag ~ JsdocTag[tag=/private|protected/])',
          context: 'any',
          message: 'Access modifier tags must come first',
        },
        {
          comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[tag="enum"])',
          context: ':declaration:not(TSEnumDeclaration):not(:has(ObjectExpression)), :function',
          message: '@enum is only allowed on potential enum types',
        },
      ],
      {
        invalid: [
          {
            code: `
              /**
               * @enum {String}
               * @private
               * Object holding values of some custom enum
               */
              const MY_ENUM = Object.freeze({
                VAL_A: "myvala"
              } as const);
            `,
            errors: [
              {
                line: 2,
                message: 'Access modifier tags must come first',
              },
            ],
          },
        ],
        valid: [
          {
            code: `
              /**
               * @enum {String}
               * Object holding values of some custom enum
               */
              const MY_ENUM = Object.freeze({
                VAL_A: "myvala"
              } as const);
            `,
          },
        ],
      },
    ],
  ])) {
  runRuleTests({
    assertions,
    config: jsdoc({
      extraRuleDefinitions: {
        forbid: {
          [contextName]: {
            contexts,
            description,
          },
        },
      },
    }).plugins?.jsdoc,
    languageOptions: {
      parser: typescriptEslintParser,
    },
    ruleName: `forbid-${contextName}`,
  });
}

for (const [
  typeName,
  overrideSettings,
  assertions,
  description,
  url,
] of
  /**
   * @type {[
   *   string,
   *   {
   *     [key: string]: {
   *       message: string,
   *       replacement?: false|string,
   *       unifyParentAndChildTypeChecks?: boolean
   *     }
   *   },
   *   import('./rules/index.js').TestCases,
   *   string,
   *   string
   * ][]
   * }
   */ ([
    [
      'promise',
      {
        Promise: {
          message: 'Add a generic type for this Promise.',
          replacement: false,
          unifyParentAndChildTypeChecks: false,
        },
      },
      {
        invalid: [
          {
            code: `
              /**
               * @type {Promise}
               */
            `,
            errors: [
              {
                line: 3,
                message: 'Add a generic type for this Promise.',
              },
            ],
          },
        ],
        valid: [
          {
            code: `
              /**
               * @type {Promise<void>}
               */
            `,
          },
          {
            code: `
              /**
               * @type {Promise<string>}
               */
            `,
          },
        ],
      },
      'Disallow Promises without a generic type',
      'https://example.com/Promise-rule.md',
    ],
    [
      'object',
      {
        Object: {
          message: 'Use the specific object type or add `object` to ' +
            'a typedef if truly arbitrary',
          replacement: 'object',
          unifyParentAndChildTypeChecks: false,
        },
      },
      {
        invalid: [
          {
            code: `
              /**
               * @type {Object}
               */
            `,
            errors: [
              {
                line: 3,
                message: 'Use the specific object type or add `object` to ' +
                  'a typedef if truly arbitrary',
              },
            ],
            output: `
              /**
               * @type {object}
               */
            `,
          },
        ],
        valid: [
          {
            code: `
              /**
               * @type {object}
               */
            `,
          },
          {
            code: `
              /**
               * @type {Object<SomeType>}
               */
            `,
          },
        ],
      },
      'Replace `Object` with `object',
      'https://example.com/Object-rule.md',
    ],
    [
      'object-parent',
      {
        'object<>': {
          message: 'Use the upper-case form for current TypeScript ' +
            'JSDoc compatibility and generic-like appearance for a parent',
          replacement: 'Object<>',
        },
      },
      {
        invalid: [
          {
            code: `
              /**
               * @type {object<string>}
               */
            `,
            errors: [
              {
                line: 3,
                message: 'Use the upper-case form for current TypeScript ' +
                  'JSDoc compatibility and generic-like appearance for a parent',
              },
            ],
            output: `
              /**
               * @type {Object<string>}
               */
            `,
          },
        ],
        valid: [
          {
            code: `
              /**
               * @type {Object<string>}
               */
            `,
          },
          {
            code: `
              /**
               * @type {object}
               */
            `,
          },
        ],
      },
      'Replace `object<>` with `Object<>',
      'https://example.com/Object-parent-rule.md',
    ],
  ])) {
  runRuleTests({
    assertions,
    config: jsdoc({
      extraRuleDefinitions: {
        preferTypes: {
          [typeName]: {
            description,
            overrideSettings,
            url,
          },
        },
      },
    }).plugins?.jsdoc,
    languageOptions: {
      parser: typescriptEslintParser,
    },
    ruleName: `prefer-type-${typeName}`,
  });
}

describe('runRuleTests', () => {
  it('throws when an error of an invalid case has no `line`', () => {
    expect(() => {
      runRuleTests({
        assertions: {
          invalid: [
            {
              code: '/** */ function quux () {}',
              errors: [
                {
                  message: 'Missing JSDoc block description.',
                },
              ],
            },
          ],
          valid: [],
        },
        config: jsdocDefault,
        ruleName: 'require-description',
      });
    }).to.throw('Rule, `require-description`, missing line numbers in errors: 1');
  });
});

describe('`flat/recommended-tsdoc`', () => {
  it('keeps the TSDoc `@typeParam` tag', () => {
    const messages = new Linter().verify(`
/**
 * Wraps a value.
 * @typeParam T - The type of the value.
 * @param value - The value.
 * @returns The box.
 */
export function box<T>(value: T): {value: T} {
  return {value};
}
`, [
      configs['flat/recommended-tsdoc'],
      {
        files: [
          '**/*.ts',
        ],
        languageOptions: {
          parser: typescriptEslintParser,
        },
      },
    ], 'file.ts');
    expect(messages).to.deep.equal([]);
  });

  it('keeps the TSDoc `@virtual` tag', () => {
    const code = `
/**
 * A widget.
 */
export class Widget {
  /**
   * Draws the widget.
   * @virtual
   */
  render(): void {}
}
`;
    const lint = (/** @type {'flat/recommended-tsdoc'|'flat/recommended-typescript'} */ configName) => {
      return new Linter().verify(code, [
        configs[configName],
        {
          files: [
            '**/*.ts',
          ],
          languageOptions: {
            parser: typescriptEslintParser,
          },
        },
      ], 'file.ts').map(({
        message,
      }) => {
        return message;
      });
    };

    expect(lint('flat/recommended-tsdoc')).to.deep.equal([]);
    // JSDoc's synonym of `@abstract` is still renamed outside TSDoc
    expect(lint('flat/recommended-typescript')).to.deep.equal([
      'Invalid JSDoc tag (preference). Replace "virtual" JSDoc tag with "abstract".',
    ]);
  });
});
