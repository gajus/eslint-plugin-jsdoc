import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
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
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: `
          /**
           *
           * @example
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
          function quux (someParam) {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      options: [
        {
          exemptNoArguments: true,
        },
      ],
      output: `
          /**
           *
           * @example
           */
          function quux (someParam) {

          }
      `,
    },
    {
      code: `/**
 *
 */
function quux () {

}
      `,
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: `/**
 *
 * @example
 */
function quux () {

}
      `,
    },
    {
      code: `
          /**
           * @example
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @example description.',
        },
      ],
    },
    {
      code: `
      /**
       * @constructor
       */
      function quux () {

      }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: `
      /**
       * @constructor
       * @example
       */
      function quux () {

      }
      `,
    },
    {
      code: `
      /**
       * @constructor
       * @example
       */
      function quux () {

      }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @example description.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          class quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'ClassDeclaration',
          ],
        },
      ],
      output: `
          /**
           *
           * @example
           */
          class quux {

          }
      `,
    },
    {
      code: `
          /**
           *
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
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
           *
           * @example
           */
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
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      options: [
        {
          exemptedBy: [
            'notPresent',
          ],
        },
      ],
      output: `
          /**
           *
           * @example
           */
          function quux () {
          }
      `,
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
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      options: [
        {
          checkGetters: true,
        },
      ],
      output: `
      class TestClass {
        /**
         *
         * @example
         */
        get Test() { }
      }
      `,
    },
    {
      code: `
      class TestClass {
        /**
         * @example
         */
        get Test() { }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @example description.',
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
      class TestClass {
        /**
         *
         */
        set Test(value) { }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      options: [
        {
          checkSetters: true,
        },
      ],
      output: `
      class TestClass {
        /**
         *
         * @example
         */
        set Test(value) { }
      }
      `,
    },
    {
      code: `
      class TestClass {
        /**
         * @example
         */
        set Test(value) { }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @example description.',
        },
      ],
      options: [
        {
          checkSetters: true,
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (someParam) {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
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
           * @example
           */
          function quux (someParam) {

          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (someParam) {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
      output: null,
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
          line: 2,
          message: 'Missing JSDoc @example declaration.',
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
         * @param {number} ms - The number of ...
         * @example
         */
        const sleep = (ms: number): Promise<unknown> => {};
      `,
    },
    {
      code: `
        /** Calculates 3D Euclidean distance between two positions */
        export function getDistance(a, b) {
          return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: `
        /**
         * Calculates 3D Euclidean distance between two positions
         * @example
         */
        export function getDistance(a, b) {
          return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        }
      `,
    },
    {
      code: `
        /**
         * @param foo The thing
         *   continues here
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: `
        /**
         * @param foo The thing
         *   continues here
         * @example
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param foo */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: `
        /**
         * @param foo
         * @example
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param foo
         * \`\`\`
         * quux(foo);
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @example declaration.',
        },
      ],
      output: null,
    },
  ],
  valid: [
    {
      code: `
        export abstract class Shape {
          /** The area. */
          abstract get area (): number;
          /** Sets the area. */
          abstract set area (value: number);
        }
      `,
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
           *
           */
      `,
    },
    {
      code: `
          /**
           * @example
           * // arbitrary example content
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @example
           * quux(); // does something useful
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @example <caption>Valid usage</caption>
           * quux(); // does something useful
           *
           * @example <caption>Invalid usage</caption>
           * quux('random unwanted arg'); // results in an error
           */
          function quux () {

          }
      `,
    },
    {
      code: `
      /**
       * @constructor
       */
      function quux () {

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
      /**
       * @constructor
       * @example
       */
      function quux () {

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
          checkConstructors: false,
        },
      ],
    },
    {
      code: `
      /**
       * @inheritdoc
       */
      function quux () {

      }
      `,
    },
    {
      code: `
      /**
       * {@inheritDoc Foo.bar}
       */
      function quux () {

      }
      `,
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
           * @example Some example code
           */
          class quux {

          }
      `,
      options: [
        {
          contexts: [
            'ClassDeclaration',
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
      options: [
        {
          contexts: [
            'ClassDeclaration',
          ],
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
         * @example
         */
        get Test() { }
      }
      `,
    },
    {
      code: `
      class TestClass {
        /**
         * @example Test
         */
        get Test() { }
      }
      `,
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
        set Test(value) { }
      }
      `,
    },
    {
      code: `
      class TestClass {
        /**
         * @example
         */
        set Test(value) { }
      }
      `,
      options: [
        {
          checkSetters: false,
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

        /**
         *
         */
        set Test(value) { }
      }
      `,
      options: [
        {
          contexts: [
            'MethodDefinition',
          ],
        },
      ],
    },
    {
      code: `
      const test = {
        /**
         *
         */
        get Test() { },

        /**
         *
         */
        set Test(value) { },
      };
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
      class TestClass {
        /**
         * @example Test
         */
        set Test(value) { }
      }
      `,
      options: [
        {
          checkSetters: true,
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
      options: [
        {
          exemptNoArguments: true,
        },
      ],
    },
  ],
});
