import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * @param m The message.
         */
        const echo = (m: string): string => m;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param id The id.
         */
        const save = async (id: string): Promise<void> => db.save(id);
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param id The id.
         */
        function save (id: string): Promise<void> {
          return db.save(id);
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): val is string;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): Promise<void>;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): Observable<void>;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): Lib.Promise<void>;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return foo;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function quux (foo) {

          return foo;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         *
         * @returns
         */
        function quux (foo) {

          return foo;
        }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            someLabel: {
              return foo;
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          const foo = () => ({
            bar: 'baz'
          })
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          const foo = bar=>({ bar })
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          const foo = bar => bar.baz()
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return foo;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @return declaration.',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            returns: 'return',
          },
        },
      },
    },
    {
      code: `
          /**
           *
           */
          async function quux() {
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          const quux = async function () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          const quux = async () => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
           /**
            *
            */
           async function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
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
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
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
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          export declare function quux (): string;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @function
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * @callback
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * Gets the value.
           */
          export function get (key) {
            return key;
          }

          /**
           * Gets the default value.
           */
          export default function getDefault (key) {
            return key;
          }

          /**
           * Gets the value later.
           */
          const getLater = (key) => {
            return key;
          };

          const store = {
            /**
             * Gets the stored value.
             */
            getStored (key) {
              return key;
            },
          };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
        {
          line: 9,
          message: 'Missing JSDoc @returns declaration.',
        },
        {
          line: 16,
          message: 'Missing JSDoc @returns declaration.',
        },
        {
          line: 24,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
      const language = {
        /**
         * @param {string} name
         */
        get name() {
          return this._name;
        }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          async function quux () {
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @function
           * @async
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @callback
           * @async
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {undefined}
           * @returns {void}
           */
          function quux (foo) {

            return foo;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Found more than one @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Unexpected tag `@returns`',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            returns: false,
          },
        },
      },
    },
    {
      code: `
          /**
           * @param foo
           */
          function quux (foo) {
            return 'bar';
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          exemptedBy: [
            'notPresent',
          ],
        },
      ],
    },
    {
      code: `
      /**
       * @param {array} a
       */
      async function foo(a) {
        return;
      }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
      /**
       * @param {array} a
       */
      async function foo(a) {
        return Promise.all(a);
      }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
      class foo {
        /** gets bar */
        get bar() {
          return 0;
        }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          checkGetters: true,
        },
      ],
    },
    {
      code: `
        class TestClass {
          /**
           *
           */
          constructor() {
            return new Map();
          }
        }
        `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          checkConstructors: true,
        },
      ],
    },
    {
      code: `
      class TestClass {
        /**
         *
         */
        get Test() {
          return 0;
        }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          checkGetters: true,
        },
      ],
    },
    {
      code: `
      class quux {
        /**
         *
         */
        quux () {
        }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              resolve(foo);
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              setTimeout(() => {
                resolve(true);
              });
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              foo(resolve);
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              while(true) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              do {
                resolve(true);
              }
              while(true)
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              if (true) {
                resolve(true);
              }
              return;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              if (resolve(true)) {
                return;
              }
              return;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              if (true) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              true ? resolve(true) : null;
              return;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            var a = {};
            return new Promise((resolve, reject) => {
              with (a) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        sourceType: 'script',
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            var a = {};
            return new Promise((resolve, reject) => {
              try {
                resolve(true);
              } catch (err) {}
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            var a = {};
            return new Promise((resolve, reject) => {
              try {
              } catch (err) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            var a = {};
            return new Promise((resolve, reject) => {
              try {
              } catch (err) {
              } finally {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            var a = {};
            return new Promise((resolve, reject) => {
              switch (a) {
              case 'abc':
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              if (true) {
                resolve();
              } else {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              for (let i = 0; i < 5 ; i++) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              for (const i of obj) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              for (const i in obj) {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              if (true) {
                return;
              } else {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              function a () {
                resolve(true);
              }
              a();
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              return () => {
                identifierForCoverage;
                resolve(true);
              };
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              a || resolve(true);
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              (r = resolve(true));
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              a + (resolve(true));
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              a, resolve(true);
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              +resolve();
              [...resolve()];
              [...+resolve(true)];
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise(function * (resolve, reject) {
              yield resolve(true)
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise(async function (resolve, reject) {
              await resolve(true)
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              someLabel: {
                resolve(true);
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              var obj = {
                [someKey]: 'val',
                anotherKey: resolve(true)
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              var obj = {
                [resolve(true)]: 'val',
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              \`abc$\{resolve(true)}\`;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              tagTemp\`abc$\{resolve(true)}\`;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              a.b[resolve(true)].c;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              abc?.[resolve(true)].d?.e(resolve(true));
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
      languageOptions: {
        ecmaVersion: 2_020,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              const [a = resolve(true)] = arr;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              const {a = resolve(true)} = obj;
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              import(resolve(true));
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
      languageOptions: {
        ecmaVersion: 2_020,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              class A {
                method1 () {
                  resolve();
                }
                @dec(function () {
                  resolve()
                })
                method2 () {
                  resolve(true);
                }
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              class A {
                method1 () {
                  resolve();
                }
                @dec(function () {
                  resolve(true)
                })
                method2 () {}
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              const a = class {
                [b] () {
                  resolve();
                }
                method1 () {
                  resolve(true);
                }
                method2 () {}
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              const a = class {
                [b] () {
                  resolve(true);
                }
              }
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          export function quux () {
            return new Promise((resolve, reject) => {
              resolve(true);
            });
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      ignoreReadme: true,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise();
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          async function quux () {
            return new Promise();
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          async function quux () {
            return new Promise((resolve, reject) => {});
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
        export class A {
          /**
           * Description.
           */
          public f(): string {
            return "";
          }
        }

        export interface B {
          /**
           * Description.
           */
          f(): string;

          /**
           * Description.
           */
          g: () => string;

          /**
           * Description.
           */
          h(): void;

          /**
           * Description.
           */
          i: () => void;
        }

        /**
         * Description.
         */
        export function f(): string {
          return "";
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @returns declaration.',
        },
        {
          line: 12,
          message: 'Missing JSDoc @returns declaration.',
        },
        {
          line: 17,
          message: 'Missing JSDoc @returns declaration.',
        },
        {
          line: 33,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            ':not(BlockStatement) > FunctionDeclaration',
            'MethodDefinition',
            'TSMethodSignature',
            'TSPropertySignature > TSTypeAnnotation > TSFunctionType',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param ms time in millis
         */
        export const sleep = (ms: number) =>
          new Promise<string>((res) => setTimeout(res, ms));
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param ms time in millis
         */
        export const sleep = (ms: number) => {
          return new Promise<string>((res) => setTimeout(res, ms));
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Gets one.
         */
        const one = () => new Promise((resolve) => {
          resolve(1);
        });
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
    },
    {
      code: `
        /**
         * @param ms time in millis
         */
        export const sleep = (ms: number) =>
          new Promise<void>((res) => setTimeout(res, ms));
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
      /**
       * Reads a test fixture.
       */
      export function readFixture(path: string): Promise<Buffer>;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * Reads a test fixture.
       */
      export function readFixture(path: string): void;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
      /**
       * Reads a test fixture.
       */
      export function readFixture(path: string);
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
      /**
       * @param {array} a
       */
      async function foo(a) {
        return Promise.all(a);
      }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
      /**
       * Description.
       */
      export default async function demo() {
        return true;
      }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
        sourceType: 'module',
      },
    },
    {
      code: `
        /**
         *
         */
        function quux () {}

        class Test {
          /**
           *
           */
          abstract Test(): string;
        }
      `,
      errors: [
        {
          line: 8,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            'FunctionDeclaration',
            {
              context: 'TSEmptyBodyFunctionExpression',
              forceRequireReturn: true,
            },
          ],
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        module.exports = function quux (foo) {

          return foo;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        const a = function quux (foo) {

          return foo;
        };

        export default a;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        export default function quux (foo) {

          return foo;
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          publicOnly: {
            ancestorsOnly: true,
            esm: true,
          },
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        exports.quux = function quux (foo) {

          return foo;
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          publicOnly: {
            cjs: true,
          },
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        window.quux = function quux (foo) {

          return foo;
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          publicOnly: {
            window: true,
          },
        },
      ],
    },
    {
      code: `
        /** Calculates the answer */
        function quux () {
          return 1;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * Calculates the answer
         * @returns
         */
        function quux () {
          return 1;
        }
      `,
    },
    {
      code: `
        /**
         * @param foo The thing
         *   continues here
         */
        function quux (foo) {
          return foo;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * @param foo The thing
         *   continues here
         * @returns
         */
        function quux (foo) {
          return foo;
        }
      `,
    },
    {
      code: `
        /**
         * @param foo */
        function quux (foo) {
          return foo;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * @param foo
         * @returns
         */
        function quux (foo) {
          return foo;
        }
      `,
    },
    {
      code: `
        /**
         * Calculates the answer
         *
         */
        function quux () {
          return 1;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * Calculates the answer
         *
         * @returns
         */
        function quux () {
          return 1;
        }
      `,
    },
    {
      code: `
        /** @param foo */
        function quux (foo) {
          return foo;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @return declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * @param foo
         * @return
         */
        function quux (foo) {
          return foo;
        }
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            returns: 'return',
          },
        },
      },
    },
    {
      code: '/**\r\n * @param a\r\n */\r\nfunction quux (a) {\r\n  return a;\r\n}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: '/**\r\n * @param a\r\n * @returns\r\n */\r\nfunction quux (a) {\r\n  return a;\r\n}',
    },
    {
      code: '/**\r\n * @param a */\r\nfunction quux (a) {\r\n  return a;\r\n}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: '/**\r\n * @param a\r\n * @returns\r\n */\r\nfunction quux (a) {\r\n  return a;\r\n}',
    },
    {
      code: '/** @param a */\r\nfunction quux (a) {\r\n  return a;\r\n}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: '/**\r\n * @param a\r\n * @returns\r\n */\r\nfunction quux (a) {\r\n  return a;\r\n}',
    },
    {
      code: `
        /**
         * Gets one.
         * @return {number} One.
         * @returns {number} One.
         */
        function one () {
          return 1;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Found more than one @returns declaration.',
        },
      ],
    },
    {
      code: `
        /**
         * Example:
         *
         * \`\`\`
         * quux(1);
         */
        function quux (foo) {
          return foo;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @virtual
           */
          function quux () {
            return 5;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            virtual: 'virtual',
          },
        },
      },
    },
    {
      code: `
        /**
         * Waits.
         */
        function quux () {
          return new Promise(function (this: void, resolve) {
            resolve(5);
          });
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @returns declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           * @overload
           * @param {string} foo
           * @returns {string}
           *
           * @param {string} foo
           * @returns {string}
           * @returns {number}
           */
          function quux (foo) {
            return foo;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Found more than one @returns declaration.',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
  ],
  valid: [
    {
      code: `
          /**
           * @virtual
           */
          function quux () {
            return 5;
          }
      `,
    },
    {
      code: `
          /**
           * @virtual
           */
          function quux () {
            throw new Error('must be implemented by subclass!');
          }
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            virtual: 'virtual',
          },
        },
      },
    },
    {
      code: `
        /**
         * @param m The message.
         */
        const log = (m: string): void => console.log(m);
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param id The id.
         */
        const save = async (id: string): Promise<void> => db.save(id);
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param m The message.
         */
        const fail = (m: string): never => panic(m);
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param err The error.
         * @param cb Gets the result.
         */
        function finish (err: Error | null, cb: (err?: Error) => void): void {
          if (err) {
            return cb(err);
          }

          cb();
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param id The id.
         */
        async function save (id: string): Promise<void> {
          return db.save(id);
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Store {
          /**
           * @param id The id.
           */
          remove (id: string): Promise<void> {
            return this.db.remove(id);
          }
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        export interface Shape {
          /** The area. */
          get area (): number;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          checkGetters: false,
          contexts: [
            'TSMethodSignature',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @returns Foo.
           */
          function quux () {

            return foo;
          }
      `,
    },
    {
      code: `
          /**
           * @returns Foo.
           */
          function quux () {

            return foo;
          }
      `,
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (bar) {
            bar.filter(baz => {
              return baz.corge();
            })
          }
      `,
    },
    {
      code: `
          /**
           * @returns Array
           */
          function quux (bar) {
            return bar.filter(baz => {
              return baz.corge();
            })
          }
      `,
    },
    {
      code: `
          /**
           * @returns Array
           */
          const quux = (bar) => bar.filter(({ corge }) => corge())
      `,
    },
    {
      code: `
          /**
           * @inheritdoc
           */
          function quux (foo) {
          }
      `,
    },
    {
      code: `
          /**
           * {@inheritDoc Foo.bar}
           */
          function quux (foo) {
            return foo;
          }
      `,
    },
    {
      code: `
          /**
           * @override
           */
          function quux (foo) {
          }
      `,
    },
    {
      code: `
          /**
           * @constructor
           */
          function quux (foo) {
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @implements
           */
          function quux (foo) {
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @override
           */
          function quux (foo) {

            return foo;
          }
      `,
    },
    {
      code: `
          /**
           * @class
           */
          function quux (foo) {
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @constructor
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @returns {object}
           */
          function quux () {

            return {a: foo};
          }
      `,
    },
    {
      code: `
          /**
           * @returns {object}
           */
          const quux = () => ({a: foo});
      `,
    },
    {
      code: `
          /**
           * @returns {object}
           */
          const quux = () => {
            return {a: foo}
          };
      `,
    },
    {
      code: `
          /**
           * @returns {void}
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           * @returns {void}
           */
          const quux = () => {

          }
      `,
    },
    {
      code: `
          /**
           * @returns {undefined}
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           * @returns {undefined}
           */
          const quux = () => {

          }
      `,
    },
    {
      code: `
          /**
           *
           */
          const quux = () => {

          }
      `,
    },
    {
      code: `
      class Foo {
        /**
         *
         */
        constructor () {
        }
      }
      `,
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
      const language = {
        /**
         * @param {string} name
         */
        set name(name) {
          this._name = name;
        }
      }
      `,
    },
    {
      code: `
          /**
           * @returns {void}
           */
          function quux () {
          }
      `,
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {void}
           */
          function quux () {
            return undefined;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {void}
           */
          function quux () {
            return undefined;
          }
      `,
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {void}
           */
          function quux () {
            return;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {void}
           */
          function quux () {
            return;
          }
      `,
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /** @type {RequestHandler} */
          function quux (req, res , next) {
            return;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {Promise}
           */
          async function quux () {
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {Promise}
           */
          async function quux () {
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          async function quux () {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           *
           */
          const quux = async function () {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           *
           */
          const quux = async () => {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
      /** foo class */
      class foo {
        /** foo constructor */
        constructor () {
          // =>
          this.bar = true;
        }
      }

      export default foo;
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
          /**
           *
           */
          function quux () {
          }
      `,
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @type {MyCallback}
           */
          function quux () {

          }
      `,
      options: [
        {
          exemptedBy: [
            'type',
          ],
        },
      ],
    },
    {
      code: `
      /**
       * @param {array} a
       */
      async function foo(a) {
        return;
      }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           *
           */
      `,
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @async
           */
      `,
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @function
           */
      `,
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * @callback
           */
      `,
      options: [
        {
          forceRequireReturn: true,
        },
      ],
    },
    {
      code: `
          /**
           * @function
           * @async
           */
      `,
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @callback
           * @async
           */
      `,
      options: [
        {
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @function
           */
      `,
      options: [
        {
          contexts: [
            'any',
          ],
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          /**
           * @callback
           */
      `,
      options: [
        {
          contexts: [
            'any',
          ],
          forceReturnsWithAsync: true,
        },
      ],
    },
    {
      code: `
          class foo {
            get bar() {
              return 0;
            }
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          checkGetters: false,
        },
      ],
    },
    {
      code: `
          class foo {
            /** @returns zero */
            get bar() {
              return 0;
            }
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          checkGetters: true,
        },
      ],
    },
    {
      code: `
          class foo {
            /** @returns zero */
            get bar() {
              return 0;
            }
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          checkGetters: false,
        },
      ],
    },
    {
      code: `
        class TestClass {
          /**
           *
           */
          constructor() { }
        }
        `,
    },
    {
      code: `
        class TestClass {
          /**
           * @returns A map.
           */
          constructor() {
            return new Map();
          }
        }
        `,
    },
    {
      code: `
        class TestClass {
          /**
           *
           */
          constructor() { }
        }
        `,
      options: [
        {
          checkConstructors: false,
        },
      ],
    },
    {
      code: `
      class TestClass {
        /**
         *
         */
        get Test() { }
      }
      `,
    },
    {
      code: `
      class TestClass {
        /**
         * @returns A number.
         */
        get Test() {
          return 0;
        }
      }
      `,
    },
    {
      code: `
      class TestClass {
        /**
         *
         */
        get Test() {
          return 0;
        }
      }
      `,
      options: [
        {
          checkGetters: false,
        },
      ],
    },
    {
      code: `
      class TestClass {
        /**
         *
         */
        get Test() {
          return 0;
        }
      }
      `,
      options: [
        {
          checkGetters: false,
          contexts: [
            'MethodDefinition',
          ],
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              resolve();
            });
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              setTimeout(() => {
                resolve();
              });
            });
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              foo();
            });
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              abc((resolve) => {
                resolve(true);
              });
            });
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {

            return new Promise(function (resolve, reject) {
              abc(function (resolve) {
                resolve(true);
              });
            });
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise((resolve, reject) => {
              if (true) {
                resolve();
              }
            });
            return;
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return new Promise();
          }
      `,
    },
    {
      code: `
        /**
         * Description.
         */
        async function foo() {
          return new Promise(resolve => resolve());
        }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
      /** Enumerates possible genders for a product's target demographic. */
      enum Gender {
        Unisex,
        Mens,
        Women
      }

      export default Gender;
      `,
      ignoreReadme: true,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            ':not(:matches(VariableDeclarator))',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param ms time in millis
         */
        export const sleep = (ms: number) =>
          new Promise<void>((res) => setTimeout(res, ms));
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param ms time in millis
         */
        export const sleep = (ms: number) => {
          return new Promise<void>((res) => setTimeout(res, ms));
        };
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param ms time in millis
         */
        export const sleep = (ms) => new Promise((resolve) => {
          setTimeout(() => resolve(), ms);
        });
      `,
    },
    {
      code: `
      /**
       * Reads a test fixture.
       *
       * @returns The file contents as buffer.
       */
      export function readFixture(path: string): Promise<Buffer>;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * Reads a test fixture.
       *
       * @returns {void}.
       */
      export function readFixture(path: string): void;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * Reads a test fixture.
       */
      export function readFixture(path: string): void;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * Reads a test fixture.
       */
      export function readFixture(path: string);
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         *
         */
        function quux () {}

        class Test {
          /**
           * @returns {string} The test value
           */
          abstract Test(): string;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            'FunctionDeclaration',
            {
              context: 'TSEmptyBodyFunctionExpression',
              forceRequireReturn: true,
            },
          ],
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function quux (foo) {

          return foo;
        }
      `,
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): asserts val is string;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): asserts val;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export function quux(val: unknown): asserts val is string;
        export function quux(val: unknown) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Does it.
         * @param val The value.
         */
        export declare function quux(val: unknown): Promise<void>;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Gets one.
         * @return {number} One.
         */
        function one () {
          return 1;
        }
      `,
      options: [
        {
          enableFixer: true,
        },
      ],
    },
    {
      code: `
        /**
         * Resolves without a value.
         */
        function quux () {
          return new Promise(function (this: void, resolve) {
            resolve();
          });
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * The executor has no \`resolve\`.
         */
        function quux () {
          return new Promise(function (this: void) {
            foo.bar(5);
          });
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * The callback has a \`resolve\` of its own.
         */
        function quux () {
          return new Promise((resolve) => {
            ask(function (this: Foo, resolve) {
              resolve(5);
            });
          });
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           * @overload
           * @param {string} foo
           * @returns {string}
           *
           * @overload
           * @param {number} foo
           * @returns {number}
           *
           * @param {string | number} foo
           * @returns {string | number}
           */
          function quux (foo) {
            return foo;
          }
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
          /**
           * @overload
           * @param {string} foo
           * @returns {string}
           *
           * @overload
           * @param {number} foo
           * @returns {number}
           */
          function quux (foo) {
            return foo;
          }
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
          /**
           * @overload
           * @this {Foo}
           * @param {string} foo
           * @returns {string}
           *
           * @overload
           * @param {number} foo
           * @this {Foo}
           * @param {number} bar
           * @returns {number}
           *
           * @this {Foo}
           * @param {string | number} foo
           * @param {number} [bar]
           * @returns {string | number}
           */
          function quux (foo, bar) {
            return foo;
          }
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
          const quux = /** @satisfies {RequestHandler} */ ((req, res) => {
            return res.end();
          });
      `,
    },
  ],
});
