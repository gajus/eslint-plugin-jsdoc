import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
          export class Foo {
            /**
             *
             */
            accessor handle = () => {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @throws declaration.',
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
           * @throws {never}
           */
          function quux () {
            throw new Error('err')
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @throws declaration set to "never" but throw value found.',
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
          export function quux () {
            throw new Error('err')
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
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
          export class Foo {
            /**
             *
             */
            handle = () => {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @throws declaration.',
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
          export default class {
            /**
             *
             */
            handle = function () {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @throws declaration.',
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
          function quux () {
            throw new Error('err')
          }
          module.exports = quux;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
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
          function quux () {
            throw new Error('err')
          }
          export { quux };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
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
          function quux (foo) {
            throw new Error('err')
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
        class Quux {
          /**
           *
           */
          constructor (foo) {
            throw new Error('err')
          }
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            someLabel: {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
          /**
           *
           */
          const quux = function (foo) {
            throw new Error('err')
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          const quux = (foo) => {
            throw new Error('err')
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           * Checks the value.
           */
          export function check (key) {
            throw new Error(key);
          }

          /**
           * Checks the value later.
           */
          const checkLater = (key) => {
            throw new Error(key);
          };

          class Store {
            /**
             * Checks the stored value.
             */
            checkStored (key) {
              throw new Error(key);
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
        {
          line: 9,
          message: 'Missing JSDoc @throws declaration.',
        },
        {
          line: 17,
          message: 'Missing JSDoc @throws declaration.',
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
           *
           */
          function quux (foo) {
            while(true) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            do {
              throw new Error('err')
            } while(true)
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            for(var i = 0; i <= 10; i++) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            for(num in [1,2,3]) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            for(const num of [1,2,3]) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            for(const index in [1,2,3]) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            with(foo) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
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
          function quux (foo) {
            if (true) {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            if (false) {
              // do nothing
            } else {
              throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            try {
              throw new Error('err')
            } catch(e) {
              throw new Error(e.message)
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            try {
              // do nothing
            } finally {
              throw new Error(e.message)
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            try {
              throw new Error('err')
            } finally {
              cleanup()
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            const a = 'b'
            switch(a) {
              case 'b':
                throw new Error('err')
            }
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           * @throws
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Unexpected tag `@throws`',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            throws: false,
          },
        },
      },
    },
    {
      code: `
        /**
         *
         */
        const directThrowAfterArrow = (b) => {
          const a = () => {};
          if (b) {
            throw new Error('oops')
          }
          return a;
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           * @throws {never}
           */
          function quux (foo) {
            throw new Error('err')
          }
      `,
      errors: [
        {
          line: 2,
          message: 'JSDoc @throws declaration set to "never" but throw value found.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            (() => {
              throw new Error('err');
            })();
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            (function () {
              throw new Error('err');
            })();
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         * @exception {Error} Always.
         */
        const b = () => {
          throw new Error();
        };
        /**
         *
         */
        function a () {
          return c(b());
        }

      `,
      errors: [
        {
          line: 8,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          try {
            c();
          } catch {
            b();
          }
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          try {
            b();
          } finally {
            c();
          }
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         * @throws {Error} Always.
         */
        function b (value: string): void;
        function b () {}
        /**
         *
         */
        function a () {
          b();
        }

      `,
      errors: [
        {
          line: 7,
          message: 'Missing JSDoc @throws declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
  ],
  valid: [
    {
      code: `
          export class Foo {
            /**
             *
             */
            #handle = () => {
              throw new Error('err')
            }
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
           *
           */
          function quux () {
            throw new Error('err')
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
           * @throws {Error} err
           */
          export function quux () {
            throw new Error('err')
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
           *
           */
          function quux () {
            throw new Error('err')
          }
      `,
      options: [
        {
          publicOnly: {
            ancestorsOnly: true,
          },
        },
      ],
    },
    {
      code: `
          /**
           * @throws An error.
           */
          function quux () {
            throw new Error('err')
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            try {
              throw new Error('err')
            } catch(e) {}
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux (foo) {
            try {
              throw new Error('err')
            } catch(e) {
            } finally {
              cleanup()
            }
          }
      `,
    },
    {
      code: `
          /**
           * @throws {object}
           */
          function quux (foo) {
            throw new Error('err')
          }
      `,
    },
    {
      code: `
          /**
           * @inheritdoc
           */
          function quux (foo) {
            throw new Error('err')
          }
      `,
    },
    {
      code: `
          /**
           * @abstract
           */
          function quux (foo) {
            throw new Error('err')
          }
      `,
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
           * @type {MyCallback}
           */
          function quux () {
            throw new Error('err')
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
         *
         */
        const itself = (n) => n;
        `,
    },
    {
      code: `
      /**
       * Not tracking on nested function
       */
      const nested = () => () => {throw new Error('oops');};
      `,
    },
    {
      code: `
      /**
       */
      async function foo() {
        throw Error("bar");
      }
      `,
      languageOptions: {
        ecmaVersion: 8,
      },
    },
    {
      code: `
        /**
         * @throws {never}
         */
        function quux (foo) {
        }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            (async () => {
              throw new Error('err');
            })();
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            (function * () {
              throw new Error('err');
            })();
          }
      `,
    },
    {
      code: `
          /**
           *
           */
          function quux () {
            (() => {
              return 1;
            })();
          }
      `,
    },
    {
      code: `
        /**
         * Fails.
         * @exception {Error} Always.
         */
        function fail () {
          throw new Error('no');
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        function a () {
          try {
            b();
          } catch {}
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        /**
         * @throws {never}
         */
        function b () {
          
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        /**
         *
         */
        function b () {}
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        function b () {}
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          return () => {
            b();
          };
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          e();
          c.d();
          new b();
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        async function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function a () {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a (b) {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function a () {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        let b = () => {};
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
    {
      code: `
        /**
         * @throws {Error} When b does.
         */
        function a () {
          b();
        }
        /**
         * @throws {Error} Always.
         */
        function b () {
          throw new Error();
        }
      `,
      options: [
        {
          checkLocalCalls: true,
        },
      ],
    },
  ],
});
