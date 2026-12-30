export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: '/**\r\n * Desc.\r\n * @abstract foo\r\n */\r\nfunction quux () {}\r\n',
      errors: [
        {
          line: 3,
          message: '@abstract should be empty.',
        },
      ],
      output: '/**\r\n * Desc.\r\n * @abstract\r\n */\r\nfunction quux () {}\r\n',
    },
    {
      code: '/** @async foo */\r\nasync function quux () {}\r\n',
      errors: [
        {
          line: 1,
          message: '@async should be empty.',
        },
      ],
      output: '/** @async */\r\nasync function quux () {}\r\n',
    },
    {
      code: '/**\r\n * Desc.\r\n * @private foo */\r\nfunction quux () {}\r\n',
      errors: [
        {
          line: 3,
          message: '@private should be empty.',
        },
      ],
      output: '/**\r\n * Desc.\r\n * @private */\r\nfunction quux () {}\r\n',
    },
    {
      code: `
          /**
           * @abstract extra text
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: '@abstract should be empty.',
        },
      ],
      output: `
          /**
           * @abstract
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @interface extra text
           */
      `,
      errors: [
        {
          line: 3,
          message: '@interface should be empty.',
        },
      ],
      output: `
          /**
           * @interface
           */
      `,
      settings: {
        jsdoc: {
          mode: 'closure',
        },
      },
    },
    {
      code: `
      class Test {
          /**
           * @abstract extra text
           */
          quux () {

          }
      }
      `,
      errors: [
        {
          line: 4,
          message: '@abstract should be empty.',
        },
      ],
      output: `
      class Test {
          /**
           * @abstract
           */
          quux () {

          }
      }
      `,
    },
    {
      code: `
          /**
           * @abstract extra text
           * @inheritdoc
           * @async out of place
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: '@abstract should be empty.',
        },
        {
          line: 5,
          message: '@async should be empty.',
        },
      ],
      output: `
          /**
           * @abstract
           * @inheritdoc
           * @async out of place
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @event anEvent
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: '@event should be empty.',
        },
      ],
      options: [
        {
          tags: [
            'event',
          ],
        },
      ],
      output: `
          /**
           * @event
           */
          function quux () {

          }
      `,
    },
    {
      code: `
      /**
       * @private {someType}
       */
      function quux () {

      }
      `,
      errors: [
        {
          line: 3,
          message: '@private should be empty.',
        },
      ],
      output: `
      /**
       * @private
       */
      function quux () {

      }
      `,
    },
    {
      code: `
      /**
       * @internal {someType}
       */
      function quux () {

      }
      `,
      errors: [
        {
          line: 3,
          message: '@internal should be empty.',
        },
      ],
      output: `
      /**
       * @internal
       */
      function quux () {

      }
      `,
    },
    {
      code: `
      /**
       * @private {someType}
       */
      function quux () {

      }
      `,
      errors: [
        {
          line: 3,
          message: '@private should be empty.',
        },
      ],
      output: `
      /**
       * @private
       */
      function quux () {

      }
      `,
      settings: {
        jsdoc: {
          ignorePrivate: true,
        },
      },
    },
    {
      code: `
        /** @async {Promise<void>} */
        async function quux () {}
      `,
      errors: [
        {
          line: 2,
          message: '@async should be empty.',
        },
      ],
      output: `
        /** @async */
        async function quux () {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @async {Promise<void>} */
        async function quux () {}
      `,
      errors: [
        {
          line: 4,
          message: '@async should be empty.',
        },
      ],
      output: `
        /**
         * Desc.
         * @async */
        async function quux () {}
      `,
    },
    {
      code: `
        /**
         * @public
         * The element tree.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: '@public should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @internal
         * {@link Foo} bar
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: '@internal should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @internal {Foo}
         * bar
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: '@internal should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @internal extra text
         * on two lines
         * @async extra text
         */
        async function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: '@internal should be empty.',
        },
        {
          line: 5,
          message: '@async should be empty.',
        },
      ],
      output: `
        /**
         * @internal extra text
         * on two lines
         * @async
         */
        async function quux () {}
      `,
    },
    {
      code: `
        /** @private A */
        const a = "a";
      `,
      errors: [
        {
          line: 2,
          message: '@private should be empty.',
        },
      ],
      output: `
        /** @private */
        const a = "a";
      `,
    },
    {
      code: `
        class Foo {
          /** @readonly @type {Set<string>} */
          names = new Set();
        }
      `,
      errors: [
        {
          line: 3,
          message: '@readonly should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        class Foo {
          /**
           * @private @type {Set<string>}
           */
          names = new Set();
        }
      `,
      errors: [
        {
          line: 4,
          message: '@private should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        class Foo {
          /** @private The names. @type {Set<string>} */
          names = new Set();
        }
      `,
      errors: [
        {
          line: 3,
          message: '@private should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        class Foo {
          /** @private {Set<string>} @readonly */
          names = new Set();
        }
      `,
      errors: [
        {
          line: 3,
          message: '@private should be empty.',
        },
      ],
      output: null,
    },
    {
      code: `
        /** @private See {@link Foo} or mail foo@example.com */
        const a = "a";
      `,
      errors: [
        {
          line: 2,
          message: '@private should be empty.',
        },
      ],
      output: `
        /** @private */
        const a = "a";
      `,
    },
  ],
  valid: [
    {
      code: `
          /**
           * @abstract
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
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @param aName
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @abstract
           * @inheritdoc
           * @async
           */
          function quux () {

          }
      `,
    },
    {
      code: `
      /**
       * @private {someType}
       */
      function quux () {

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
       * @private
       */
      function quux () {

      }
      `,
    },
    {
      code: `
      /**
       * @internal
       */
      function quux () {

      }
      `,
    },
    {
      code: `
      /**
       * Create an array.
       *
       * @private
       *
       * @param {string[]} [elem] - Elements to make an array of.
       * @param {boolean} [clone] - Optionally clone nodes.
       * @returns {string[]} The array of nodes.
       */
      function quux () {}
      `,
    },
    {
      code: `
      /** Application boot function.
        @async
        @private **/
      function quux () {}
      `,
    },
  ],
});
