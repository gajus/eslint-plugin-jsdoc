import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * @param {{
         *   host: string,
         *
         *   port: number
         * }} config The config
         * @param name The name
         */
        function quux (config, name) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
        /**
         * @param config The config
         * @param name The name
         */
        function quux (config, name) {}
      `,
    },
    {
      code: `
        /**
         * @returns {{
         *   host: string,
         *
         *   port: number
         * }}
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @returns.',
        },
      ],
      output: `
        /**
         * @returns
         */
        function quux () {}
      `,
    },
    {
      code: `
          /**
           * @param {number} foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
      class quux {
        /**
         * @param {number} foo
         */
        bar (foo) {

        }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
      class quux {
        /**
         * @param foo
         */
        bar (foo) {

        }
      }
      `,
    },
    {
      code: `
          /**
           * @param {number} foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
      output: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
      class quux {
        /**
         * @param {number} foo
         */
        quux (foo) {

        }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @param.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
      output: `
      class quux {
        /**
         * @param foo
         */
        quux (foo) {

        }
      }
      `,
    },
    {
      code: `
          /**
           * @param {number} foo
           */
          export function quux (foo) {
          }

          /**
           * @param {number} bar
           */
          export default function quuxDefault (bar) {
          }

          const obj = {
            /**
             * @param {number} baz
             */
            quuxMethod (baz) {
            },
          };
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
        {
          line: 9,
          message: 'Types are not permitted on @param.',
        },
        {
          line: 16,
          message: 'Types are not permitted on @param.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
      output: `
          /**
           * @param foo
           */
          export function quux (foo) {
          }

          /**
           * @param bar
           */
          export default function quuxDefault (bar) {
          }

          const obj = {
            /**
             * @param baz
             */
            quuxMethod (baz) {
            },
          };
      `,
    },
    {
      code: `
          /**
           * @function
           * @param {number} foo
           */
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @param.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
      output: `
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
           * @param {number} foo
           */
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @param.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
      output: `
          /**
           * @callback
           * @param foo
           */
      `,
    },
    {
      code: `
          /**
           * @returns {number}
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @returns.',
        },
      ],
      output: `
          /**
           * @returns
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Beep
           * Boop
           *
           * @returns {number}
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 6,
          message: 'Types are not permitted on @returns.',
        },
      ],
      output: `
          /**
           * Beep
           * Boop
           *
           * @returns
           */
          function quux () {

          }
      `,
    },
    {
      code: `
        export interface B {
          /**
           * @param {string} paramA
           */
          methodB(paramB: string): void
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @param.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      output: `
        export interface B {
          /**
           * @param paramA
           */
          methodB(paramB: string): void
        }
      `,
    },
    {
      code: `
        /**
         * @param {string} a
         */
        declare function quux (a: string): void;
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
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
      output: `
        /**
         * @param a
         */
        declare function quux (a: string): void;
      `,
    },
    {
      code: `
        /**
         * @class
         * @property {object} x
         */
        class Example {
          x: number;
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @property in the supplied context.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      output: `
        /**
         * @class
         * @property x
         */
        class Example {
          x: number;
        }
      `,
    },
    {
      code: `
        /**
         * Returns a Promise...
         *
         * @param {number} ms - The number of ...
         */
        const sleep = (ms: number): Promise<unknown> => {};
      `,
      errors: [
        {
          line: 5,
          message: 'Types are not permitted on @param.',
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
      output: `
        /**
         * Returns a Promise...
         *
         * @param ms - The number of ...
         */
        const sleep = (ms: number): Promise<unknown> => {};
      `,
    },
    {
      code: `
        /**
         * Returns a Promise...
         *
         * @param {number} ms - The number of ...
         */
        export const sleep = (ms: number): Promise<unknown> => {};
      `,
      errors: [
        {
          line: 5,
          message: 'Types are not permitted on @param.',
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
      output: `
        /**
         * Returns a Promise...
         *
         * @param ms - The number of ...
         */
        export const sleep = (ms: number): Promise<unknown> => {};
      `,
    },
    {
      code: `
          /**
           * Desc.
           * @param {{a: string,
           *   b: number}} obj The obj
           */
          function quux (obj) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * Desc.
           * @param obj The obj
           */
          function quux (obj) {}
      `,
    },
    {
      code: `
          /**
           * @param {string}
           *   foo The foo
           */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param foo The foo
           */
          function quux (foo) {}
      `,
    },
    {
      code: `
          /**
           * @param {{
           *   a: string
           * }} opts The options.
           */
          function quux (opts) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param opts The options.
           */
          function quux (opts) {}
      `,
    },
    {
      code: `
          /**
           * @returns {{a: string,
           *   b: number}} The result
           */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @returns.',
        },
      ],
      output: `
          /**
           * @returns The result
           */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * @param {string}
           *   foo The foo */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param foo The foo
           */
          function quux (foo) {}
      `,
    },
    {
      code: `
          /**
           * @param {string}foo The foo
           */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param foo The foo
           */
          function quux (foo) {}
      `,
    },
    {
      code: `
          /**
           * @param {string}[foo] The foo
           */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param [foo] The foo
           */
          function quux (foo) {}
      `,
    },
    {
      code: `
          /**
           * @returns {string}The result
           */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @returns.',
        },
      ],
      output: `
          /**
           * @returns The result
           */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * @property {string}foo The foo
           */
          class Quux {}
      `,
      errors: [
        {
          line: 3,
          message: 'Types are not permitted on @property in the supplied context.',
        },
      ],
      output: `
          /**
           * @property foo The foo
           */
          class Quux {}
      `,
    },
  ],
  valid: [
    {
      code: `
          /**
           * @returns {@link SomeType}
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @returns {@linkcode SomeType.prop} of the instance
           */
          function quux () {

          }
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
    },
    {
      code: `
          /**
           * @param foo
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
           * @param {number} foo
           */
      `,
    },
    {
      code: `
          /**
           * @callback
           * @param {number} foo
           */
      `,
    },
    {
      code: `
        /*** Oops that's too many asterisks by accident **/
        function a () {}
      `,
    },
  ],
});
