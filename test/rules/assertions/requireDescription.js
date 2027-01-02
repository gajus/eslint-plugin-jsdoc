import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: '/** Adds two numbers. */\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: '/** @description Adds two numbers. */\nfunction add (n) {}',
    },
    {
      code: '/**\r\n *\r\n * Adds two numbers.\r\n * Preserves @mentions.\r\n * @param {number} n A number.\r\n */\r\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @desc declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: '/**\r\n *\r\n * @desc Adds two numbers.\r\n * Preserves @mentions.\r\n * @param {number} n A number.\r\n */\r\nfunction add (n) {}',
      settings: {
        jsdoc: {
          tagNamePreference: {
            description: 'desc',
          },
        },
      },
    },
    {
      code: '/** @param n */\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: '/**\n * @param n\n * @description\n */\nfunction add (n) {}',
    },
    {
      code: '/** */\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: '/**\n * @description\n */\nfunction add (n) {}',
    },
    {
      code: '/** @desc Existing description. */\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: null,
    },
    {
      code: '/** @overview Existing description. */\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: null,
      settings: {
        jsdoc: {
          tagNamePreference: {
            overview: 'description',
          },
        },
      },
    },
    {
      code: '/** @description */\nfunction add (n) {}',
      errors: [
        {
          line: 1,
          message: 'Missing JSDoc @description description.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
          enableFixer: true,
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @param {number} a The a.
         */
        export function add (a) {}

        class Shape {
          /**
           * @returns {number} The area.
           */
          area () {}
        }

        /**
         * @param {number} b The b.
         */
        function notExported (b) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
        },
        {
          line: 8,
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          contexts: [
            'ExportNamedDeclaration > FunctionDeclaration',
            'MethodDefinition',
            {
              comment: 'JsdocBlock:has(JsdocTag[tag="callback"])',
              context: 'any',
            },
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {number} a The a.
         */
        function add (a) {}

        /**
         * @type {number}
         */
        const value = 1;

        /**
         * @returns {void}
         */
        function noop () {}

        /**
         */
        class Shape {}

        /**
         * @callback Listener
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
        },
        {
          line: 17,
          message: 'Missing JSDoc block description.',
        },
        {
          line: 21,
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock:has(JsdocTag[tag="callback"])',
              context: 'any',
            },
            {
              comment: 'JsdocBlock:has(JsdocTag[tag="param"])',
              context: 'FunctionDeclaration',
            },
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
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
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
          message: 'Missing JSDoc block description or @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'any',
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
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          descriptionStyle: 'body',
        },
      ],
    },
    {
      code: `
          /**
           * @desc Not a blank description
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Remove the @desc tag to leave a plain block description or add additional description text above the @desc line.',
        },
      ],
      options: [
        {
          descriptionStyle: 'body',
        },
      ],
    },
    {
      code: `
          /**
           * @description Not a blank description
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Remove the @description tag to leave a plain block description or add additional description text above the @description line.',
        },
      ],
      options: [
        {
          descriptionStyle: 'body',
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
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'ClassDeclaration',
          ],
          descriptionStyle: 'tag',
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
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          contexts: [
            'ClassDeclaration',
          ],
        },
      },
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
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * @description
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @description description.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          interface quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            'TSInterfaceDeclaration',
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          var quux = class {

          };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'ClassExpression',
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          var quux = {

          };
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            'ObjectExpression',
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * @someDesc
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @someDesc description.',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            description: {
              message: 'Please avoid `{{tagName}}`; use `{{replacement}}` instead',
              replacement: 'someDesc',
            },
          },
        },
      },
    },
    {
      code: `
          /**
           * @description
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Unexpected tag `@description`',
        },
      ],
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            description: false,
          },
        },
      },
    },
    {
      code: `
          /**
           * @description
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description or @description declaration.',
        },
      ],
      options: [
        {
          descriptionStyle: 'any',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            description: false,
          },
        },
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
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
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
        class TestClass {
          /**
           *
           */
          constructor() { }
        }
        `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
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
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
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
        get Test() { }
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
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
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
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
          message: 'Missing JSDoc block description.',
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
          message: 'Missing JSDoc block description.',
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
      class Foo {
          /**
           *
           */
          constructor() {}

          /**
           *
           */
          bar() {}
      }
      `,
      errors: [
        {
          line: 11,
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          checkConstructors: false,
          contexts: [
            'MethodDefinition',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @implements {Bar}
           */
          class quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[rawType="Bar"])',
              context: 'ClassDeclaration',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          implementsReplacesDocs: false,
        },
      },
    },
    {
      code: `
          /**
           * Has some
           *   description already.
           * @implements {Bar}
           */
          class quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[rawType="Bar"])',
              context: 'ClassDeclaration',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          implementsReplacesDocs: false,
        },
      },
    },
    {
      code: `
          /**
           * @implements {Bar
           *   | Foo}
           */
          class quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTypeUnion > JsdocTypeName[value="Bar"]:nth-child(1))',
              context: 'ClassDeclaration',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          implementsReplacesDocs: false,
        },
      },
    },
    {
      code: `
          /**
           * @implements {Bar}
           */
          class quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[tag="implements"])',
              context: 'ClassDeclaration',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          implementsReplacesDocs: false,
        },
      },
    },
    {
      code: `
          /**
           * @implements {Bar}
           */
          class quux {

          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @description declaration.',
        },
      ],
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[tag="implements"])',
              context: 'any',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          implementsReplacesDocs: false,
        },
      },
    },
    {
      code: `
        app.use(
          /** @type {express.ErrorRequestHandler} */
          (err, req, res, next) => {
            // foo
          }
        );
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
        },
      ],
    },
    {
      code: `
        app.use(
          /** @type {express.ErrorRequestHandler} */
          (
            (err, req, res, next) => {
              // foo
            }
          )
        );
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
        },
      ],
    },
    {
      code: `
        /** @type {TreeViewItemData[]} */
        this.treeViewSelection = [];
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          contexts: [
            'AssignmentExpression',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * @param foo Foo.
           */
          export function quux (foo) {
            return foo;
          }
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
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
           * @param foo Foo.
           */
          function quux (foo) {
            return foo;
          }
          module.exports = quux;
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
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
           * @param foo Foo.
           */
          function quux (foo) {
            return foo;
          }
          export {quux};
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc block description.',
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
          line: 2,
          message: 'Missing JSDoc block description.',
        },
        {
          line: 8,
          message: 'Missing JSDoc block description.',
        },
        {
          line: 12,
          message: 'Missing JSDoc block description.',
        },
        {
          line: 21,
          message: 'Missing JSDoc block description.',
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
        module.exports = class Quux {
          /**
           *
           */
          method () {}
        };
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          contexts: [
            'MethodDefinition',
          ],
          publicOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         * Exported.
         */
        export class Quux {
          /**
           *
           */
          method () {}
        }
      `,
      errors: [
        {
          line: 6,
          message: 'Missing JSDoc block description.',
        },
      ],
      options: [
        {
          contexts: [
            'MethodDefinition',
          ],
          publicOnly: true,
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
      `,
    },
    {
      code: `
          /**
           * @description
           * // arbitrary description content
           */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * @description
           * quux(); // does something useful
           */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * @description <caption>Valid usage</caption>
           * quux(); // does something useful
           *
           * @description <caption>Invalid usage</caption>
           * quux('random unwanted arg'); // results in an error
           */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'tag',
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
      options: [
        {
          descriptionStyle: 'tag',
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
           *
           */
          interface quux {

          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          interface quux {
            /**
             * If the thing should be checked.
             */
            checked?: boolean
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          contexts: [
            'TSPropertySignature',
          ],
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          var quux = class {

          };
      `,
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           *
           */
          var quux = {

          };
      `,
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * Has an implicit description
           */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'body',
        },
      ],
    },
    {
      code: `
          /**
           * Has an implicit description
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Has an implicit description
           */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'any',
        },
      ],
    },
    {
      code: `
          /**
           * @description Has an explicit description
           */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'any',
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
      settings: {
        jsdoc: {
          tagNamePreference: {
            description: false,
          },
        },
      },
    },
    {
      code: `
        class TestClass {
          /**
           * Test.
           */
          constructor() { }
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
         * Test.
         */
        get Test() { }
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
         * Test.
         */
        set Test(value) { }
      }
      `,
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
          checkGetters: false,
          checkSetters: false,
          contexts: [
            'MethodDefinition',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * Multi
           * line
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /** Single line */
          function quux () {

          }
      `,
    },
    {
      code: `
          /** @description something */
          function quux () {

          }
      `,
      options: [
        {
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * @implements {Bar}
           */
          class quux {

          }
      `,
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=/\\s{4}/]:has(JsdocTag[rawType="class"])',
              context: 'ClassDeclaration',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
      settings: {
        jsdoc: {
          implementsReplacesDocs: false,
        },
      },
    },
    {
      code: `
          /**
           * Has some
           *   description already.
           */
          class quux {

          }
      `,
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[rawType="{Bar}"])',
              context: 'ClassDeclaration',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * Has some
           *   description already.
           */
          class quux {

          }
      `,
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[rawType="{Bar}"])',
              context: 'any',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * Has some
           *   description already.
           */
      `,
      options: [
        {
          contexts: [
            {
              comment: 'JsdocBlock[postDelimiter=""]:has(JsdocTag[rawType="{Bar}"])',
              context: 'any',
            },
          ],
          descriptionStyle: 'tag',
        },
      ],
    },
    {
      code: `
          /**
           * @param foo Foo.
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
           * @param foo Foo.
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
        /**
         * Exported.
         */
        export class Quux {
          /**
           *
           */
          #priv () {}
        }

        /**
         *
         */
        class Local {
          /**
           *
           */
          method () {}
        }
      `,
      options: [
        {
          contexts: [
            'any',
          ],
          publicOnly: true,
        },
      ],
    },
  ],
});
