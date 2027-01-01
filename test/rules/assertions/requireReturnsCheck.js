import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
      /**
       * @returns {Array<string | (number | undefined)>} The matching values.
       */
      function lookup(found) {
        if (found) {
          return ['found'];
        }
      }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @return
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @return declaration present but return expression not available in function.',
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
             * @returns
             */
            const quux = () => {}
        `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {undefined} Foo.
           * @returns {String} Foo.
           */
          function quux () {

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
      const language = {
        /**
         * @param {string} name
         * @returns {string}
         */
        get name() {
          this._name = name;
        }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          class Foo {
            /**
             * @returns {string}
             */
            bar () {
            }
          }
      `,
      errors: [
        {
          line: 3,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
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
         * @returns {string}
         */
        function f () {
          function g() {
            return 'foo'
          }

          () => {
            return 5
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
           */
          async function quux() {}
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {IterableIterator<any>}
           */
          function * quux() {}
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      settings: {
        jsdoc: {
          mode: 'jsdoc',
        },
      },
    },
    {
      code: `
          /**
           * @returns {IterableIterator<any>}
           */
          function * quux() {}
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          exemptGenerators: false,
        },
      ],
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
           */
          function quux() {
            return new Promise((resolve, reject) => {})
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
           */
          function quux() {
            return new Promise((resolve, reject) => {
              setTimeout(() => {
                resolve();
              });
            })
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
           */
          const quux = () => new Promise((resolve, reject) => {
            setTimeout(() => {
              resolve();
            });
          });
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
        /**
         * Description.
         * @returns {SomeType}
         */
        async function foo() {
          return new Promise(resolve => resolve());
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
        /**
         * Description.
         * @returns {void}
         */
        async function foo() {
          return new Promise(resolve => resolve());
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          exemptAsync: false,
          reportMissingReturnForUndefinedTypes: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns { void } Foo.
           */
          function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      options: [
        {
          reportMissingReturnForUndefinedTypes: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {never} Foo.
           */
          function quux () {
            return undefined;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration set with "never" but return expression is present in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {never}
           */
          function quux (foo) {
            return foo;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration set with "never" but return expression is present in function.',
        },
      ],
    },
    {
      code: `
      /**
       * Reads a test fixture.
       *
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
       *
       * @returns The file contents as buffer.
       */
      export function readFixture(path: string): void;
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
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
       *
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
       *
       * @returns The file contents as buffer.
       */
      export function readFixture(path: string);
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * @returns {SomeType}
       */
      function quux (path) {
        if (true) {
          return;
        }
        return 15;
      };
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
      /**
       * Reads a test fixture.
       *
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
       *
       * @returns The file contents as buffer.
       */
      export function readFixture(path: string): void {
        return;
      };
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
              return true;
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
            } else {
              return;
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux (someVar) {
            switch (someVar) {
            case 1:
              return true;
            case 2:
              return;
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {boolean}
           */
          const quux = (someVar) => {
            if (someVar) {
              return true;
            }
          };
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            try {
              return true;
            } catch (error) {
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            try {
              return true;
            } catch (error) {
              return true;
            } finally {
              return;
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
              throw new Error('abc');
            }

            throw new Error('def');
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
              return true;
            }

            const a = () => {};
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
      /**
       * @returns {SomeType} Baz.
       */
      function foo() {
          switch (true) {
              default:
                  switch (false) {
                      default: return;
                  }
                  return "baz";
          }
      };
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
        /**
         * @returns {number}
         */
        function foo() {
          let n = 1;
          while (n > 0.5) {
            n = Math.random();
            if (n < 0.2) {
              return n;
            }
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {number}
           */
          async function quux (foo) {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Function is async or otherwise returns a Promise but the return type is a native type.',
        },
      ],
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
      /**
       * @typedef {{ ok: boolean }} MaybeResult
       */

      /**
       * @returns {MaybeResult} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return;
        }
      };
      `,
      errors: [
        {
          line: 6,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
      /**
       * @typedef {{ ok: boolean }} MaybeResult
       */

      /**
       * @returns {MaybeResult|string} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return;
        }
      };
      `,
      errors: [
        {
          line: 6,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
      /**
       * @typedef {{ ok: boolean }} MaybeResult
       */

      /**
       * @returns {Array<MaybeResult|void>} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return;
        }
      };
      `,
      errors: [
        {
          line: 6,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a': {
              log(kind);
              break;
            }
            default:
              return 'other';
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              if (log(kind)) {
                break;
              }

              return 'a';
            default:
              return 'other';
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              if (log(kind)) {
                return 'a';
              } else {
                break;
              }

            default:
              return 'other';
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              try {
                break;
              } catch {
                log(kind);
              }

            default:
              return 'other';
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              try {
                log(kind);
              } catch {
                break;
              }

            default:
              return 'other';
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              return 'a';
            default:
              log(kind);
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
        /**
         * Logs.
         * @return {number} One.
         */
        function log () {
          console.log(1);
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
        /**
         * The callback has a \`resolve\` of its own.
         * @returns {Promise<number>}
         */
        function quux () {
          return new Promise((resolve) => {
            ask(function (this: Foo, resolve) {
              resolve(5);
            });
          });
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
        /**
         * @returns {string} The version.
         */
        function quux () {
          try {
            return readVersion();
          } catch (error) {
            console.error(error);
            process.exitCode = 1;
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
    },
    {
      code: `
        /**
         * @returns {string} The version.
         */
        function quux () {
          if (version) {
            return version;
          }

          process.emitWarning('No version');
        }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
        },
      ],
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
    {
      code: `
          /**
           * @overload
           * @param {string} foo
           * @returns {string}
           *
           * @param {string} foo
           * @returns {string}
           */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @returns declaration present but return expression not available in function.',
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
           * @returns {string} Foo.
           */
          function quux () {

            return foo;
          }
      `,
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
           * @returns {SomeType} Foo.
           */
          const quux = () => foo;
      `,
    },
    {
      code: `
          /**
           * @returns {undefined} Foo.
           */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * @returns { void } Foo.
           */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
           */
          async function quux() {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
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
           * @returns {Promise<void>}
           */
          const quux = async () => {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           * @param ms time in millis
           * @returns {Promise<void>}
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
           * @returns Foo.
           * @abstract
           */
          function quux () {
            throw new Error('must be implemented by subclass!');
          }
      `,
    },
    {
      code: `
          /**
           * @returns Foo.
           * @virtual
           */
          function quux () {
            throw new Error('must be implemented by subclass!');
          }
      `,
    },
    {
      code: `
          /**
           * @returns Foo.
           * @constructor
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           * @interface
           */
          class Foo {
            /**
             * @returns {string}
             */
            bar () {
            }
          }
      `,
    },
    {
      code: `
          /**
           * @record
           */
          class Foo {
            /**
             * @returns {string}
             */
            bar () {
            }
          }
      `,
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
          /**
           * @returns {undefined} Foo.
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           * @returns {void} Foo.
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           * @returns {void} Foo.
           */
          function quux () {
            return undefined;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {never} Foo.
           */
          function quux () {
          }
      `,
    },
    {
      code: `
          /**
           * @returns {void} Foo.
           */
          function quux () {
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
            return undefined;
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            return;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            try {
              return true;
            } catch (err) {
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            try {
            } finally {
              return true;
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            try {
              something();
            } catch (err) {
              return true;
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            switch (true) {
            case 'abc':
              return true;
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            for (const i of abc) {
              return true;
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            for (const a in b) {
              return true;
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            for (const a of b) {
              return true;
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            loop: for (const a of b) {
              return true;
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            for (let i=0; i<n; i+=1) {
              return true;
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            while(true) {
              return true
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            do {
              return true
            }
            while(true)
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
              return true;
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            var a = {};
            with (a) {
              return true;
            }
          }
      `,
      languageOptions: {
        sourceType: 'script',
      },
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
              return true;
            } else {
              return true;
            }
            return true;
          }
      `,
    },
    {
      code: `
          /**
           * @returns {Promise<number>}
           */
          async function quux() {
            return 5;
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
          /**
           * @returns {Promise<number>}
           */
          async function quux() {
            return 5;
          }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {Promise<void>}
           */
          function quux() {
            return new Promise((resolve, reject) => {
              setTimeout(() => {
                resolve(true);
              });
            })
          }
      `,
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
        /**
         * Description.
         * @returns {void}
         */
        async function foo() {
          return new Promise(resolve => resolve());
        }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          reportMissingReturnForUndefinedTypes: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns { void } Foo.
           */
          function quux () {
            return undefined;
          }
      `,
      options: [
        {
          reportMissingReturnForUndefinedTypes: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns { string } Foo.
           */
          function quux () {
            return 'abc';
          }
      `,
      options: [
        {
          reportMissingReturnForUndefinedTypes: true,
        },
      ],
    },
    {
      code: `
          /**
           * @returns {IterableIterator<any>}
           */
          function * quux() {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
          /**
           * @returns {IterableIterator<any>}
           */
          function * quux() {}
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
      options: [
        {
          exemptGenerators: true,
        },
      ],
      settings: {
        jsdoc: {
          mode: 'jsdoc',
        },
      },
    },
    {
      code: `
      /**
       * @param {unknown} val
       * @returns { asserts val is number }
       */
      function assertNumber(val) {
        assert(typeof val === 'number');
      }
      `,
    },
    {
      code: `
      /**
       * Reads a test fixture.
       *
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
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
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
       *
       * @returns {SomeType} The file contents as buffer.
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
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
       *
       * @returns The file contents as buffer.
       */
      export function readFixture(path: string): Promise<Buffer> {
        return new Promise(() => {});
      }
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
       * @param path The path to resolve relative to the fixture base. It will be normalized for the
       * operating system.
       *
       * @returns {void} The file contents as buffer.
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
       * @returns {SomeType}
       */
      function quux (path) {
        if (true) {
          return 5;
        }
        return 15;
      };
      `,
    },
    {
      code: `
      /**
       * @returns {SomeType} Foo.
       */
      const quux = () => new Promise((resolve) => {
        resolve(3);
      });
      `,
    },
    {
      code: `
      /**
       * @returns {SomeType} Foo.
       */
      const quux = function () {
        return new Promise((resolve) => {
          resolve(3);
        });
      };
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            if (true) {
              return true;
            }

            throw new Error('Fail');
          }
      `,
    },
    {
      code: `
      /**
       * @returns Baz.
       */
      function foo() {
          switch (true) {
              default:
                  switch (false) {
                      default: break;
                  }
                  return "baz";
          }
      };
      `,
    },
    {
      code: `
      /**
       * Return a V1 style query identifier.
       *
       * @param {string} id - The query identifier.
       * @returns {string} V1 style query identifier.
       */
      function v1QueryId(id) {
          switch (id) {
              case 'addq':
              case 'aliq':
              case 'locq':
                  return id.substring(3);
              case 'lost':
                  return id.substring(4);
              default:
                  return id;
          }
      }
      `,
    },
    {
      code: `
      /**
       * Parses the required header fields for the given SIP message.
       *
       * @param {string} logPrefix - The log prefix.
       * @param {string} sipMessage - The SIP message.
       * @param {string[]} headers - The header fields to be parsed.
       * @returns {object} Object with parsed header fields.
       */
      function parseSipHeaders(logPrefix, sipMessage, headers) {
          try {
              return esappSip.parseHeaders(sipMessage, headers);
          } catch (err) {
              logger.error(logPrefix, 'Failed to parse');
              return {};
          }
      }
      `,
    },
    {
      code: `
          /**
           * @returns {true}
           */
          function quux () {
            try {
            } catch (error) {
            } finally {
              return true;
            }
          }
      `,
    },
    {
      code: `
      /** Returns true.
       *
       * @returns {boolean} true
       */
      function getTrue() {
        try {
          return true;
        } finally {
          console.log('returning...');
        }
      }
      `,
    },
    {
      code: `
      /**
       * Maybe return a boolean.
       * @returns {boolean|void} true, or undefined.
       */
      function maybeTrue() {
        if (Math.random() > 0.5) {
          return true;
        }
      }
      `,
    },
    {
      code: `
      /**
       * @returns {string | (number | undefined)} The matching value, if found.
       */
      function lookup(found) {
        if (found) {
          return 'found';
        }
      }
      `,
    },
    {
      code: `
      /**
       * @typedef {string | (number | undefined)} T
       */

      /**
       * @returns {T}
       */
      function lookup(found) {
        if (found) {
          return 'found';
        }
      }
      `,
    },
    {
      code: `
      /**
       * @param {string} name
       *
       * @typedef {void | { loadTime: number; runTime: number; totalTime: number }} PerfResult
       * @returns {PerfResult} Perf result
       */
      const perfCase = name => {
        const loadStartTime = performance.now();

        let syncFn;

        try {
          syncFn = require(\`./\${name}.cjs\`);
        } catch {
          return;
        }

        const loadTime = performance.now() - loadStartTime;

        let i = RUN_TIMES;

        const runStartTime = performance.now();

        while (i-- > 0) {
          syncFn(__filename);
        }

        const runTime = performance.now() - runStartTime;

        return {
          loadTime,
          runTime,
          totalTime: runTime + loadTime,
        };
      };
      `,
    },
    {
      code: `
      /**
       * Maybe return a boolean.
       * @return {boolean|void} true, or undefined.
       */
      function maybeTrue() {
        if (Math.random() > 0.5) {
          return true;
        }
      }
      `,
      ignoreReadme: true,
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
      /**
       * @typedef {void | { ok: boolean }} MaybeResult
       */

      /**
       * @returns {MaybeResult} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };
      `,
    },
    {
      code: `
      /**
       * @typedef {void | { ok: boolean }} MaybeResult
       */

      /**
       * @returns {MaybeResult} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };
      `,
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
      /**
       * @returns {MaybeResult} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };

      /**
       * @typedef {void | { ok: boolean }} MaybeResult
       */
      `,
    },
    {
      code: `
      /**
       * @typedef {undefined | { ok: boolean }} MaybeResult
       */

      /**
       * @returns {MaybeResult|string} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };
      `,
    },
    {
      code: `
      /**
       * @typedef {{ ok: boolean }} MaybeResult
       */

      /**
       * @returns {MaybeResult|void} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };
      `,
    },
    {
      code: `
      /**
       * @typedef {{ ok: boolean }} MaybeResult
       */

      /**
       * @returns {(MaybeResult|void)} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };
      `,
    },
    {
      code: `
      /**
       * @typedef {{ ok: boolean }} MaybeResult
       */

      /**
       * @returns {(MaybeResult|undefined)} Result.
       */
      const maybeResult = () => {
        if (Math.random() > 0.5) {
          return { ok: true };
        }
      };
      `,
    },
    {
      code: `
      /**
       * @param {AST} astNode
       * @returns {AST}
       */
      const getTSFunctionComment = function (astNode) {
        switch (greatGrandparent.type) {
        case 'VariableDeclarator':
          if (greatGreatGrandparent.type === 'VariableDeclaration') {
            return greatGreatGrandparent;
          }

        default:
          return astNode;
        }
      };
      `,
    },
    {
      code: `
      const f =
        /**
         * Description.
         *
         * @returns Result.
         */
        () => {
          return function () {};
        };
      `,
    },
    {
      code: `
      /**
       * Description.
       *
       * @returns Result.
       */
      export function f(): string {
        return "";

        interface I {}
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * @param {boolean} bar A fun variable.
       * @returns {*} Anything at all!
       */
      function foo( bar ) {
        if ( bar ) {
          return functionWithUnknownReturnType();
        }
      }
      `,
    },
    {
      code: `
      /**
       * @returns Baz.
       */
      function foo() {
          switch (true) {
              default:
                  switch (false) {
                      default: return;
                  }
                  return "baz";
          }
      };
      `,
    },
    {
      code: `
      /**
       * @returns
       */
      const quux = (someVar) => {
        if (someVar) {
          return true;
        }
      };
  `,
    },
    {
      code: `
        /**
         * @returns {number}
         */
        function foo() {
          while (true) {
            const n = Math.random();
            if (n < 0.5) {
              return n;
            }
          }
        }
      `,
    },
    {
      code: `
        /**
         * @returns {number}
         */
        function foo() {
          while (1) {
            const n = Math.random();
            if (n < 0.5) {
              return n;
            }
          }
        }
      `,
    },
    {
      code: `
        /**
         * @returns {number}
         */
        function foo() {
          do {
            const n = Math.random();
            if (n < 0.5) {
              return n;
            }
          } while (1);
        }
      `,
    },
    {
      code: `
        /**
         * @returns {number}
         */
        function foo() {
          for (;;) {
            const n = Math.random();
            if (n < 0.5) {
              return n;
            }
          }
        }
      `,
    },
    {
      code: `
        /**
         * @returns {number}
         */
        function foo() {
          for (let i = 1; true; i++) {
            const n = Math.random() * i;
            if (n > 5) {
              return n;
            }
          }
        }
      `,
    },
    {
      code: `
      /**
       * Maybe return undefined.
       * @returns {{bar: string, [Symbol.dispose](): void}|void} true, or undefined.
       */
      function maybeTrue() {
        if (Math.random() > 0.5) {
          return true;
        }
      }
      `,
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a': {
              return 'a';
            }
            default: {
              return 'other';
            }
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              for (const item of kind) {
                break;
              }

              return 'a';
            default:
              return 'other';
            }
          }
      `,
    },
    {
      code: `
          /**
           * @returns {string}
           */
          function quux (kind) {
            switch (kind) {
            case 'a':
              try {
                log(kind);
              } finally {
                log(kind);
              }

            default:
              return 'other';
            }
          }
      `,
    },
    {
      code: `
        /**
         * @returns {Promise<number>}
         */
        function quux () {
          return new Promise(function (this: void, resolve) {
            resolve(5);
          });
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          exemptAsync: false,
        },
      ],
    },
    {
      code: `
        /**
         * @returns {string} The version.
         */
        function quux () {
          try {
            return readVersion();
          } catch (error) {
            console.error(error);
            process.exit(1);
          }
        }
      `,
    },
    {
      code: `
        /**
         * @returns {string} The version.
         */
        function quux () {
          if (version) {
            return version;
          }

          console.error('No version');
          process.exit(1);
        }
      `,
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
  ],
});
