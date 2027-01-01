import * as babelEslintParser from '@babel/eslint-parser';
import globals from 'globals';
import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /** @typedef {{id: number}} User */

        /**
         * @param {number} n The n
         */
        export function quux (n) {}
      `,
      errors: [
        {
          line: 2,
          message: 'This typedef was not used within the file',
        },
      ],
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
        /** @typedef {string} Used */
        /** @typedef {string} Unused */

        /** @type {Used} */
        export const quux = '';
      `,
      errors: [
        {
          line: 3,
          message: 'This typedef was not used within the file',
        },
      ],
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
       /**
        * @param {HerType} baz - Foo.
        */
       function quux(foo, bar, baz) {

       }
      `,
      errors: [
        {
          line: 1,
          message: 'Invalid `settings.jsdoc.preferredTypes`. Values must be falsy, a string, or an object.',
        },
        {
          line: 3,
          message: 'The type \'HerType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            HerType: 1_000,
          },
        },
      },
    },
    {
      code: `
       /**
        * Has no type to check.
        */
       function quux() {

       }
      `,
      errors: [
        {
          line: 1,
          message: 'Invalid `settings.jsdoc.preferredTypes`. Values must be falsy, a string, or an object.',
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            HerType: 1_000,
          },
        },
      },
    },
    {
      code: `
       /**
        * @param {HerType} baz - Foo.
        */
       function quux(foo, bar, baz) {

       }
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'HerType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            HerType: false,
          },
        },
      },
    },
    {
      code: `
          /**
           * @param {strnig} foo - Bar.
           */
          function quux(foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'strnig\' is undefined.',
        },
      ],
    },
    {
      code: `
        /**
         * @param {MyType} foo - Bar.
         * @param {HisType} bar - Foo.
         */
        function quux(foo, bar) {

        }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'HisType\' is undefined.',
        },
      ],
      options: [
        {
          definedTypes: [
            'MyType',
          ],
        },
      ],
    },
    {
      code: `
       /**
        * @param {MyType} foo - Bar.
        * @param {HisType} bar - Foo.
        * @param {HerType} baz - Foo.
        */
       function quux(foo, bar, baz) {

       }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'HisType\' is undefined.',
        },
      ],
      options: [
        {
          definedTypes: [
            'MyType',
          ],
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            hertype: {
              replacement: 'HerType',
            },
          },
        },
      },
    },
    {
      code: `
        /**
         * @param {MyType} foo - Bar.
         * @param {HisType} bar - Foo.
         * @param {HerType} baz - Foo.
         */
       function quux(foo, bar, baz) {

       }
      `,
      errors: [
        {
          line: 5,
          message: 'The type \'HerType\' is undefined.',
        },
      ],
      options: [
        {
          definedTypes: [
            'MyType',
          ],
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            hertype: {
              replacement: false,
            },
            histype: 'HisType',
          },
        },
      },
    },
    {
      code: `
      /**
       * @template TEMPLATE_TYPE
       * @param {WRONG_TEMPLATE_TYPE} bar
       */
      function foo (bar) {
      };
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'WRONG_TEMPLATE_TYPE\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
      class Foo {
        /**
         * @return {TEMPLATE_TYPE}
         */
        bar () {
        }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'TEMPLATE_TYPE\' is undefined.',
        },
      ],
    },
    {
      code: `
      class Foo {
        /**
         * @return {TEMPLATE_TYPE}
         */
        invalidTemplateReference () {
        }
      }

      /**
       * @template TEMPLATE_TYPE
       */
      class Bar {
        /**
         * @return {TEMPLATE_TYPE}
         */
        validTemplateReference () {
        }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'TEMPLATE_TYPE\' is undefined.',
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
       * @template T
       * @param {T extends Array<infer U> ? U : never} value
       */
      function first (value) {
      }

      /**
       * @param {T} value
       * @returns {U}
       */
      function second (value) {
      }
      `,
      errors: [
        {
          line: 10,
          message: 'The type \'T\' is undefined.',
        },
        {
          line: 11,
          message: 'The type \'U\' is undefined.',
        },
      ],
    },
    {
      code: `
        /**
         * @template [T=Missing]
         * @param {T} value
         */
        function quux (value) {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'Missing\' is undefined.',
        },
      ],
    },
    {
      code: `
          /**
           * @type {strnig}
           */
          var quux = {

          };
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'strnig\' is undefined.',
        },
      ],
    },
    {
      code: `
      /**
       * @template TEMPLATE_TYPE_A, TEMPLATE_TYPE_B
       */
      class Foo {
        /**
         * @param {TEMPLATE_TYPE_A} baz
         * @return {TEMPLATE_TYPE_B}
         */
        bar (baz) {
        }
      }
      `,
      errors: [
        {
          line: 7,
          message: 'The type \'TEMPLATE_TYPE_A\' is undefined.',
        },
        {
          line: 8,
          message: 'The type \'TEMPLATE_TYPE_B\' is undefined.',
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
       * @param {...VAR_TYPE} varargs
       */
      function quux (varargs) {
      }
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'VAR_TYPE\' is undefined.',
        },
      ],
    },
    {
      code: `
      /**
       * @this {Navigator}
       */
      function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'Navigator\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
      /**
       * @export {SomeType}
       */
      function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
      /**
       * @aCustomTag {SomeType}
       */
      function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          structuredTags: {
            aCustomTag: {
              type: true,
            },
          },
        },
      },
    },
    {
      code: `
      /**
       * @aCustomTag {SomeType}
       */
      function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          structuredTags: {
            aCustomTag: {
              type: [
                'aType', 'anotherType',
              ],
            },
          },
        },
      },
    },
    {
      code: `
      /**
       * @namepathReferencing SomeType
       */
      /**
       * @type {SomeType}
       */
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'SomeType\' is undefined.',
        },
        {
          line: 6,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          structuredTags: {
            namepathReferencing: {
              name: 'namepath-referencing',
            },
          },
        },
      },
    },
    {
      // An unknown tag without any namepath contents declared via settings,
      // defaults to not having an impact on the type.
      code: `
      /**
       * @namepathMentioning SomeType
       */
      /**
       * @type {SomeType}
       */
      `,
      errors: [
        {
          line: 6,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
      /**
       * @template abc TEMPLATE_TYPE
       * @param {TEMPLATE_TYPE} bar
       */
      function foo (bar) {
      };
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'TEMPLATE_TYPE\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
      /**
       * @suppress {visibility}
       */
      function foo () {
      }
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'visibility\' is undefined.',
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
        * @typedef Todo
        * @property description
        * @property otherStuff
        */
        /**
         * @type {Omit<Todo, "description">}
         */
        const a = new Todo();
      `,
      errors: [
        {
          line: 8,
          message: 'The type \'Omit\' is undefined.',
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
       * Message with {@link NotKnown}
       */
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'NotKnown\' is undefined.',
        },
      ],
    },
    {
      code: `
      /**
       * Message with
       * a link that is {@link NotKnown}
       */
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'NotKnown\' is undefined.',
        },
      ],
    },
    {
      code: `
      /**
       * @abc
       * @someTag Message with
       *   a link that is {@link NotKnown}
       */
      `,
      errors: [
        {
          line: 5,
          message: 'The type \'NotKnown\' is undefined.',
        },
      ],
    },
    {
      code: `
      /**
       * This is a {@namepathOrURLReferencer SomeType}.
       */
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      settings: {
        jsdoc: {
          structuredTags: {
            namepathOrURLReferencer: {
              name: 'namepath-or-url-referencing',
            },
          },
        },
      },
    },
    {
      code: `
        /**
         * @import BadImportIgnoredByThisRule
         */
        /**
         * @import LinterDef, { Sth as Something, Another as Another2 } from "eslint"
         */
        /**
         * @import { Linter } from "eslint"
         */
        /**
         * @import LinterDefault from "eslint"
         */
        /**
         * @import {Linter as Lintee} from "eslint"
         */
        /**
         * @import * as Linters from "eslint"
         */

        /**
         * @type {BadImportIgnoredByThisRule}
         */
        /**
         * @type {Sth}
         */
        /**
         * @type {Another}
         */
      `,
      errors: [
        {
          line: 22,
          message: 'The type \'BadImportIgnoredByThisRule\' is undefined.',
        },
        {
          line: 25,
          message: 'The type \'Sth\' is undefined.',
        },
        {
          line: 28,
          message: 'The type \'Another\' is undefined.',
        },
      ],
    },
    {
      code: `
        class Filler {
          /**
           * {@link Filler.methodTwo} non-existent
           * {@link Filler.nonStaticMethodTwo} non-existent too
           * {@link Filler.methodThree} existent
           * @returns {string} A string indicating the method's purpose.
           */
          methodOne() {
            return 'Method Four';
          }

          methodThree() {}
        }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'Filler.methodTwo\' is undefined.',
        },
        {
          line: 5,
          message: 'The type \'Filler.nonStaticMethodTwo\' is undefined.',
        },
      ],
    },
    {
      code: `
          /*** @typedef {object} SomeType */
          /**
           * @param {SomeType} foo - Bar.
           */
          function quux(foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'SomeType\' is undefined.',
        },
      ],
      ignoreReadme: true,
    },
    {
      code: `
        /** @typedef {string} SomeType */
        /** @typedef {number} AnotherType */

        /** @type {AnotherType} */
      `,
      errors: [
        {
          line: 2,
          message: 'This typedef was not used within the file',
        },
      ],
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
        /** @typedef {'cwd'} */
        let MyOwnType1

        /**
         * @param {\`\${MyOwnType1}-\${string}\`} tagName
         * @param {CustomElementConstructor} component
         */
        let defineCustomElement = (tagName, component) => {
          customElements.define(tagName, component)
        }

        /** @typedef {string} */
        let MyOwnType2

        /**
         * @param {<T extends unknown>(element: MyOwnType2) => T} callback
         * @returns {void}
         */
        let getValue = (callback) => {
          callback(\`hello\`)
        }
      `,
      errors: [
        {
          line: 7,
          message: 'The type \'CustomElementConstructor\' is undefined.',
        },
      ],
    },
    {
      code: `
        class MyClass {
          static Existent = () =>{}
        }
        /** @type {MyClass.nonExistent} */
        const a = 1;
      `,
      errors: [
        {
          line: 5,
          message: 'The type \'MyClass.nonExistent\' is undefined.',
        },
      ],
    },
    {
      code: `
        class MyClass {
          constructor () {
            this.existent = 1;
            this[computed] = 1;
          }
        }
        /** @type {MyClass["existent"] | MyClass["computed"]} */
        const a = 1;
      `,
      errors: [
        {
          line: 8,
          message: 'The type \'MyClass.computed\' is undefined.',
        },
      ],
    },
    {
      code: `
        declare namespace MyNamespace {
          type MyType = string;
          interface FooBar {
            foobiz: string;
          }
        }
        /** @type {MyNamespace.MyType} */
        const a = 's';
        /** @type {MyNamespace.OtherType} */
        const b = 's';
      `,
      errors: [
        {
          line: 10,
          message: 'The type \'MyNamespace.OtherType\' is undefined.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'MyNamespace',
          ],
        },
      ],
    },
    {
      code: `
        export namespace Api {
          export enum Status { Ok, Fail }
          export const { destructured } = { destructured: 1 };
          export import Alias = Elsewhere.Thing;
        }
        /**
         * @param {Api.Status} s The status.
         * @param {Api.Missing} m Not declared in the namespace.
         */
        export function f(s: Api.Status, m: unknown): void {}
      `,
      errors: [
        {
          line: 9,
          message: 'The type \'Api.Missing\' is undefined.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** xyz {@link property} */
        export default function () {}
      `,
      errors: [
        {
          line: 2,
          message: 'The type \'property\' is undefined.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        /** @type {ReadonlyArray<string>} */
        export const d = [];
      `,
      errors: [
        {
          line: 2,
          message: 'The type \'ReadonlyArray\' is undefined.',
        },
      ],
      languageOptions: {
        sourceType: 'module',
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
         * @param {{a: <T>(x: T) => T, b: T}} obj
         * @param {{m<U>(): U, n(): U}} obj2
         */
        function quux (obj, obj2) {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'T\' is undefined.',
        },
        {
          line: 4,
          message: 'The type \'U\' is undefined.',
        },
      ],
    },
    {
      code: `
        /**
         * @param {(x: unknown) => y is string} a
         * @param {(x: unknown) => asserts y} b
         * @param {(x: unknown) => x is Missing} c
         */
        function quux (a, b, c) {}
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'y\' is undefined.',
        },
        {
          line: 4,
          message: 'The type \'y\' is undefined.',
        },
        {
          line: 5,
          message: 'The type \'Missing\' is undefined.',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @typedef {{[K in keyof T]: Missing}} Broken
         */
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'Missing\' is undefined.',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @typedef {{[K in keyof T]: T[K], other: K}} Leaky
         */
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'K\' is undefined.',
        },
      ],
    },
    {
      code: `
        /**
         * @param {item} list
         */
        export function quux (list) {
          list.forEach((item) => item);
        }
      `,
      errors: [
        {
          line: 3,
          message: 'The type \'item\' is undefined.',
        },
      ],
    },
    {
      code: `
        class Foo {
          /**
           * @returns {result}
           */
          quux (bar) {
            if (bar) {
              const result = 1;
              return result;
            }
          }
        }
      `,
      errors: [
        {
          line: 4,
          message: 'The type \'result\' is undefined.',
        },
      ],
    },
    {
      code: `
        /** @typedef {(path, options: Missing1) => Missing2} Predicate */
      `,
      errors: [
        {
          line: 2,
          message: 'The type \'Missing1\' is undefined.',
        },
        {
          line: 2,
          message: 'The type \'Missing2\' is undefined.',
        },
      ],
    },
    {
      code: `
        /** @typedef {{(path, options: Missing1): string, new (path, options): Missing2}} Print */
      `,
      errors: [
        {
          line: 2,
          message: 'The type \'Missing1\' is undefined.',
        },
        {
          line: 2,
          message: 'The type \'Missing2\' is undefined.',
        },
      ],
    },
    {
      code: `
        /** @param {function(Missing): void} callback */
        function quux (callback) {}
      `,
      errors: [
        {
          line: 2,
          message: 'The type \'Missing\' is undefined.',
        },
      ],
    },
    {
      code: `
        function quux () {
          class Local {}
        }

        function corge () {
          return /** @type {Local} */ (/** @type {unknown} */ (getItem()));
        }
      `,
      errors: [
        {
          line: 7,
          message: 'The type \'Local\' is undefined.',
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
        /***/
        /**
         * @param {string} a The a.
         */
        function quux (a) {}
      `,
    },
    {
      code: `
          /**
           * @param {string} foo - Bar.
           */
          function quux(foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @param {Promise} foo - Bar.
           */
          function quux(foo) {

          }
      `,
      languageOptions: {
        globals: {
          Promise: 'readonly',
        },
      },
    },
    {
      code: `
          class MyClass {}

          /**
           * @param {MyClass} foo - Bar.
           */
          function quux(foo) {
            console.log(foo);
          }

          quux(0);
      `,
      rules: {
        'no-unused-vars': 'error',
      },
    },
    {
      code: `
        const MyType = require('my-library').MyType;

        /**
         * @param {MyType} foo - Bar.
         */
          function quux(foo) {

        }
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
        const MyType = require('my-library').MyType;

        /**
         * @param {MyType} foo - Bar.
         */
          function quux(foo) {

        }
      `,
      languageOptions: {
        globals: globals.node,
      },
    },
    {
      code: `
        import {MyType} from 'my-library';

        /**
         * @param {MyType} foo - Bar.
         * @param {object<string, number>} foo
         * @param {Array<string>} baz
         */
        function quux(foo, bar, baz) {

        }
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
        /*globals MyType*/

        /**
         * @param {MyType} foo - Bar.
         * @param {HisType} bar - Foo.
         */
          function quux(foo, bar) {

        }
      `,
      languageOptions: {
        globals: {
          HisType: true,
        },
      },
    },
    {
      code: `
        /**
         * @typedef {object} hello
         * @property {string} a - a.
         */

        /**
         * @param {hello} foo
         */
        function quux(foo) {

        }
      `,
    },
    {
      code: `
        /**
         * @param {Array<syntaxError} foo
         */
        function quux(foo) {

        }
      `,
    },
    {
      code: `
      /**
       * Callback test.
       *
       * @callback addStuffCallback
       * @param {String} sum - An test integer.
       */
      /**
       * Test Eslint.
       *
       * @param {addStuffCallback} callback - A callback to run.
       */
      function testFunction(callback) {
        callback();
      }
      `,
    },
    {
      code: `
      /**
       *
       *
       */
      function foo () {

      }
      `,
    },
    {
      code: `
        /**
         * @param {MyType} foo - Bar.
         * @param {HisType} bar - Foo.
         */
        function quux(foo, bar) {

        }
      `,
      options: [
        {
          definedTypes: [
            'MyType', 'HisType',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {MyType} foo - Bar.
         * @param {HisType} bar - Foo.
         * @param {HerType} baz - Foo.
         */
        function quux(foo, bar, baz) {

        }
      `,
      options: [
        {
          definedTypes: [
            'MyType',
          ],
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            hertype: {
              replacement: 'HerType',
            },
            histype: 'HisType',
          },
        },
      },
    },
    {
      code: `
        /**
         * @param {MyType} foo - Bar.
         * @param {HisType} bar - Foo.
         * @param {HerType} baz - Foo.
         */
        function quux(foo, bar, baz) {

        }
      `,
      options: [
        {
          definedTypes: [
            'MyType',
          ],
        },
      ],
      settings: {
        jsdoc: {
          preferredTypes: {
            hertype: {
              replacement: 'HerType<>',
            },
            histype: 'HisType.<>',
          },
        },
      },
    },
    {
      code: `
      /**
       * @template TEMPLATE_TYPE
       * @param {TEMPLATE_TYPE} bar
       * @return {TEMPLATE_TYPE}
       */
      function foo (bar) {
      };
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
       * @template TEMPLATE_TYPE
       */
      class Foo {
        /**
         * @return {TEMPLATE_TYPE}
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
       * @template TEMPLATE_TYPE
       */
      class Foo {
        /**
         * @return {TEMPLATE_TYPE}
         */
        bar () {}

        /**
         * @return {TEMPLATE_TYPE}
         */
        baz () {}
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
       * @template TEMPLATE_TYPE_A, TEMPLATE_TYPE_B
       */
      class Foo {
        /**
         * @param {TEMPLATE_TYPE_A} baz
         * @return {TEMPLATE_TYPE_B}
         */
        bar (baz) {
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
       * @template TEMPLATE_TYPE_A, TEMPLATE_TYPE_B - Some description
       */
      class Foo {
        /**
         * @param {TEMPLATE_TYPE_A} baz
         * @return {TEMPLATE_TYPE_B}
         */
        bar (baz) {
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
      /****/

      /* */

      /*** */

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
       * @typedef {object} BaseObject
       */
      /**
       * Run callback when hooked method is called.
       *
       * @template {BaseObject} T
       * @param {T} obj - object whose method should be hooked.
       * @param {string} method - method which should be hooked.
       * @param {(sender: T) => void} callback - callback which should
       * be called when the hooked method was invoked.
       */
      function registerEvent(obj, method, callback) {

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
      * @param {...} varargs
      */
     function quux (varargs) {
     }
     `,
    },
    {
      code: `
     /**
      * @param {...number} varargs
      */
     function quux (varargs) {
     }
     `,
    },
    {
      code: `
      class Navigator {}
      /**
       * @this {Navigator}
       */
      function quux () {}
      `,
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
      class SomeType {}
      /**
       * @export {SomeType}
       */
      function quux () {}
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
       * @template T
       * @param {T} arg
       */
      function example(arg) {

        /** @param {T} */
        function inner(x) {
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
    const init = () => {
      /**
       * Makes request
       * @returns {Promise}
       */
      function request() {
        return Promise.resolve('success');
      }
    };
`,
      languageOptions: {
        globals: {
          Promise: 'readonly',
        },
      },
    },
    {
      code: `
      /** Gets a Promise resolved with a given value.
       *
       * @template ValueType
       * @param {ValueType} value Value to resolve.
       * @returns {Promise<ValueType>} Promise resolved with value.
       */
      exports.resolve1 = function resolve1(value) {
        return Promise.resolve(value);
      };
      `,
      languageOptions: {
        globals: {
          Promise: 'readonly',
        },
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
       * A function returning the same type as its argument.
       *
       * @template ValueType
       * @typedef {ValueType} ValueFunc
       */
      `,
      languageOptions: {
        globals: {
          Promise: 'readonly',
        },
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
       * @aCustomTag {SomeType}
       */
      function quux () {}
      `,
      settings: {
        jsdoc: {
          structuredTags: {
            aCustomTag: {
              type: false,
            },
          },
        },
      },
    },
    {
      code: `
      /**
       * @aCustomTag {SomeType}
       */
      function quux () {}
      `,
      settings: {
        jsdoc: {
          structuredTags: {
            aCustomTag: {
              type: [
                'aType', 'SomeType',
              ],
            },
          },
        },
      },
    },
    {
      code: `
      /**
       * @namepathDefiner SomeType
       */
      /**
       * @type {SomeType}
       */
      `,
      settings: {
        jsdoc: {
          structuredTags: {
            namepathDefiner: {
              name: 'namepath-defining',
            },
          },
        },
      },
    },
    {
      code: `
      class Test {
        /**
         * Method.
         *
         * @returns {this} Return description.
         */
        method (): this {
          return this;
        }
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           * Bad types ignored here and handled instead by \`valid-types\`.
           * @param {string(} foo - Bar.
           */
          function quux(foo) {

          }
      `,
    },
    {
      code: `
          /**
           * Bad types ignored here and handled instead by \`valid-types\`.
           * @param {string(} foo - Bar.
           */
          function quux(foo) {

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
      // https://github.com/gajus/eslint-plugin-jsdoc/issues/747
      code: `
        /**
         * Read all content from a Readable stream.
         *
         * @param {!module:stream.Readable} readable Readable stream.
         * @returns {!Promise<!Array<*>>} Content from readable.
         */
        module.exports =
        function readStream(readable) {
          return new Promise((resolve, reject) => {
            const data = [];
            readable
              .on('data', (d) => data.push(d))
              .once('error', reject)
              .once('end', () => resolve(data));
          });
        };
      `,
      ignoreReadme: true,
      languageOptions: {
        globals: {
          Promise: 'readonly',
        },
      },
    },
    {
      // https://github.com/gajus/eslint-plugin-jsdoc/issues/749
      code: `
      /**
       * @param {{message: string|undefined}} options Options.
       */
      function MyError(options) {
      }
      `,
      ignoreReadme: true,
    },
    {
      code: `
      /**
       * @template T
       * @param {T} arg
       * @returns {[T]}
       */
      function genericFunctionExample(arg) {
        const result = /** @type {[T]} */ (new Array());
        result[0] = arg;
        return result;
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
      /** @typedef QDigestNode */
      class A {
        /**
         * @template {object} T
         * @param {(node: QDigestNode) => T} callback
         * @returns {T[]}
         */
        map(callback) {
          /** @type {T[]} */
          let vals;
          return vals;
        }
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
       * @template T
       * @param {T} arg
       */
      function example(arg) {

        /** @param {T} */
        function inner(x) {
        }
      }
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      // https://github.com/gajus/eslint-plugin-jsdoc/issues/748
      code: `
      /**
       * @param {{message: string?}} options Options.
       */
      function MyError(options) {
      }
      `,
      ignoreReadme: true,
    },
    {
      code: `
      /**
       * @suppress {visibility}
       */
      function foo () {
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
        /** @typedef {{id: number}} User */

        /**
         * @param {User} user The user
         * @returns {number} The id
         */
        export function quux (user) {
          return user.id;
        }
      `,
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
        /** @typedef {{id: number}} User */

        /**
         * @param {User} user The user
         */
        export function quux (user) {}

        /**
         * @param {number} n The n
         */
        export function quux2 (n) {}
      `,
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
        /**
         * @typedef {object} Point
         * @property {number} x The x
         */

        /** @type {Point} */
        export const quux = {x: 0};
      `,
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
      /**
       * @template T
       */
      export class Foo {
        // cast to T
        getType() {
          const x = "hello";
          const y = /** @type {T} */ (x);
          return y;
        }
      }
      `,
      languageOptions: {
        parser: babelEslintParser,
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
         * @type {const}
         */
        const a = 'string';
      `,
    },
    {
      code: `
        /**
        * @typedef Todo
        * @property description
        * @property otherStuff
        */
        /**
         * @type {Omit<Todo, "description">}
         */
        const a = new Todo();
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
      class SomeDefault {}

      /**
       * @template A, [B=SomeDefault]
       */
      class Foo {
        /**
         * @param {A} baz
         * @return {B}
         */
        bar (baz) {
        }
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
          // THIS SHOULD CAUSE ERRORS, BUT DUE TO ESLINT TESTER
          //  LIMITATIONS, WE CAN'T TEST THE \`no-unused-vars\` RULE;
          //  WE PUT IT HERE FOR COVERAGE

          import {MyInterface} from 'xyz';
          /**
           * @type {MyInterface}
           */
          function quux(foo) {
            console.log(foo);
          }

          quux(0);
      `,
      ignoreReadme: true,
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          markVariablesAsUsed: false,
        },
      ],
    },
    {
      code: `
      import {MyType} from 'my-library';

      /**
       * @param {MyType} foo - Bar.
       * @param {AnUndefinedType} bar
       */
      function quux(foo, bar) {

      }
      `,
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          disableReporting: true,
        },
      ],
    },
    {
      code: `
          class MyClass {}
          class AnotherClass {}

          /**
           * A description mentioning {@link MyClass} and {@link AnotherClass | another class} and a URL via [this link]{@link https://www.example.com}.
           */
          function quux(foo) {
            console.log(foo);
          }

          quux(0);
      `,
      rules: {
        'no-unused-vars': 'error',
      },
    },
    {
      code: `
          class MyClass {}
          class AnotherClass {}

          /**
           * @see A tag mentioning {@link MyClass} and {@link AnotherClass | another class} and a URL via [this link]{@link https://www.example.com}.
           */
          function quux(foo) {
            console.log(foo);
          }

          quux(0);
      `,
      rules: {
        'no-unused-vars': 'error',
      },
    },
    {
      code: `
          function quux() {
            const foo = 1;
            /** {@link foo} */
            const bar = foo;
            console.log(bar);
          }

          quux();
      `,
    },
    {
      code: `
        /**
         * @import BadImportIgnoredByThisRule
         */
        /**
         * @import LinterDef, { Sth as Something, Another as Another2 } from "eslint"
         */
        /**
         * @import LinterDef2, * as LinterDef3 from "eslint"
         */
        /**
         * @import { Linter } from "eslint"
         */
        /**
         * @import LinterDefault from "eslint"
         */
        /**
         * @import {Linter as Lintee} from "eslint"
         */
        /**
         * @import * as Linters from "eslint"
         */

        /**
         * @type {LinterDef}
         */
        /**
         * @type {LinterDef2}
         */
        /**
         * @type {LinterDef3}
         */
        /**
         * @type {Something}
         */
        /**
         * @type {Another2}
         */
        /**
         * @type {Linter}
         */
        /**
         * @type {LinterDefault}
         */
        /**
         * @type {Lintee}
         */
        /**
         * @type {Linters}
         */
      `,
    },
    {
      code: `
        class Filler {
          static methodOne () {
            return 'Method One';
          }

          nonStaticMethodTwo (param) {
            return \`Method Two received: $\{param}\`;
          }

          /**
           * {@link methodOne} shouldn't report eslint error
           * {@link nonStaticMethodTwo} also shouldn't report eslint error
           * @returns {number} A number representing the answer to everything.
           */
          static methodThree () {
            return 42;
          }

          /**
           * {@link Filler.methodOne} doesn't report eslint error
           * {@link Filler.nonStaticMethodTwo} also doesn't report eslint error
           * @returns {string} A string indicating the method's purpose.
           */
          methodFour() {
            return 'Method Four';
          }
        }
      `,
    },
    {
      code: `
        class Foo {
          foo = "foo";
          /**
           * Something related to {@link foo}
           * @returns {string} Something awesome
           */
          bar() {
            return "bar";
          }
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        class MyClass {
          property = true;

          /** xyz {@link property} */
          otherProperty = false;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        class MyClass {
          property: boolean;

          /** xyz {@link property} and {@link MyClass.property} */
          otherProperty: boolean;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
        /** xyz {@link property} */
        class MyClass {
          property = true;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        /** xyz {@link property} and {@link MyClass.property} */
        class MyClass {
          public property: boolean;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
        const MyClass = /** xyz {@link property} */ class {
          property = true;
        };
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        /* globals SomeGlobal, AnotherGlobal */
        import * as Ably from "ably"
        import Testing, { another as Another, stillMore as StillMore } from "testing"

        export class Code {
            /** @type {Ably.Realtime} */
            static #client

            /** @type {Testing.SomeMethod} */
            static #test

            /** @type {Another.AnotherMethod} */
            static #test2

            /** @type {StillMore.AnotherMethod} */
            static #test3

            /** @type {AnotherGlobal.AnotherMethod} */
            static #test4

            /** @type {AGlobal.AnotherMethod} */
            static #test5
        }
      `,
      languageOptions: {
        globals: {
          AGlobal: 'readonly',
        },
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        import jsdoc from "eslint-plugin-jsdoc";

        /**
         * @import { Linter } from "eslint"
         */

        /**
         * @type {Linter.Config}
         */
        export default [
          {
            plugins: { jsdoc },
            rules: {
              "jsdoc/no-undefined-types": "error"
            }
          }
        ];
      `,
    },
    {
      code: `
        /**
         * @template T
         * @typedef {T | undefined} Cell<T>
         */

        /**
         * @template T
         * @callback Mapper<T>
         * @param {T} value
         */

        /**
         * @param {Cell<string>} cell
         * @param {Mapper<string>} mapper
         */
        function quux (cell, mapper) {}
      `,
    },
    {
      code: `
        /**
         * @template A
         * @template B
         * @typedef {A & B} Mix<A, B>
         */

        /** @type {Mix<Date, string>} */
        const a = getMix();
      `,
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
        /**
         * @typedef {object} Abc
         * @property {string} def Some string
         */

        /**
         * @type {Abc['def']}
         */
        export const a = 'someString';

      `,
    },
    {
      code: `
        export interface SomeInterface {
          someProp: unknown;
        }

        /**
         * {@link SomeInterface.someProp}
         * @returns something
         */
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class SomeClass {
          someMethod () {}
        }

        /**
         * {@link SomeClass.someMethod}
         * @returns something
         */
      `,
    },
    {
      code: `
        /**
         * The internationalized collator object that will be used.
         * Intl.Collator(null, {numeric: true, sensitivity: 'base'}) is used by default;.
         *
         * @member {Intl.Collator}
         */
      `,
    },
    {
      code: `
        const otherFile = require('./other-file');

        /**
         * A function
         * @param {otherFile.MyType} a
         */
        function f(a) {}
      `,
    },
    {
      code: `
      /**@typedef {import('restify').Request} Request */
      /**@typedef {import('./types').helperError} helperError */

      /**
       * @param {Request} b
       * @param {helperError} c
       */
      function a (b, c) {}
      `,
    },
    {
      code: `
        /** @typedef {string} SomeType */

        /** @type {SomeType} */
      `,
      options: [
        {
          checkUsedTypedefs: true,
        },
      ],
    },
    {
      code: `
      /** @typedef {string} MyOwnType */

      /**
       * @template T
       * @param {<T extends unknown>(element: MyOwnType) => T} cb
       * @returns {void}
       */
      const getValue = () => {};
      `,
    },
    {
      code: `
        /** @typedef {string} MyOwnType */
        /** @typedef {new () => void} CustomElementConstructor */

        /**
         * @param {\`\${MyOwnType}-\${string}\`} tagName
         * @param {CustomElementConstructor} component
         */
        const defineCustomElement = (tagName, component) => {
        };
      `,
    },
    {
      code: `
        class Storage {
          /** @type {globalThis.localStorage} */
          #storage
        }
      `,
      languageOptions: {
        globals: {
          localStorage: 'readonly',
        },
      },
    },
    {
      code: `
        /**
         * La liste des sévérités.
         *
         * @type {Object<string, number>}
         */
        const Severities = {
            FATAL: 1,
            ERROR: 2,
            WARN: 3,
            INFO: 4,
        };

        /**
         * @typedef {Severities[keyof Severities]} Severity Le type des sévérités.
         */

        export default Severities;
      `,
    },
    {
      code: `
        /**
         * @template {unknown} T
         * @param {unknown} value
         * @param {...T} validValues
         * @returns {value is T}
         */
        const checkIsOnOf = (value, ...validValues) => {
          return validValues.includes(value);
        };
      `,
    },
    {
      code: `
        declare namespace MyNamespace {
          type MyType = string;
          interface FooBar {
            foobiz: string;
          }
        }
        /** @type {MyNamespace.MyType} */
        const a = 's';
        /** @type {MyNamespace.FooBar} */
        const c = { foobiz: 's' };
        /**
         * Function quux.
         * @param {MyNamespace.FooBar['foobiz']} biz - Parameter 'foobiz' from FooBar.
         */
        function quux(biz) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'MyNamespace',
          ],
        },
      ],
    },
    {
      code: `
        declare namespace MyNamespace {
          interface I {
            [key: string]: string;
            (): void;
            new (): void;
          }
        }
        /** @type {MyNamespace.I} */
        const x = null;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'MyNamespace',
          ],
        },
      ],
    },
    {
      code: `
        declare namespace Nested {
          namespace Namespace {
            export interface C {}
          }
        }
        /** @type {Nested.Namespace.C} */
        const x = null;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'Nested',
          ],
        },
      ],
    },
    {
      code: `
        declare namespace NamespaceWithInterface {
          export interface HasIndexSig {
            [key: string]: string;
            normalProp: number;
          }
        }
        /** @type {NamespaceWithInterface.HasIndexSig} */
        const x = { normalProp: 1 };
        /** @type {NamespaceWithInterface.HasIndexSig['normalProp']} */
        const y = 1;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'NamespaceWithInterface',
          ],
        },
      ],
    },
    {
      code: `
        declare namespace NsWithLiteralKey {
          export interface HasLiteralKey {
            "string-key": string;
            normalProp: number;
          }
        }
        /** @type {NsWithLiteralKey.HasLiteralKey} */
        const x = { "string-key": "value", normalProp: 1 };
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'NsWithLiteralKey',
          ],
        },
      ],
    },
    {
      code: `
        class MyClass {
        }
        MyClass.Existent = () => {};
        /** @type {MyClass.Existent} */
        const a = MyClass.Existent;
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        class MyClass {
          static Existent = () => {};
        }
        /** @type {MyClass.Existent} */
        const a = MyClass.Existent;
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        declare namespace NamespaceWithEnum {
          export enum Color {
            Red,
            Green,
            Blue
          }
          export interface I {}
        }
        /** @type {NamespaceWithEnum.I} */
        const x = {};
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          definedTypes: [
            'NamespaceWithEnum',
          ],
        },
      ],
    },
    {
      code: `
        export namespace Api {
          export enum Status { Ok, Fail }
        }
        /**
         * @param {Api.Status} s The status.
         */
        export function f(s: Api.Status): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        export namespace Api {
          export enum Status { Ok, Fail, 'Not-Ident' = 2 }
        }
        /** See {@link Api.Status.Ok}. */
        export function f(): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        declare namespace Shapes {
          enum Kind { Circle, Square }
        }
        /**
         * @param {Shapes.Kind} k The kind.
         */
        export function f(k: Shapes.Kind): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        export namespace Outer {
          export namespace Inner {
            export enum Mode { A, B }
          }
        }
        /**
         * @param {Outer.Inner.Mode} m The mode.
         */
        export function f(m: Outer.Inner.Mode): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        export namespace Cfg {
          export const version = '1', build = 2;
        }
        /** See {@link Cfg.version} and {@link Cfg.build}. */
        export function f(): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        export namespace Api {
          export function fn(): void {}
          export declare function declared(): void;
        }
        /** See {@link Api.fn} and {@link Api.declared}. */
        export function f(): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        export namespace Api {
          export import Alias = Elsewhere.Thing;
          console.log('init');
        }
        /**
         * @param {Api.Alias} a The alias.
         */
        export function f(a: Api.Alias): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        declare module "my-module" {
          export interface ModuleType {}
        }
        /** @type {import("my-module").ModuleType} */
        const x = {};
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Test {}
        /**
         * @template {Test} T
         * @typedef {T extends Test<infer I> ? I : never} TestType
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        class Test {
          /** @typedef {T} Type */
          /** @type {Type} */
          t;
        }

        console.log(Test);
      `,
    },
    {
      code: `
        declare global {
          const foo: number;
        }

        /**
         * {@link foo}
         */
        export const bar = 1;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** {@link foo} */
        function a(foo: number) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** {@link foo} */
        const b = function (foo: number) {};
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** {@link foo} */
        const b = (foo: number) => {};
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param {...Iterable<any>} its
         * @returns {IteratorObject<any>}
         * @see https://developer.mozilla.org/Web/JavaScript/Reference/Global_Objects/Iterator/concat
         */
        const concatIteratorJSDoc = (...its) => {
            return Iterator.from(its.flat());
        };
      `,
    },
    {
      code: `
        /** xyz {@link property} */
        export class MyClass {
          public property: boolean
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** xyz {@link property} */
        export default class MyClass {
          property = true;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        /** @type {Readonly<Record<string, string>>} */
        export const a = {};

        /** @type {ReadonlySet<string>} */
        export const b = new Set();

        /** @type {ReadonlyMap<string, number>} */
        export const c = new Map();

        /** @type {ReadonlyArray<string>} */
        export const d = [];

        /** @type {PropertyKey} */
        export const e = 'e';

        /**
         * @param {ArrayLike<number>} list
         * @param {PromiseLike<void>} thenable
         * @param {TemplateStringsArray} strings
         * @returns {Generator<number, void, unknown>}
         */
        export function * f (list, thenable, strings) {}

        /**
         * @param {AsyncIterable<string>} source
         * @returns {AsyncGenerator<string>}
         */
        export async function * g (source) {}
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
        /**
         * @template [T = unknown]
         * @param {T} [x]
         * @returns {T|undefined}
         */
        function get (x) {
          return x;
        }
      `,
    },
    {
      code: `
        import {Options} from './options.js';

        /**
         * @template [T=Options]
         * @param {T} opts
         * @returns {T}
         */
        export function configure (opts) {
          return opts;
        }
      `,
      languageOptions: {
        sourceType: 'module',
      },
      rules: {
        'no-unused-vars': 'error',
      },
    },
    {
      code: `
        /**
         * @template T
         * @template [U=T[]]
         * @param {T} a
         * @param {U} b
         */
        function quux (a, b) {}
      `,
    },
    {
      code: `
        /**
         * @param {<T>(value: T, cb?: (value: T) => string) => void} a
         * @param {<T, U>(x: T[], f: (t: T) => U) => Promise<U[]>} b
         * @param {<K extends string>(k: K) => {[P in K]: number}} c
         * @param {{<T>(x: T): T}} d
         * @param {{map<U>(f: (x: number) => U): U[]}} e
         * @param {{new <T>(x: T): T}} f
         * @param {<T>() => <U>(x: U) => [T, U]} g
         * @returns {void}
         */
        function quux (a, b, c, d, e, f, g) {}
      `,
    },
    {
      code: `
        /**
         * @typedef {(path, options) => boolean} Predicate
         * @typedef {(value) => value is string} Guard
         * @typedef {{print(path, options): string}} Printer
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {{(path, options): string}} Print
         * @typedef {{new (path, options): string}} PrinterClass
         */
      `,
    },
    {
      code: `
        /** @typedef {(value: unknown) => value is string} IsString */

        /**
         * @param {(x: unknown) => x is string} a
         * @param {(x: unknown) => asserts x is string} b
         * @param {(x: unknown) => asserts x} c
         * @param {{check(x: unknown): x is string}} d
         * @param {{(x: unknown): x is string}} e
         * @returns {void}
         */
        function quux (a, b, c, d, e) {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @typedef {{[K in keyof T]: Array<K>}} KeyLists
         */
      `,
    },
    {
      code: `
        /**
         * @template {string} Events
         * @typedef {{[K in Events]: \`on\${K}\`}} Handlers
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         * @param {{[K in keyof T]: K}} keys The keys.
         */
        function quux (keys) {}
      `,
    },
    {
      code: `
        class Foo {
          /** Uses {@link bar}. */
          quux = (bar) => bar;
        }
      `,
    },
    {
      code: `
        class Foo {
          /**
           * @param {T} bar
           * @returns {T}
           */
          quux = <T,>(bar: T): T => bar;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Module {
          constructor (type) {
            this.type = type;
          }

          reset () {
            this.layer = null;
          }
        }

        /** @type {[Module["type"], Module["layer"]]} */
        const a = getState();
      `,
    },
    {
      code: `
        class WebpackError extends Error {}

        /** @type {WebpackError["cause"]} */
        const a = getCause();
      `,
    },
    {
      code: `
        class Foo {
          constructor (private bar: string, readonly baz = 5) {}
        }

        /** See {@link Foo.bar} and {@link Foo.baz}. */
        const a = 5;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        function quux () {
          const parser = getParser();

          return /** @type {typeof parser.state} */ (/** @type {unknown} */ (parser.current));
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
        function quux () {
          class Item {}

          return getItems();

          /**
           * @typedef {Item[]} Items
           */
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
