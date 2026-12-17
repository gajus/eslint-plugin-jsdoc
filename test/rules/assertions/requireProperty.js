export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
          /**
           * @typedef {object} SomeTypedef
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
          /**
           * @typedef {object} SomeTypedef
           * @property
           */
      `,
    },
    {
      code: `
      class Test {
          /**
           * @typedef {object} SomeTypedef
           */
          quux () {}
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
      class Test {
          /**
           * @typedef {object} SomeTypedef
           * @property
           */
          quux () {}
      }
      `,
    },
    {
      code: `
          /**
           * @typedef {PlainObject} SomeTypedef
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @prop.',
        },
      ],
      output: `
          /**
           * @typedef {PlainObject} SomeTypedef
           * @prop
           */
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            property: 'prop',
          },
        },
      },
    },
    {
      code: `
          /**
           * @namespace {Object} SomeName
           */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
          /**
           * @namespace {Object} SomeName
           * @property
           */
      `,
    },
    {
      code: `
        /**
         * @typedef {{id: string}} Something
         *
         * @return {{xyz: Something[]}}
         */
        function foo( abc ) {
        }
      `,
      errors: [
        {
          line: 1,
          message: 'Cannot prohibit `@property` in the `tagNamePreference` setting while using the `require-property` rule.',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            property: false,
          },
        },
      },
    },
    {
      code: `
        /** @typedef {object} SomeName */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
        /**
         * @typedef {object} SomeName
         * @property
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {object} SomeName
         * Some description
         *   continued
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
        /**
         * @typedef {object} SomeName
         * Some description
         *   continued
         * @property
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {object} SomeName */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
        /**
         * @typedef {object} SomeName
         * @property
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {object} SomeName
         * @example
         * foo();
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: `
        /**
         * @typedef {object} SomeName
         * @example
         * foo();
         * @property
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {object} SomeName
         * \`\`\`
         * foo();
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Missing JSDoc @property.',
        },
      ],
      output: null,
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
         * @property
         */
      `,
    },
    {
      code: `
          /**
           * @typedef {Object} SomeTypedef
           * @property {SomeType} propName Prop description
           */
      `,
    },
    {
      code: `
          /**
           * @typedef {object} SomeTypedef
           * @prop {SomeType} propName Prop description
           */
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            property: 'prop',
          },
        },
      },
    },
    {
      code: `
          /**
           * @typedef {object} SomeTypedef
           * @property
           * // arbitrary property content
           */
      `,
    },
    {
      code: `
          /**
           * @typedef {object<string, string>} SomeTypedef
           */
      `,
    },
    {
      code: `
          /**
           * @typedef {string} SomeTypedef
           */
      `,
    },
    {
      code: `
          /**
           * @namespace {object} SomeName
           * @property {SomeType} propName Prop description
           */
      `,
    },
    {
      code: `
          /**
           * @namespace {object} SomeName
           * @property
           * // arbitrary property content
           */
      `,
    },
    {
      code: `
          /**
           * @typedef {object} SomeTypedef
           * @property someProp
           * @property anotherProp This with a description
           * @property {anotherType} yetAnotherProp This with a type and desc.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
        /**
         * @typedef {object} Pt
         * @prop {number} x The x.
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {object} Pt
         * @prop {number} x The x.
         */
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            prop: {
              message: 'Use `@property` for properties.',
              replacement: 'property',
            },
          },
        },
      },
    },
  ],
});
