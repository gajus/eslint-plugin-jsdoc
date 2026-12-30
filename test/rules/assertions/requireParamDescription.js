import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
          /**
           * @param {object} root0
           * @param {string} root0.a The a.
           */
          function quux (this: Window, {a}: {a: string}) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing root description for @param.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          setDefaultDestructuredRootDescription: true,
        },
      ],
      output: `
          /**
           * @param {object} root0 The root object
           * @param {string} root0.a The a.
           */
          function quux (this: Window, {a}: {a: string}) {}
      `,
    },
    {
      code: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @param "foo" description.',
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
          /**
           * @function
           * @param foo
           */
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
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
          /**
           * @callback
           * @param foo
           */
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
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
          /**
           * @arg foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @arg "foo" description.',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            param: 'arg',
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

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Unexpected tag `@param`',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            param: false,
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

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock:has(JsdocTag:not([name=props]))',
              context: 'FunctionDeclaration',
            },
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @param {number} foo Foo description
           * @param {object} root
           * @param {boolean} baz Baz description
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing root description for @param.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootDescription: true,
        },
      ],
      output: `
          /**
           * @param {number} foo Foo description
           * @param {object} root The root object
           * @param {boolean} baz Baz description
           */
          function quux (foo, {bar}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param {object} options The options
           * @param {number} options.age
           */
          function quux ({age}) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "options.age" description.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootDescription: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {{
           *   bar: string
           * }} root
           */
          function quux ({bar}) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing root description for @param.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootDescription: true,
        },
      ],
      output: `
          /**
           * @param {{
           *   bar: string
           * }} root The root object
           */
          function quux ({bar}) {}
      `,
    },
    {
      code: `
          /**
           * @param {number} foo Foo description
           * @param {object} root
           * @param {boolean} baz Baz description
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing root description for @param.',
        },
      ],
      options: [
        {
          defaultDestructuredRootDescription: 'Root description',
          setDefaultDestructuredRootDescription: true,
        },
      ],
      output: `
          /**
           * @param {number} foo Foo description
           * @param {object} root Root description
           * @param {boolean} baz Baz description
           */
          function quux (foo, {bar}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param {number} foo Foo description
           * @param {object} root
           * @param {boolean} baz Baz description
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "root" description.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootDescription: false,
        },
      ],
    },
    {
      code: `
          /**
           * Desc.
           * @param foo
           */
          export function quux (foo) {
            return foo;
          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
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
           * Desc.
           * @param foo
           */
          function quux (foo) {
            return foo;
          }
          module.exports = quux;
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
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
           * Desc.
           * @param foo
           */
          function quux (foo) {
            return foo;
          }
          export {quux};
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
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
         * @callback SomeCallback
         * @param {string} value
         * @returns {string}
         */

        /**
         *
         */
        export class ExportedClass {
          /**
           * @param {string} value
           * @returns {string}
           */
          method(value) {
            return value;
          }
        }

        /**
         * @param {string} value
         * @returns {string}
         */
        export function exportedFunction(value) {
          return value;
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "value" description.',
        },
        {
          line: 13,
          message: 'Missing JSDoc @param "value" description.',
        },
        {
          line: 22,
          message: 'Missing JSDoc @param "value" description.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          publicOnly: {
            cjs: false,
            esm: true,
          },
        },
      ],
    },
    {
      code: `
          /**
           * Desc.
           * @param foo
           */
          export declare function quux (foo: string): void;
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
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
           * Desc.
           * @param foo
           */
          export function quux (foo: string): void;
          export function quux (foo: any) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          export namespace NS {
            /**
             * Desc.
             * @param foo
             */
            export function quux (foo: string) {}
          }
      `,
      errors: [
        {
          line: 5,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          declare module 'x' {
            /**
             * Desc.
             * @param foo
             */
            export function quux (foo: string): void;
          }
      `,
      errors: [
        {
          line: 5,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          export declare namespace NS {
            /**
             * @param foo
             */
            function quux (foo: string): void;
            namespace Inner {
              /**
               * @param bar
               */
              function quux2 (bar: string): void;
            }
          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
        {
          line: 9,
          message: 'Missing JSDoc @param "bar" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export {Quux};
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export {Quux as Q};
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export = Quux;
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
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
           * @param foo
           */
          function quux (foo: string) {}
          export = quux;
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          class Quux {
            /**
             * @param foo
             */
            quux (foo: string) {}
          }
          export = Quux;
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          declare namespace Quux {
            /**
             * @param foo
             */
            function quux (foo: string): void;
          }
          export = Quux;
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          declare namespace Quux {
            namespace Inner {
              /**
               * @param foo
               */
              function quux (foo: string): void;
            }
          }
          export default Quux;
      `,
      errors: [
        {
          line: 5,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          declare module 'quux' {
            namespace Inner {
              /**
               * @param foo
               */
              function quux (foo: string): void;
            }
          }
      `,
      errors: [
        {
          line: 5,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export default Quux;
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux.Corge {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export {Quux};
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "foo" description.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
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
           * @param {number} b
           */
          function quux (...[, b]) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @param "b" description.',
        },
      ],
    },
  ],
  valid: [
    {
      code: `
          /**
           * @param {object} root0
           * @param {string} root0.a The a.
           */
          function quux (this: Window, {a}: {a: string}) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          exemptDestructuredRootsFromChecks: true,
        },
      },
    },
    {
      code: `
          /**
           * @param {Window} this The window.
           * @param {object} root0
           * @param {string} root0.a The a.
           */
          function quux (this: Window, {a}: {a: string}) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          exemptDestructuredRootsFromChecks: true,
        },
      },
    },
    {
      code: `
          declare namespace Quux {
            /**
             * @param foo
             */
            function quux (foo: string): void;
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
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
           * @param foo
           */
          function quux (foo: string) {}
          export = other;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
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
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo Foo.
           */
          function quux (foo) {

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
           * @function
           * @param foo
           */
      `,
    },
    {
      code: `
          /**
           * @callback
           * @param foo
           */
      `,
    },
    {
      code: `
      /**
       * Checks if the XML document sort of equals another XML document.
       * @param {Object} obj The other object.
       * @param {{includeWhiteSpace: (boolean|undefined),
       *    ignoreElementOrder: (boolean|undefined)}} [options] The options.
       * @return {expect.Assertion} The assertion.
       */
      expect.Assertion.prototype.xmleql = function (obj, options) {
      }
      `,
      ignoreReadme: true,
    },
    {
      code: `
          /**
           * @param props
           */
          function quux (props) {

          }
      `,
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock:has(JsdocTag:not([name=props]))',
              context: 'FunctionDeclaration',
            },
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @param {number} foo Foo description
           * @param {object} root
           * @param {boolean} baz Baz description
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      settings: {
        jsdoc: {
          exemptDestructuredRootsFromChecks: true,
        },
      },
    },
    {
      code: `
          /**
           * @param {number} foo Foo description
           * @param {object} root
           * @param {object} root.bar
           */
          function quux (foo, {bar: {baz}}) {

          }
      `,
      settings: {
        jsdoc: {
          exemptDestructuredRootsFromChecks: true,
        },
      },
    },
    {
      code: `
          /**
           * Desc.
           * @param foo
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
           * Desc.
           * @param foo
           */
          function quux (foo) {
            return foo;
          }
          module.exports = quux;
      `,
      options: [
        {
          publicOnly: {
            cjs: false,
          },
        },
      ],
    },
    {
      code: `
          namespace NS {
            /**
             * Desc.
             * @param foo
             */
            export function quux (foo: string) {}
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          export namespace NS {
            /**
             * Desc.
             * @param foo
             */
            function quux (foo: string): void;
            function quux (foo: any) {}
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          export namespace NS {
            declare namespace Inner {
              /**
               * @param foo
               */
              function quux (foo: string): void;
            }
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export {Quux} from './quux';
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            /**
             * @param foo
             */
            export function quux (foo: string) {}
          }
          export {Corge};
          export default 5;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
    {
      code: `
          namespace Quux {
            namespace Corge {
              /**
               * @param foo
               */
              export function quux (foo: string) {}
            }
          }
          export {Quux};
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          publicOnly: true,
        },
      ],
    },
  ],
});
