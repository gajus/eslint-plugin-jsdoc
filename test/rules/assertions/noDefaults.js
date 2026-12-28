export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
          /**
           * @param {number} [foo="7"]
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Defaults are not permitted on @param.',
        },
      ],
      output: `
          /**
           * @param {number} [foo]
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
      class Test {
          /**
           * @param {number} [foo="7"]
           */
          quux (foo) {

          }
      }
      `,
      errors: [
        {
          line: 4,
          message: 'Defaults are not permitted on @param.',
        },
      ],
      output: `
      class Test {
          /**
           * @param {number} [foo]
           */
          quux (foo) {

          }
      }
      `,
    },
    {
      code: `
          /**
           * @param {number} [foo="7"]
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Optional param names are not permitted on @param.',
        },
      ],
      options: [
        {
          noOptionalParamNames: true,
        },
      ],
      output: `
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
           * @arg {number} [foo="7"]
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Defaults are not permitted on @arg.',
        },
      ],
      output: `
          /**
           * @arg {number} [foo]
           */
          function quux (foo) {

          }
      `,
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
           * @param {number} [foo="7"]
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Defaults are not permitted on @param.',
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
           * @param {number} [foo]
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @function
           * @param {number} [foo="7"]
           */
      `,
      errors: [
        {
          line: 4,
          message: 'Defaults are not permitted on @param.',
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
           * @param {number} [foo]
           */
      `,
    },
    {
      code: `
          /**
           * @callback
           * @param {number} [foo="7"]
           */
      `,
      errors: [
        {
          line: 4,
          message: 'Defaults are not permitted on @param.',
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
           * @param {number} [foo]
           */
      `,
    },
    {
      code: `
          /**
           * @default 0
           *
           * Rendering is disabled when the value is zero.
           */
          function render () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @default.',
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @defaultvalue
           *   3
           *
           * Only network errors are retried.
           * @returns {number} The retry count.
           */
          function retries () { return 3; }
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @defaultvalue.',
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @default {
           *   retries: 3
           * }
           */
          function request () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @default.',
        },
      ],
      output: `
          /**
           * @default
           */
          function request () {}
      `,
    },
    {
      code: `
          /**
           * @defaultvalue
           *   3
           *
           * @returns {number} The retry count.
           */
          function retries () { return 3; }
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @defaultvalue.',
        },
      ],
      output: `
          /**
           * @defaultvalue
           *
           * @returns {number} The retry count.
           */
          function retries () { return 3; }
      `,
    },
    {
      code: `
          /**
           * @default
           *   true */
          function enabled () { return true; }
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @default.',
        },
      ],
      output: `
          /**
           * @default
           */
          function enabled () { return true; }
      `,
    },
    {
      code: `
          /**
           * @default {}
           */
          const a = {};
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @default.',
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
           * @default
           */
          const a = {};
      `,
    },
    {
      code: `
          /**
           * @defaultvalue {}
           */
          const a = {};
      `,
      errors: [
        {
          line: 3,
          message: 'Default values are not permitted on @defaultvalue.',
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
           * @defaultvalue
           */
          const a = {};
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            default: 'defaultvalue',
          },
        },
      },
    },
    {
      code: `
          class Filter {
            /**
             * @param {number} [value=1]
             */
            set level (value = 1) {
              this._level = value;
            }
          }
      `,
      errors: [
        {
          line: 4,
          message: 'Defaults are not permitted on @param.',
        },
      ],
      output: `
          class Filter {
            /**
             * @param {number} [value]
             */
            set level (value = 1) {
              this._level = value;
            }
          }
      `,
    },
    {
      code: `
          /**
           * Creates the store.
           * @param {{
           *   a: string,
           *   b: number
           * }} [opts={}] The options.
           */
          function create (opts = {}) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Defaults are not permitted on @param.',
        },
      ],
      output: `
          /**
           * Creates the store.
           * @param {{
           *   a: string,
           *   b: number
           * }} [opts] The options.
           */
          function create (opts = {}) {}
      `,
    },
    {
      code: `
          /**
           * Creates the store.
           * @param {{
           *   a: string,
           *   b: number
           * }} [opts={}] The options.
           */
          function create (opts = {}) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Optional param names are not permitted on @param.',
        },
      ],
      options: [
        {
          noOptionalParamNames: true,
        },
      ],
      output: `
          /**
           * Creates the store.
           * @param {{
           *   a: string,
           *   b: number
           * }} opts The options.
           */
          function create (opts = {}) {}
      `,
    },
  ],
  valid: [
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
           * @param {number} foo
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
          /**
           * @param {number} foo
           */
          function quux (foo) {

          }
      `,
      options: [
        {
          noOptionalParamNames: true,
        },
      ],
    },
    {
      code: `
          /**
           * @defaultvalue
           *
           * @returns {number} The retry count.
           */
          function retries () { return 3; }
      `,
    },
    {
      code: `
          /**
           * @default
           */
          const a = {};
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
          class Filter {
            /**
             * The blend mode of the filter.
             * @default "normal"
             */
            get blendMode () {
              return this._blendMode;
            }

            /**
             * Whether to repeat edge pixels.
             * @default false
             */
            set repeatEdgePixels (value) {
              this._repeat = value;
            }
          }
      `,
    },
    {
      code: `
          const view = {
            /**
             * The zoom level.
             * @defaultvalue 1
             */
            get zoom () {
              return this._zoom;
            },
          };
      `,
    },
    {
      code: `
          class Filter {
            /**
             * The blend mode of the filter.
             * @default "normal"
             */
            get blendMode () {
              return this._blendMode;
            }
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
  ],
});
