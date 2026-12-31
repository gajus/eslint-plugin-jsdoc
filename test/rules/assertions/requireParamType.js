import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
          /**
           * @param root0
           * @param {string} root0.a The a.
           */
          function quux (this: Window, {a}: {a: string}) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing root type for @param.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          setDefaultDestructuredRootType: true,
        },
      ],
      output: `
          /**
           * @param {object} root0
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
          column: 21,
          line: 3,
          message: 'Missing JSDoc @param "foo" type.',
        },
      ],
    },
    {
      code: `
      /**
       * @param {a xxx
       */
      function quux () {
      }
      `,
      errors: [
        {
          column: 10,
          line: 3,
          message: 'Missing JSDoc @param "" type.',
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
          column: 21,
          line: 3,
          message: 'Missing JSDoc @param "foo" type.',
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
          column: 21,
          line: 4,
          message: 'Missing JSDoc @param "foo" type.',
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
          column: 21,
          line: 4,
          message: 'Missing JSDoc @param "foo" type.',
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
          column: 19,
          line: 3,
          message: 'Missing JSDoc @arg "foo" type.',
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
          column: 21,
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
           * @param {number} foo
           * @param root
           * @param {boolean} baz
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing root type for @param.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootType: true,
        },
      ],
      output: `
          /**
           * @param {number} foo
           * @param {object} root
           * @param {boolean} baz
           */
          function quux (foo, {bar}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param {object} options
           * @param options.name
           */
          function quux ({name}) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "options.name" type.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootType: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param
           *   root The options.
           * @param {string} root.bar The bar.
           */
          function quux ({bar}) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing root type for @param.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootType: true,
        },
      ],
      output: `
          /**
           * @param {object}
           *   root The options.
           * @param {string} root.bar The bar.
           */
          function quux ({bar}) {}
      `,
    },
    {
      code: `
          /**
           * @param {number} foo
           * @param root
           * @param {boolean} baz
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing root type for @param.',
        },
      ],
      options: [
        {
          defaultDestructuredRootType: 'Object',
          setDefaultDestructuredRootType: true,
        },
      ],
      output: `
          /**
           * @param {number} foo
           * @param {Object} root
           * @param {boolean} baz
           */
          function quux (foo, {bar}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param {number} foo
           * @param root
           * @param {boolean} baz
           */
          function quux (foo, {bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing JSDoc @param "root" type.',
        },
      ],
      options: [
        {
          setDefaultDestructuredRootType: false,
        },
      ],
    },
    {
      code: `
          /**
           * @param b B
           */
          function quux (...[, b]) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @param "b" type.',
        },
      ],
    },
  ],
  valid: [
    {
      code: `
          /**
           * @param root0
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
           * @param root0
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
           *
           */
          function quux (foo) {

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
    },
    {
      code: `
          /**
           * @param {number} foo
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
           * @param {number} foo
           * @param root
           * @param {boolean} baz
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
           * @param {number} foo
           * @param root
           * @param root.bar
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
  ],
});
