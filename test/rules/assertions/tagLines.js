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
         * }} config
         *
         * @param {string} name
         */
        function quux (config, name) {}
      `,
      errors: [
        {
          line: 8,
          message: 'Expected no lines between tags',
        },
      ],
      output: `
        /**
         * @param {{
         *   host: string,
         *
         *   port: number
         * }} config
         * @param {string} name
         */
        function quux (config, name) {}
      `,
    },
    {
      code: `
        /**
         * Runs the job.
         * @example
         * const job = createJob();
         * await job.start();
         *
         * @returns {Promise<void>} Resolves when done.
         */
        export async function run() {}
      `,
      errors: [
        {
          line: 7,
          message: 'Expected no lines between tags',
        },
      ],
      output: `
        /**
         * Runs the job.
         * @example
         * const job = createJob();
         * await job.start();
         * @returns {Promise<void>} Resolves when done.
         */
        export async function run() {}
      `,
    },
    {
      code: `
        /**
         * @param {string} a The a.
         *
         *
         * @param {number} b The b.
         */
        function quux (a, b) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Expected no lines between tags',
        },
      ],
      output: `
        /**
         * @param {string} a The a.
         *
         * @param {number} b The b.
         */
        function quux (a, b) {}
      `,
    },
    {
      code: `
        /** Adds numbers.
         * @param {number} a The a.
         */
        function add (a) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected 1 lines after block description',
        },
      ],
      options: [
        'never',
        {
          startLines: 1,
        },
      ],
      output: `
        /** Adds numbers.
         *
         * @param {number} a The a.
         */
        function add (a) {}
      `,
    },
    {
      code: `
        /** Adds numbers.
         */
        function add () {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected 2 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLinesWithNoTags: 2,
        },
      ],
      output: `
        /** Adds numbers.
         *
         *
         */
        function add () {}
      `,
    },
    {
      code: `
      /**
       * @param {string} a
       * @param {number} b */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * @param {string} a
       *
       * @param {number} b */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 2 lines between tags but found 0',
        },
      ],
      options: [
        'always', {
          count: 2,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected 2 lines between tags but found 1',
        },
      ],
      options: [
        'always', {
          count: 2,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
        {
          applyToEndTag: false,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       *
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected no lines between tags',
        },
      ],
      options: [
        'never',
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       *
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       *
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected no lines between tags',
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       *
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       * @param {number} c
       */
      `,
      errors: [
        {
          line: 6,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       *
       * @param {number} c
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'never', {
          tags: {
            param: {
              lines: 'always',
            },
          },
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       *
       */
      `,
      errors: [
        {
          line: 6,
          message: 'Expected no lines between tags',
        },
      ],
      options: [
        'always', {
          tags: {
            param: {
              lines: 'never',
            },
          },
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected 2 lines between tags but found 1',
        },
      ],
      options: [
        'never', {
          count: 2,
          tags: {
            param: {
              lines: 'always',
            },
          },
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected 2 lines between tags but found 1',
        },
      ],
      options: [
        'never', {
          count: 5,
          tags: {
            param: {
              count: 2,
              lines: 'always',
            },
          },
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always', {
          tags: {
            anotherTag: {
              lines: 'never',
            },
          },
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} A broken up
       *
       * tag description.
       * @param {number} b
       *
       */
      `,
      errors: [
        {
          line: 6,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
        {
          endLines: null,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} A broken up
       *
       * tag description.
       *
       * @param {number} b
       *
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {number} b
       *
       * @returns {string} A broken up
       *
       * tag description.
       */
      `,
      errors: [
        {
          line: 8,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * Some description
       * @param {number} b
       *
       * @returns {string} A broken up
       *
       * tag description.
       *
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       *
       */
      `,
      errors: [
        {
          line: 11,
          message: 'Expected 0 trailing lines',
        },
      ],
      options: [
        'any',
        {
          endLines: 0,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       *
       *
       *
       */
      `,
      errors: [
        {
          line: 12,
          message: 'Expected 1 trailing lines',
        },
      ],
      options: [
        'any',
        {
          endLines: 1,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       *
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       *
       */
      `,
      errors: [
        {
          line: 11,
          message: 'Expected 2 trailing lines',
        },
      ],
      options: [
        'any',
        {
          endLines: 2,
        },
      ],
      output: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       *
       *
       */
      `,
    },
    {
      code: `
        /**
         * Some description
         *
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected only 1 line after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
      output: `
        /**
         * Some description
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description
         *
         *
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected only 2 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 2,
        },
      ],
      output: `
        /**
         * Some description
         *
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected only 0 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 0,
        },
      ],
      output: `
        /**
         * Some description
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description:
             an indented note
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected only 0 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 0,
        },
      ],
      output: `
        /**
         * Some description:
             an indented note
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 2 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 2,
        },
      ],
      output: `
        /**
         * Some description
         *
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected 1 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
      output: `
        /**
         * Some description
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description:
             an indented note
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 1 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
      output: `
        /**
         * Some description:
             an indented note
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         *
         * Some description
         *
         * Abc
         *
         *
         *
         * Def
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 6,
          message: 'Expected a maximum of 2 lines within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 2,
        },
      ],
      output: `
        /**
         *
         * Some description
         *
         * Abc
         *
         *
         * Def
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description:
             an indented note
         *
         *
         * Abc
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected a maximum of 1 line within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 1,
        },
      ],
      output: `
        /**
         * Some description:
             an indented note
         *
         * Abc
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         *
         * Some description
         *
         * Abc
         *
         *
         *
         * Def
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 6,
          message: 'Expected a maximum of 1 line within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 1,
        },
      ],
      output: `
        /**
         *
         * Some description
         *
         * Abc
         *
         * Def
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         *
         * Some description
         *
         * Abc
         *
         *
         *
         * Def
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected a maximum of 0 lines within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 0,
        },
      ],
      output: `
        /**
         * Some description
         *
         * Abc
         *
         *
         *
         * Def
         *
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description.
         *
         *
         *
         * More.
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected a maximum of 1 line within block description',
        },
      ],
      options: [
        'never',
        {
          maxBlockLines: 1,
        },
      ],
      output: `
        /**
         * Some description.
         *
         * More.
         */
      `,
    },
    {
      code: `
        /**
         * Some description.
         *
         *
         *
         * More.
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected a maximum of 1 line within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 1,
        },
      ],
      output: `
        /**
         * Some description.
         *
         * More.
         * @param {string} a
         */
      `,
    },
    {
      code: `
        /**
         * Some description.
         * Abc
         *
         *
         *
         * More.
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected a maximum of 1 line within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 1,
        },
      ],
      output: `
        /**
         * Some description.
         * Abc
         *
         * More.
         */
      `,
    },
    {
      code: `
        /**
         * Some description.
         *
         * More.
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected a maximum of 0 lines within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 0,
        },
      ],
      output: `
        /**
         * Some description.
         * More.
         */
      `,
    },
    {
      code: `
        /**
         *
         * Some description
         *
         * Abc
         *
         *
         * Def
         *
         *
         *
         *
         * @param {string} a
         */
      `,
      errors: [
        {
          line: 2,
          message: 'If set to a number, `maxBlockLines` must be greater than or equal to `startLines`.',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 2,
          startLines: 5,
        },
      ],
    },
    {
      code: `
        /**
         * My Test Function, with some example code.
         *
         * \`\`\`js
         *   new Foo();
         * \`\`\`
         *
         *
         * @param {string} bar
         */
        function myTestFunction(bar) {

        }
      `,
      errors: [
        {
          line: 8,
          message: 'Expected only 1 line after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
      output: `
        /**
         * My Test Function, with some example code.
         *
         * \`\`\`js
         *   new Foo();
         * \`\`\`
         *
         * @param {string} bar
         */
        function myTestFunction(bar) {

        }
      `,
    },
    {
      code: `
        /**
         *
         * Second Test Case
         * @param {number} baz
         *
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Expected 1 lines after block description',
        },
        {
          line: 6,
          message: 'Expected 0 trailing lines',
        },
      ],
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
      output: `
        /**
         *
         * Second Test Case
         *
         * @param {number} baz
         */
      `,
    },
    {
      code: `
        /**
         * Some text
         */
        function quux () {
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected 1 lines after block description',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        'any',
        {
          startLinesWithNoTags: 1,
        },
      ],
      output: `
        /**
         * Some text
         *
         */
        function quux () {
        }
      `,
    },
    {
      code: `
        export interface SubOptionTypeMap {
          /**
           * Checkboxes have two states - true (checked) and false (unchecked)
           *
           */
          checkbox: boolean
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Expected only 0 lines after block description',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        'any',
        {
          startLinesWithNoTags: 0,
        },
      ],
      output: `
        export interface SubOptionTypeMap {
          /**
           * Checkboxes have two states - true (checked) and false (unchecked)
           */
          checkbox: boolean
        }
      `,
    },
    {
      code: '/**\r\n * Some description.\r\n * @param {string} a x\r\n * @returns {string} y\r\n */\r\nfunction quux (a) {}',
      errors: [
        {
          line: 3,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: '/**\r\n * Some description.\r\n * @param {string} a x\r\n *\r\n * @returns {string} y\r\n */\r\nfunction quux (a) {}',
    },
    {
      code: '/**\r\n * Some description\r\n * @param {string} a\r\n */\r\nfunction quux (a) {}',
      errors: [
        {
          line: 2,
          message: 'Expected 1 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
      output: '/**\r\n * Some description\r\n *\r\n * @param {string} a\r\n */\r\nfunction quux (a) {}',
    },
    {
      code: '/**\r\n * Some description\r\n *\r\n * @param {string} a\r\n */\r\nfunction quux (a) {}',
      errors: [
        {
          line: 2,
          message: 'Expected only 0 lines after block description',
        },
      ],
      options: [
        'any',
        {
          startLines: 0,
        },
      ],
      output: '/**\r\n * Some description\r\n * @param {string} a\r\n */\r\nfunction quux (a) {}',
    },
    {
      code: '/**\r\n *\r\n * Some description\r\n *\r\n * Abc\r\n *\r\n *\r\n *\r\n * Def\r\n *\r\n * @param {string} a\r\n */\r\nfunction quux (a) {}',
      errors: [
        {
          line: 5,
          message: 'Expected a maximum of 2 lines within block description',
        },
      ],
      options: [
        'any',
        {
          maxBlockLines: 2,
        },
      ],
      output: '/**\r\n *\r\n * Some description\r\n *\r\n * Abc\r\n *\r\n *\r\n * Def\r\n *\r\n * @param {string} a\r\n */\r\nfunction quux (a) {}',
    },
    {
      code: `
      /**
       * @param {{
       *   a: string
       * }} b
       * @param {number} c
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * @param {{
       *   a: string
       * }} b
       *
       * @param {number} c
       */
      `,
    },
    {
      code: `
      /**
       * @returns {{
       *   a: string
       * }}
       * @throws {Error}
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * @returns {{
       *   a: string
       * }}
       *
       * @throws {Error}
       */
      `,
    },
    {
      code: `
      /**
       * @typedef {{
       *   a: string
       * }} Foo
       * @property {string} a
       */
      `,
      errors: [
        {
          line: 5,
          message: 'Expected 1 line between tags but found 0',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * @typedef {{
       *   a: string
       * }} Foo
       *
       * @property {string} a
       */
      `,
    },
  ],
  valid: [
    {
      code: `
        /**
         * @typedef {{
         *   host: string,
         *
         *   port: number
         * }} Config
         */
      `,
    },
    {
      code: `
        /**
         * @param {{
         *   host: string,
         *
         *   port: number
         * }} config
         */
        function quux (config) {}
      `,
    },
    {
      code: `
      /** @type {string} */
      const a = 1;
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * @param {string} a
       *
       * @param {number} b */
      function quux (a, b) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      options: [
        'never',
      ],
    },
    {
      code: `
      /**
       * @param {string} a
       *
       * @param {string} a
       */
      `,
      options: [
        'always', {
          applyToEndTag: false,
        },
      ],
    },
    {
      code: `
      /**
       * @param {string} a
       */
      `,
      options: [
        'never', {
          applyToEndTag: false,
        },
      ],
    },
    {
      code: `
      /** @param {number} b */
      `,
      options: [
        'never', {
          applyToEndTag: false,
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       *
       */
      `,
      options: [
        'always',
        {
          endLines: null,
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       *
       * @param {number} b
       *
       *
       */
      `,
      options: [
        'always', {
          count: 2,
          endLines: null,
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      options: [
        'never', {
          tags: {
            param: {
              lines: 'any',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      options: [
        'always', {
          tags: {
            param: {
              lines: 'any',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      options: [
        'always', {
          tags: {
            param: {
              lines: 'never',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {number} a
       * @param {number} b
       */
      `,
      options: [
        'never', {
          tags: {
            param: {
              lines: 'any',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {number} a
       *
       * @param {number} b
       */
      `,
      options: [
        'never', {
          tags: {
            param: {
              lines: 'any',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {number} a
       * @param {number} b
       */
      `,
      options: [
        'never', {
          tags: {
            param: {
              lines: 'never',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       *
       * @param {number} b
       *
       *
       */
      `,
      options: [
        'never', {
          count: 5,
          tags: {
            param: {
              count: 2,
              lines: 'always',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {number} b
       */
      `,
      options: [
        'never', {
          tags: {
            anotherTag: {
              lines: 'always',
            },
          },
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * This is still part of \`@param\`.
       * @returns {SomeType} An extended
       * description.
       */
      `,
      options: [
        'never',
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       */
      `,
      options: [
        'never',
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * This is still part of \`@param\`.
       *
       * @returns {SomeType} An extended
       * description.
       *
       */
      `,
      options: [
        'always',
        {
          endLines: null,
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       *
       */
      `,
      options: [
        'always',
        {
          endLines: null,
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       * @param {string} b
       *
       * @returns {SomeType} An extended
       * description.
       *
       * This is still part of \`@returns\`.
       */
      `,
      options: [
        'any',
        {
          endLines: 0,
        },
      ],
    },
    {
      code: `
        /**
         * Some description
         *
         * @param {string} a
         */
      `,
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
    },
    {
      code: `
        /**
         * Some description
         * @param {string} a
         *
         */
      `,
      options: [
        'any',
        {
          endLines: 1,
        },
      ],
    },
    {
      code: `
        /**
         * Some description
         *
         *
         * @param {string} a
         */
      `,
      options: [
        'never',
        {
          startLines: null,
        },
      ],
    },
    {
      code: `
        /**
         * Some description
         * @param {string} a
         */
      `,
      options: [
        'never',
        {
          startLines: null,
        },
      ],
    },
    {
      code: `
      /**
       * @param {string} input
       */
      function processSass (input) {
      }
      `,
      options: [
        'never',
        {
          startLines: 1,
        },
      ],
    },
    {
      code: `
      /**
       *
       * @param {string} input
       */
      function processSass (input) {
      }
      `,
      options: [
        'never',
        {
          startLines: 1,
        },
      ],
    },
    {
      code: `
      /**
       * Toggles the deselect all icon button action
       */
      function updateIconButton () {
      }
      `,
      options: [
        'never',
        {
          startLines: 1,
        },
      ],
    },
    {
      code: `
      /** A class. */
      class _Foo {
        /** @param arg Argument. */
        conststructor(arg: string) {
          console.log(arg);
        }
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        'any',
        {
          startLines: 1,
        },
      ],
    },
    {
      code: `
        /**
         *
         * Some description
         *
         * Abc
         *
         *
         * Def
         * @param {string} a
         */
      `,
      options: [
        'any',
        {
          maxBlockLines: 2,
        },
      ],
    },
    {
      code: `
        export interface SubOptionTypeMap {
          /**
           * Checkboxes have two states - true (checked) and false (unchecked)
           *
           */
          checkbox: boolean
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        'any',
        {
          endLines: 0,
          startLines: 0,
        },
      ],
    },
    {
      code: `
      /**
       * Some description
       * @param {string} a
       *
       * @param {number} b
       *
       */
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * @type {number}
       *
       */
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * @param a
       *
       * Text on the closing line is not a trailing line */
      `,
      options: [
        'any',
      ],
    },
  ],
});
