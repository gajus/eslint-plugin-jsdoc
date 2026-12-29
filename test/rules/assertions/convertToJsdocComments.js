/* eslint-disable no-useless-concat -- Avoid trimming of trailing spaces by IDE */

import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        let x = 0,
          // y pos
          y = 0;
      `,
      errors: [
        {
          line: 3,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: `
        let x = 0,
          /**
           * y pos
           */
          y = 0;
      `,
    },
    {
      code: '// The default page size.\nconst PAGE_SIZE = 20;\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * The default page size.\n */\nconst PAGE_SIZE = 20;\n',
    },
    {
      code: '// The default page size.\nexport const PAGE_SIZE = 20;\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * The default page size.\n */\nexport const PAGE_SIZE = 20;\n',
    },
    {
      code: '// Adds them.\nconst add = (a, b) => a + b;\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * Adds them.\n */\nconst add = (a, b) => a + b;\n',
    },
    {
      code: 'export const a = 1; // The a\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * The a\n */\nexport const a = 1; \n',
    },
    {
      code: '// Adds two numbers.\nfunction add (a, b) {}\nconst x = 1; // The x.\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
        {
          line: 3,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * Adds two numbers.\n */\nfunction add (a, b) {}\n/**\n * The x.\n */\nconst x = 1; \n',
    },
    {
      code: 'function quux () {\n\tconst a = 1; // The a\n}\n',
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: 'function quux () {\n\t/**\n\t * The a\n\t */\n\tconst a = 1; \n}\n',
    },
    {
      code: 'const a = 1; // The a\r\nconst b = 2;\r\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\r\n * The a\r\n */\r\nconst a = 1; \r\nconst b = 2;\r\n',
    },
    {
      code: '/*\r\n * Does it.\r\n */\r\nfunction quux () {}\r\n',
      errors: [
        {
          line: 1,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      output: '/**\r\n * Does it.\r\n */\r\nfunction quux () {}\r\n',
    },
    {
      code: '// Does it\r\n// in two lines\r\nfunction quux () {}\r\n',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\r\n * Does it\r\n * in two lines\r\n */\r\nfunction quux () {}\r\n',
    },
    {
      code: '/// Section\nfunction f () {}',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * / Section\n */\nfunction f () {}',
    },
    {
      code: '//////// SECTION ////////\nfunction f () {}',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * ////// SECTION ////////\n */\nfunction f () {}',
    },
    {
      code: '/*/ section */\nfunction f () {}',
      errors: [
        {
          line: 1,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * / section\n */\nfunction f () {}',
    },
    {
      code: '// Heading\n/// Section\n// Details\nfunction f () {}',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * Heading\n * / Section\n * Details\n */\nfunction f () {}',
    },
    {
      code: 'function outer () {\n  /// Section\n  function f () {}\n}',
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: 'function outer () {\n  /**\n   * / Section\n   */\n  function f () {}\n}',
    },
    {
      code: 'const value = 1; /// Section',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: '/**\n * / Section\n */\nconst value = 1; ',
    },
    {
      code: '/// Section\nfunction f () {}',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
      output: '/** / Section */\nfunction f () {}',
    },
    {
      code: '/// Section\nfunction f () {}',
      errors: [
        {
          line: 1,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contexts: [
            {
              context: 'FunctionDeclaration',
              inlineCommentBlock: true,
            },
          ],
        },
      ],
      output: '/** / Section */\nfunction f () {}',
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
      output: `
        /** A single line comment */
        function quux () {}
      `,
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contexts: [
            {
              context: 'FunctionDeclaration',
              inlineCommentBlock: true,
            },
          ],
        },
      ],
      output: `
        /** A single line comment */
        function quux () {}
      `,
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enableFixer: false,
          enforceJsdocLineStyle: 'single',
        },
      ],
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
          lineOrBlockStyle: 'line',
        },
      ],
      output: `
        /** A single line comment */
        function quux () {}
      `,
    },
    {
      code: `
        /* A single line comment */
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
      output: `
        /** A single line comment */
        function quux () {}
      `,
    },
    {
      code: `
        /* A single line comment */
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
          lineOrBlockStyle: 'block',
        },
      ],
      output: `
        /** A single line comment */
        function quux () {}
      `,
    },
    {
      code: `
        /*
         * A starred comment
         * over two lines
         */
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
      output: `
        /**
         * A starred comment
         * over two lines
         */
        function quux () {}
      `,
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'multi',
        },
      ],
      output: `
        /**
         * A single line comment
         */
        function quux () {}
      `,
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: `
        /**
         * A single line comment
         */
        function quux () {}
      `,
    },
    {
      code: `
        /* A single line comment */
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'multi',
        },
      ],
      output: `
        /**
         * A single line comment
         */
        function quux () {}
      `,
    },
    {
      code: `
          // Single line comment
          function quux() {

          }
      `,
      errors: [
        {
          line: 1,
          message: 'Cannot add "name" to `require` with the tag\'s `name` set to `false`',
        },
      ],
      settings: {
        jsdoc: {
          structuredTags: {
            see: {
              name: false,
              required: [
                'name',
              ],
            },
          },
        },
      },
    },
    {
      code: `
        /* Entity to represent a user in the system. */
        @Entity('users', getVal())
        export class User {
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
      options: [
        {
          contexts: [
            'ClassDeclaration',
          ],
        },
      ],
      output: `
        /**
         * Entity to represent a user in the system.
         */
        @Entity('users', getVal())
        export class User {
        }
      `,
    },
    {
      code: `
        /* A single line comment */ function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
      output: `
        /** A single line comment */ function quux () {}
      `,
      settings: {
        jsdoc: {
          maxLines: 0,
          minLines: 0,
        },
      },
    },
    {
      code: `
        var a = []; // Test comment
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contextsAfter: [
            'VariableDeclarator',
          ],
          contextsBeforeAndAfter: [],
        },
      ],
      output: `
        /**
         * Test comment
         */
        var a = []; ` + `
      `,
    },
    {
      code: `
        var a = []; // Test comment
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contextsAfter: [
            {
              context: 'VariableDeclarator',
              inlineCommentBlock: true,
            },
          ],
          contextsBeforeAndAfter: [],
        },
      ],
      output: `
        /** Test comment */
        var a = []; ` + `
      `,
    },
    {
      code: `
        var a = []; // Test comment
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contextsAfter: [
            {
              context: 'VariableDeclarator',
              inlineCommentBlock: true,
            },
          ],
          contextsBeforeAndAfter: [],
        },
      ],
      output: `
        /** Test comment */ var a = []; ` + `
      `,
      settings: {
        jsdoc: {
          maxLines: 0,
          minLines: 0,
        },
      },
    },
    {
      code: `
        // Test comment
        var a = [];
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contextsBeforeAndAfter: [
            'VariableDeclaration',
          ],
        },
      ],
      output: `
        /**
         * Test comment
         */
        var a = [];
      `,
    },
    {
      code: `
        var a = []; // Test comment
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contextsBeforeAndAfter: [
            'VariableDeclaration',
          ],
        },
      ],
      output: `
        /**
         * Test comment
         */
        var a = []; ` + `
      `,
    },
    {
      code: `
        interface B {
          g: () => string; // Test comment
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
      options: [
        {
          contextsBeforeAndAfter: [
            'TSPropertySignature',
          ],
        },
      ],
      output: `
        interface B {
          /**
           * Test comment
           */
          g: () => string; ` + `
        }
      `,
    },
    {
      code: `
        class TestClass {
          public Test: (id: number) => string; // Test comment
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
      options: [
        {
          contextsBeforeAndAfter: [
            'PropertyDefinition',
          ],
        },
      ],
      output: `
        class TestClass {
          /**
           * Test comment
           */
          public Test: (id: number) => string; ` + `
        }
      `,
    },
    {
      code: `
        var a = []; // Test comment
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contextsBeforeAndAfter: [
            'VariableDeclarator',
          ],
        },
      ],
      output: `
        /**
         * Test comment
         */
        var a = []; ` + `
      `,
    },
    {
      code: `
        /*
         * Seniority levels that participate in distribution, in display
         * order. \`custom\` is never a real distribution key. Every test shown in this
         * modal can recruit each of these levels, so all three are always editable.
         */
        const SENIORITY_ORDER = ['senior', 'middle', 'specialist'];
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
          lineOrBlockStyle: 'block',
        },
      ],
      output: `
        /**
         * Seniority levels that participate in distribution, in display
         * order. \`custom\` is never a real distribution key. Every test shown in this
         * modal can recruit each of these levels, so all three are always editable.
         */
        const SENIORITY_ORDER = ['senior', 'middle', 'specialist'];
      `,
    },
    {
      code: `
        // one
        // two
        // three
        type Foo = string;
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
      options: [
        {
          contexts: [
            'TSTypeAliasDeclaration',
          ],
        },
      ],
      output: `
        /**
         * one
         * two
         * three
         */
        type Foo = string;
      `,
    },
    {
      code: `
        // one
        // two
        // three
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
      output: `
        /** one two three */
        function quux () {}
      `,
    },
    {
      code: `
        // separate paragraph

        // one
        // two
        function quux () {}
      `,
      errors: [
        {
          line: 4,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: `
        // separate paragraph

        /**
         * one
         * two
         */
        function quux () {}
      `,
    },
    {
      code: `
        // eslint-disable-next-line no-magic-numbers
        // one
        // two
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: `
        // eslint-disable-next-line no-magic-numbers
        /**
         * one
         * two
         */
        function quux () {}
      `,
    },
    {
      code: `
        // Matches every compiled file, e.g. dist/**/*.js
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: null,
    },
    {
      code: `
        // see the pattern a*/b used by parsers
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: null,
    },
    {
      code: `
        // first line
        // closes */ here
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      output: null,
    },
    {
      code: `
        /// <reference types="node" />
        // Does it.
        export function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Line comments should be JSDoc-style.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      output: `
        /// <reference types="node" />
        /**
         * Does it.
         */
        export function quux () {}
      `,
    },
    {
      code: `
        /* the global state */
        function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Block comments should be JSDoc-style.',
        },
      ],
      output: `
        /**
         * the global state
         */
        function quux () {}
      `,
    },
  ],
  valid: [
    {
      code: `
        function quux () {
          let x = 0, // x pos
            y = 0; // y pos
          return x + y;
        }
      `,
    },
    {
      code: `
        const a = 1, // first
          b = 2, // second
          c = 3; // third
      `,
    },
    {
      code: `
        /* global $ */
        function init () {
          return $('#app');
        }
      `,
    },
    {
      code: `
        /* globals jQuery, $ */
        function init () {}
      `,
    },
    {
      code: `
        /* exported init */
        function init () {}
      `,
    },
    {
      code: `
        /* global
           $,
           jQuery
        */
        function init () {
          return $(jQuery);
        }
      `,
    },
    {
      code: '/*globals\t$*/\nfunction init () {}\n',
    },
    {
      code: `
        /* exported
           init */
        function init () {}
      `,
    },
    {
      code: `
        /*global*/
        function init () {}
      `,
    },
    {
      code: `
        /* c8 ignore
           next */
        function init () {}
      `,
    },
    {
      code: `
        /** A single line comment */
        function quux () {}
      `,
      options: [
        {
          enforceJsdocLineStyle: 'single',
        },
      ],
    },
    {
      code: `
        /** A single line comment */
        function quux () {}
      `,
      options: [
        {
          enforceJsdocLineStyle: 'multi',
        },
      ],
    },
    {
      code: `
        /** A single line comment */
        function quux () {}
      `,
      options: [
        {
          lineOrBlockStyle: 'line',
        },
      ],
    },
    {
      code: `
        /** A single line comment */
        function quux () {}
      `,
      options: [
        {
          lineOrBlockStyle: 'block',
        },
      ],
    },
    {
      code: `
        /* A single line comment */
        function quux () {}
      `,
      options: [
        {
          enforceJsdocLineStyle: 'single',
          lineOrBlockStyle: 'line',
        },
      ],
    },
    {
      code: `
        // A single line comment
        function quux () {}
      `,
      options: [
        {
          enforceJsdocLineStyle: 'single',
          lineOrBlockStyle: 'block',
        },
      ],
    },
    {
      code: `
        // ` + `@ts-expect-error
        function quux () {}
      `,
    },
    {
      code: `
        // @custom-something
        function quux () {}
      `,
      options: [
        {
          allowedPrefixes: [
            '@custom-',
          ],
        },
      ],
    },
    {
      code: `
        // Test comment
        var a = [];
      `,
      options: [
        {
          contextsAfter: [
            'VariableDeclarator',
          ],
          contextsBeforeAndAfter: [],
        },
      ],
    },
    {
      code: `
        /// <reference types="node" />
        export function quux () {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /// <reference path="./globals.d.ts" />
        declare function quux (): void;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        ///<amd-module name="quux" />
        function quux () {}
      `,
      options: [
        {
          allowedPrefixes: [],
        },
      ],
    },
  ],
});
