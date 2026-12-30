export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * Pairs two values.
         * @typeParam K - The key type.
         * @param key - The key.
         * @param value - The value.
         * @returns The pair.
         */
        function pair (key, value) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Pairs two values.
         * @typeParam K     - The key type.
         * @param     key   - The key.
         * @param     value - The value.
         * @returns         The pair.
         */
        function pair (key, value) {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @param opts The options, for example:
         * \`\`\`js
         * {
         *   retries: 3,
         * }
         * \`\`\`
         *   and more.
         */
        function quux (opts) {}
      `,
      errors: [
        {
          line: 10,
          message: 'Expected wrap indent',
        },
      ],
      output: `
        /**
         * Desc.
         * @param opts The options, for example:
         * \`\`\`js
         * {
         *   retries: 3,
         * }
         * \`\`\`
         * and more.
         */
        function quux (opts) {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * @param {string} lorem Description.
         * @param {int} sit */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * @param {string} lorem Description.
         * @param {int}    sit */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * @param {string} lorem Description.
         * @returns {string} */
        const fn = ( lorem ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * @param   {string} lorem Description.
         * @returns {string} */
        const fn = ( lorem ) => {}
      `,
    },
    /* eslint-disable @stylistic/no-tabs */
    {
      code: `
				/**
				 * With tabs.
				 *
				 * @param {string} lorem Description.
				 * @param {int} sit Description multi words.
				 */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
				/**
				 * With tabs.
				 *
				 * @param {string} lorem Description.
				 * @param {int}    sit   Description multi words.
				 */
        const fn = ( lorem, sit ) => {}
      `,
    },
    /* eslint-enable @stylistic/no-tabs */
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int} sit - Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int}    sit   - Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param  {string} lorem Description.
         *  @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param  {string} lorem Description.
          * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param  {string} lorem Description.
         * @param  {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @template  {string} Arg Description.
         * @param     {Arg}    arg Description
         */
        function hello(arg) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @template {string} Arg Description.
         * @param    {Arg}    arg Description
         */
        function hello(arg) {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi words.
         */
        function fn( lorem, sit ) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        function fn( lorem, sit ) {}
      `,
    },
    {
      code: `
        const object = {
          /**
           * Function description.
           *
           * @param {string} lorem Description.
           * @param {int} sit Description multi words.
           */
          fn( lorem, sit ) {}
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        const object = {
          /**
           * Function description.
           *
           * @param {string} lorem Description.
           * @param {int}    sit   Description multi words.
           */
          fn( lorem, sit ) {}
        }
      `,
    },
    {
      code: `
        class ClassName {
          /**
           * Function description.
           *
           * @param {string} lorem Description.
           * @param {int} sit Description multi words.
           */
          fn( lorem, sit ) {}
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        class ClassName {
          /**
           * Function description.
           *
           * @param {string} lorem Description.
           * @param {int}    sit   Description multi words.
           */
          fn( lorem, sit ) {}
        }
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @arg {string} lorem Description.
         * @arg {int} sit Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @arg {string} lorem Description.
         * @arg {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * @namespace
         * @property {object} defaults Description.
         * @property {int} defaults.lorem Description multi words.
         */
        const config = {
            defaults: {
                lorem: 1
            }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * @namespace
         * @property {object} defaults       Description.
         * @property {int}    defaults.lorem Description multi words.
         */
        const config = {
            defaults: {
                lorem: 1
            }
        }
      `,
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {string} lorem Description.
         * @property {int} sit Description multi words.
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {string} lorem Description.
         * @property {int}    sit   Description multi words.
         */
      `,
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {{a: number, b: string, c}} lorem Description.
         * @property {Object.<string, Class>} sit Description multi words.
         * @property {Object.<string, Class>} amet Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>} dolor
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {{a: number, b: string, c}} lorem Description.
         * @property {Object.<string, Class>}    sit   Description multi words.
         * @property {Object.<string, Class>}    amet  Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>}    dolor
         */
      `,
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {{a: number, b: string, c}} lorem Description.
         * @property {Object.<string, Class>} sit Description multi words.
         * @property {Object.<string, Class>} amet Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>} dolor
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          tags: [
            'typedef', 'property',
          ],
        },
      ],
      output: `
        /**
         * My object.
         *
         * @typedef  {Object}                    MyObject
         *
         * @property {{a: number, b: string, c}} lorem    Description.
         * @property {Object.<string, Class>}    sit      Description multi words.
         * @property {Object.<string, Class>}    amet     Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>}    dolor
         */
      `,
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {{a: number, b: string, c}} lorem Description.
         * @property {Object.<string, Class>} sit Description multi words.
         * @property {Object.<string, Class>} amet Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>} dolor
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          tags: [
            '-any',
          ],
        },
      ],
      output: `
        /**
         * My object.
         *
         * @typedef  {Object}                    MyObject
         *
         * @property {{a: number, b: string, c}} lorem    Description.
         * @property {Object.<string, Class>}    sit      Description multi words.
         * @property {Object.<string, Class>}    amet     Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>}    dolor
         */
      `,
    },
    {
      code: `
        /**
         * My function.
         *
         * @param {string} lorem  Description.
         * @param {int}    sit    Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 5,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param {int}    sit    Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param   {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param   {int}    sit
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param {int} sit
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param   {int}    sit
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      output: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param {int} sit
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi
           line without *.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi
                                 line without *.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param   {int}    sit
         *
         * @return  {string}  Return description
         *    with multi line, but don't touch.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          tags: [
            'param',
          ],
        },
      ],
      output: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param {int}    sit
         *
         * @return  {string}  Return description
         *    with multi line, but don't touch.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Only return doc.
         *
         * @return {boolean}  Return description.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Only return doc.
         *
         * @return {boolean} Return description.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param  {object}  options  Options object for each OS.
       * @return {boolean}          True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      errors: [
        {
          line: 5,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @return {boolean}          True = success, false = failed to create the icon
       */
       function quux () {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @return {boolean}          True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @return {boolean} True = success, false = failed to create the icon
       */
       function quux () {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @return  True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @return True = success, false = failed to create the icon
       */
       function quux () {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param  options Options object for each OS.
       * @return True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      errors: [
        {
          line: 5,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param options Options object for each OS.
       * @return True = success, false = failed to create the icon
       */
       function quux () {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @param {object} other Other.
       * @return  True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      errors: [
        {
          line: 7,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          tags: [
            'param', 'return',
          ],
        },
      ],
      output: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @param {object} other Other.
       * @return True = success, false = failed to create the icon
       */
       function quux () {}
      `,
    },
    {
      code: `
      /**
       * Returns the value stored in the process.env for a given
       * environment variable.
       *
       * @param  {string} withPercents    '%USERNAME%'
       * @param  {string} withoutPercents 'USERNAME'
       * @return {string}                 'bob' || '%USERNAME%'
       */
      function quux () {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
        {
          line: 7,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
        {
          line: 8,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
      /**
       * Returns the value stored in the process.env for a given
       * environment variable.
       *
       * @param {string} withPercents '%USERNAME%'
       * @param  {string} withoutPercents 'USERNAME'
       * @return {string}                 'bob' || '%USERNAME%'
       */
      function quux () {}
      `,
    },
    {
      code: `
      /**
       * Function description
       *           description with post delimiter.
       *
       * @param {string} lorem Description.
       * @param {int}    sit   Description multi words.
       */
      const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
      /**
       * Function description
       * description with post delimiter.
       *
       * @param {string} lorem Description.
       * @param {int}    sit   Description multi words.
       */
      const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param  {string} lorem Description.
       * @param  {int}    sit   Description multi words.
       *
       * @return {string}       Return description.
       */
      const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          customSpacings: {
            postDelimiter: 2,
            postTag: 3,
            postType: 2,
          },
        },
      ],
      output: `
      /**
       * Function description.
       *
       *  @param    {string}  lorem Description.
       *  @param    {int}     sit   Description multi words.
       *
       *  @return   {string}        Return description.
       */
      const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param  {string} lorem Description.
       * @param  {int}    sit   Description multi words.
       *
       * @return {string}       Return description.
       */
      const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          customSpacings: {
            postName: 3,
          },
        },
      ],
      output: `
      /**
       * Function description.
       *
       * @param  {string} lorem   Description.
       * @param  {int}    sit     Description multi words.
       *
       * @return {string}         Return description.
       */
      const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * Function description.
       *
       *  @param   {string}  lorem Description.
       * @param {int} sit Description multi words.
       */
      const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          customSpacings: {
            postDelimiter: 2,
            postTag: 3,
            postType: 2,
          },
        },
      ],
      output: `
      /**
       * Function description.
       *
       *  @param   {string}  lorem Description.
       *  @param   {int}  sit Description multi words.
       */
      const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * @param {string}lorem  Description.
       */
      const fn = ( lorem ) => {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      output: `
      /**
       * @param {string} lorem Description.
       */
      const fn = ( lorem ) => {}
      `,
    },
    {
      code: `
      /**
       * @returns  {string}Return description.
       */
      const fn = () => {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      output: `
      /**
       * @returns {string} Return description.
       */
      const fn = () => {}
      `,
    },
    {
      code: `
      /**
       * @see  lorem
       */
      const fn = () => {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          tags: [
            'see',
          ],
        },
      ],
      output: `
      /**
       * @see lorem
       */
      const fn = () => {}
      `,
    },
    {
      code: `
      /**
       * @param lorem Description.
       */
      const fn = ( lorem ) => {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          customSpacings: {
            postTag: 3,
          },
        },
      ],
      output: `
      /**
       * @param   lorem Description.
       */
      const fn = ( lorem ) => {}
      `,
    },
    {
      code: `
      /**
       * @param  lorem Description.
       */
      const fn = ( lorem ) => {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          customSpacings: {
            postType: 2,
          },
        },
      ],
      output: `
      /**
       * @param lorem Description.
       */
      const fn = ( lorem ) => {}
      `,
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param {string} lorem   Description.
       * @param {int} sit Description multi words.
       */
      const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          customSpacings: {
            postName: 3,
          },
        },
      ],
      output: `
      /**
       * Function description.
       *
       * @param {string} lorem   Description.
       * @param {int} sit   Description multi words.
       */
      const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `\r
        /**\r
         * Function description.\r
         *\r
         * @param {string} lorem Description.\r
         * @param {int} sit Description multi words.\r
         * @param {string} sth   Multi\r
         *                       line description.\r
         */\r
        const fn = ( lorem, sit ) => {}\r
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `\r
        /**\r
         * Function description.\r
         *\r
         * @param {string} lorem Description.\r
         * @param {int}    sit   Description multi words.\r
         * @param {string} sth   Multi\r
         *                       line description.\r
         */\r
        const fn = ( lorem, sit ) => {}\r
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi
         *   line with asterisks.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi
         *                       line with asterisks.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int}    sit   -   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int} sit - Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int}    sit   -   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
        {
          customSpacings: {
            postHyphen: 2,
          },
        },
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int} sit -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int} sit -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 5,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
        {
          customSpacings: {
            postHyphen: 2,
          },
        },
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int} sit -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int}    sit   -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          customSpacings: {
            postHyphen: 2,
          },
        },
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int}    sit   -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int}    sit   -   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always', {
          customSpacings: {
            postHyphen: 2,
          },
        },
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int}    sit   -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param   {string} lorem -  Description.
         * @param {int} sit -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 5,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          customSpacings: {
            postHyphen: 2,
          },
        },
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem -  Description.
         * @param {int} sit -  Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * @param {string} lorem Description
         * with multiple lines.
         */
        function quux () {
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Expected wrap indent',
        },
      ],
      options: [
        'any',
        {
          wrapIndent: '  ',
        },
      ],
      output: `
        /**
         * @param {string} lorem Description
         *   with multiple lines.
         */
        function quux () {
        }
      `,
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi
         * line with asterisks.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
      output: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi
         *                         line with asterisks.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param   {int}    sit   Description multiple
         * lines.
         */
        const fn = ( lorem, sit ) => {}
      `,
      errors: [
        {
          line: 6,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
      output: `
        /**
         * My function.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multiple
         * lines.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * @property {boolean} tls_verify_client_certificate - Whether our API should
       *   enable TLS client authentication
       */
      function quux () {}
      `,
      errors: [
        {
          line: 4,
          message: 'Expected wrap indent',
        },
      ],
      options: [
        'never',
        {
          wrapIndent: '   ',
        },
      ],
      output: `
      /**
       * @property {boolean} tls_verify_client_certificate - Whether our API should
       *    enable TLS client authentication
       */
      function quux () {}
      `,
    },
    {
      code: `
      /**
       * @property {boolean} tls_verify_client_certificate - Whether our API should
       *   enable TLS client authentication
       */
      function quux () {}
      `,
      errors: [
        {
          line: 4,
          message: 'Expected wrap indent',
        },
      ],
      options: [
        'never',
        {
          wrapIndent: '',
        },
      ],
      output: `
      /**
       * @property {boolean} tls_verify_client_certificate - Whether our API should
       * enable TLS client authentication
       */
      function quux () {}
      `,
    },
    {
      code: `
        /**
         * @typedef   {object} CustomType
         * @property {string} property
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          tags: [
            'typedef', 'property',
          ],
        },
      ],
      output: `
        /**
         * @typedef {object} CustomType
         * @property {string} property
         */
      `,
    },
    {
      code: `
        /**
         * @typedef   {object} CustomType
         * @property {string} property
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Expected JSDoc block lines to not be aligned.',
        },
      ],
      options: [
        'never', {
          tags: [
            '-any',
          ],
        },
      ],
      output: `
        /**
         * @typedef {object} CustomType
         * @property {string} property
         */
      `,
    },
    {
      code: `
        /**
         * @param {string} lorem Description:
           with multiple lines.
         * - One
         *   - Two
         */
        function quux (lorem) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * @param {string} lorem Description:
                                 with multiple lines.
         *                       - One
         *                         - Two
         */
        function quux (lorem) {}
      `,
    },
    {
      code: `
        /**
         * @param {string} lorem Description:
           with multiple lines.
           - One
         */
        function quux (lorem) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * @param {string} lorem Description:
                                 with multiple lines.
                                 - One
         */
        function quux (lorem) {}
      `,
    },
    {
      code: `
        /**
         * @param {{a: Item,
         *   b: number}} obj The obj
         * @param   {string[]} foo The foo
         */
        function quux (obj, foo) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
      output: `
        /**
         * @param {{a: Item,
         *   b: number}} obj The obj
         * @param {string[]}    foo The foo
         */
        function quux (obj, foo) {}
      `,
    },
    {
      code: `
        /**
         * Formats a value.
         *
         * \`\`\`js
         * if (a) {
         *   b();
         * }
         * \`\`\`
         * @param {number} value The value.
         * @returns {string} The text.
         */
        function format (value) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected JSDoc block lines to be aligned.',
        },
      ],
      options: [
        'always',
      ],
      output: `
        /**
         * Formats a value.
         *
         * \`\`\`js
         * if (a) {
         *   b();
         * }
         * \`\`\`
         * @param   {number} value The value.
         * @returns {string}       The text.
         */
        function format (value) {}
      `,
    },
    {
      code: `
        /**
         * @param {{a: string,
         *   b: number}} obj - The obj
         *     with more text
         */
        function quux (obj) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Expected wrap indent',
        },
      ],
      options: [
        'never',
      ],
      output: `
        /**
         * @param {{a: string,
         *   b: number}} obj - The obj
         * with more text
         */
        function quux (obj) {}
      `,
    },
    {
      code: `
        /**
         * @param {Function} fn - \`\`\`fn()\`\`\` is called
         *     with more text
         */
        function quux (fn) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Expected wrap indent',
        },
      ],
      options: [
        'never',
      ],
      output: `
        /**
         * @param {Function} fn - \`\`\`fn()\`\`\` is called
         * with more text
         */
        function quux (fn) {}
      `,
    },
  ],
  valid: [
    {
      code: `
        /**
         * @param {object} obj - \`\`\`js
         *     if (obj) {
         *       run(obj);
         *     }
         * \`\`\`
         */
        function quux (obj) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @param {object} obj - \`\`\`js
         *     if (obj) {
         *       run(obj);
         *     }
         * \`\`\`
         */
        function quux (obj) {}
      `,
      options: [
        'never',
      ],
    },
    {
      code: `
        /**
         * @param {{a: string,
         *   b: number}} obj - \`\`\`js
         *     if (obj) {
         *       run(obj);
         *     }
         * \`\`\`
         */
        function quux (obj) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @param {{a: string,
         *   b: number}} obj - \`\`\`js
         *     if (obj) {
         *       run(obj);
         *     }
         * \`\`\`
         */
        function quux (obj) {}
      `,
      options: [
        'never',
      ],
    },
    {
      code: `
        /**
         * @typedef {object} CustomType
         * @property {string} property
         */
      `,
      options: [
        'never', {
          tags: [
            'typedef', 'property',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @typedef {object} CustomType
         * @property {string} property
         */
      `,
      options: [
        'never', {
          tags: [
            '-any',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    /* eslint-disable @stylistic/no-tabs */
    {
      code: `
				/**
				 * With tabs.
				 *
				 * @param {string} lorem Description.
				 * @param {int}    sit   Description multi words.
				 */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    /* eslint-enable @stylistic/no-tabs */
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem - Description.
         * @param {int}    sit   - Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @param {string} lorem Description.
         * @param {int}    sit
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @param {int}    sit
         * @param {string} lorem Description.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * No params.
         */
        const fn = () => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        function fn( lorem, sit ) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        const object = {
          /**
           * Function description.
           *
           * @param {string} lorem Description.
           * @param {int}    sit   Description multi words.
           */
          fn( lorem, sit ) {},
        }
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        class ClassName {
          /**
           * Function description.
           *
           * @param {string} lorem Description.
           * @param {int}    sit   Description multi words.
           */
          fn( lorem, sit ) {}
        }
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * Function description.
         *
         * @arg {string} lorem Description.
         * @arg {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @namespace
         * @property {object} defaults       Description.
         * @property {int}    defaults.lorem Description multi words.
         */
        const config = {
            defaults: {
                lorem: 1
            }
        }
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {string} lorem Description.
         * @property {int}    sit   Description multi words.
         */
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef {Object} MyObject
         *
         * @property {{a: number, b: string, c}} lorem Description.
         * @property {Object.<string, Class>}    sit   Description multi words.
         * @property {Object.<string, Class>}    amet  Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>}    dolor
         */
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef  {Object}                    MyObject
         *
         * @property {{a: number, b: string, c}} lorem    Description.
         * @property {Object.<string, Class>}    sit      Description multi words.
         * @property {Object.<string, Class>}    amet     Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>}    dolor
         */
      `,
      options: [
        'always', {
          tags: [
            'typedef', 'property',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * My object.
         *
         * @typedef  {Object}                    MyObject
         *
         * @property {{a: number, b: string, c}} lorem    Description.
         * @property {Object.<string, Class>}    sit      Description multi words.
         * @property {Object.<string, Class>}    amet     Description} weird {multi} {{words}}.
         * @property {Object.<string, Class>}    dolor
         */
      `,
      options: [
        'always', {
          tags: [
            '-any',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * My object.
         *
         * @template                             T
         * @template                             W,X,Y,Z
         * @template {string}                    K               - K must be a string or string literal
         * @template {{ serious(): string }}     Seriousalizable - must have a serious method
         *
         * @param    {{a: number, b: string, c}} lorem           Description.
         */
      `,
      options: [
        'always', {
          tags: [
            'template', 'param',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Desc.
         * @param opts The options, for example:
         * \`\`\`js
         * {
         *   retries: 3,
         * }
         * \`\`\`
         */
        function quux (opts) {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @example
         * if (a) {
         *   b();
         * }
         */
        function quux () {}
      `,
      options: [
        'never',
        {
          tags: [
            '-any',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Desc.
         * @param opts The options, for example:
         * \`\`\`js
         * {
         *   retries: 3,
         * }
         * \`\`\`
         */
        function quux (opts) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * Formats a value.
         *
         * \`\`\`js
         * if (a) {
         *   b();
         * }
         * \`\`\`
         * @param {number} value The value.
         */
        function format (value) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * Desc.
         * @example
         * if (a) {
         *   b();
         * }
         */
        function quux () {}
      `,
      options: [
        'always',
        {
          tags: [
            '-any',
          ],
        },
      ],
    },
    {
      code: `
        /** @param {number} lorem */
        const fn = ( lorem ) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param  {object}  options Options object for each OS.
       * @return {boolean}         True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param  {object}  options Options object for each OS.
       * @return {boolean}
       */
       function quux () {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Only return doc.
       *
       * @return {boolean} Return description.
       */
       function quux () {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * Not validating without option.
         *
         * @param {string} lorem Description.
         * @param {int} sit Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @return {boolean} True = success, false = failed to create the icon
       */
      function quux (options) {}
      `,
    },
    {
      code: `
      /**
       * Creates OS based shortcuts for files, folders, and applications.
       *
       * @param {object} options Options object for each OS.
       * @param {object} other Other.
       * @return  True = success, false = failed to create the icon
       */
       function quux () {}
      `,
      options: [
        'never', {
          tags: [
            'param',
          ],
        },
      ],
    },
    {
      code: `
      /**
       * @param parameter Description.
       */
      function func(parameter){

      }
      `,
    },
    {
      code: `
        /**
         * Function description
         *           description with post delimiter.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description multi words.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always', {
          preserveMainDescriptionPostDelimiter: true,
        },
      ],
    },
    {
      code: `
        /**
         * Function description.
         *
         *  @param    {string}  lorem Description.
         *  @param    {int}     sit   Description multi words.
         *
         *  @return   {string}        Return description.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always', {
          customSpacings: {
            postDelimiter: 2,
            postTag: 3,
            postType: 2,
          },
        },
      ],
    },
    {
      code: `
        /**
         * Function description.
         *
         *  @param   {string}  lorem Description.
         *  @param   {int}  sit Description multi words.
         *
         *  @return   {string}  Return description.
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'never', {
          customSpacings: {
            postDelimiter: 2,
            postTag: 3,
            postType: 2,
          },
        },
      ],
    },
    {
      code: `
        /**
         * @param {{
         *        ids: number[]
         *        }}            params
         */
        const fn = ({ids}) => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `\r
        /**\r
         * Function description.\r
         *\r
         * @param {string} lorem Description.\r
         * @param {int}    sit   Description multi words.\r
         * @param {string} sth   Multi\r
         *                       line description.\r
         */\r
        const fn = ( lorem, sit ) => {}\r
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param lorem Description.
       * @param sit   Description multi words.
       */
      const fn = ( lorem, sit ) => {};

      /**
       * Function description.
       *
       * @return Return description.
       */
      const fn2 = () => {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param lorem Description.
       * @param sit   Description multi words.
       * @return      Return description.
       */
      const fn = ( lorem, sit ) => {};

      /**
       * Function description.
       *
       * @param lorem Description.
       * @param sit   Description multi words.
       * @returns     Return description.
       */
      const fn2 = ( lorem, sit ) => {};

      /**
       * Function description.
       *
       * @param a Description.
       * @param b Description multi words.
       * @returns Return description.
       */
      const fn3 = ( a, b ) => {};
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @argument lorem Description.
       * @return         Return description.
       */
      const fn = ( lorem ) => {};

      /**
       * Function description.
       *
       * @argument lorem Description.
       * @returns        Return description.
       */
      const fn2 = ( lorem ) => {};
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @arg a   Description.
       * @returns Return description.
       */
      const fn = ( a ) => {};
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @arg   lorem Description.
       * @param sit   Return description.
       */
      const fn = ( lorem, sit ) => {};
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @arg      a Description.
       * @argument b Second description.
       * @returns    Return description.
       */
      const fn = ( a, b ) => {};
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @param {string} lorem Description
         *   with multiple lines.
         */
        function quux () {
        }
      `,
      options: [
        'any',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {string} lorem Description
         *   with multiple lines.
         */
        function quux () {
        }
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param {string} lorem Description.
       * @param {int}    sit   Description multi
       *                         line with asterisks.
       */
      const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
      /**
       * Function description.
       *
       * @param {string} lorem Description.
       * @param {int}    sit   Description multi
       *                         line with
       *                         asterisks.
       */
      const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {
         *   string | number
         * } lorem Description
         *   with multiple lines.
         */
        function quux () {
        }
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
      /**
       * @param {string|string[]|TemplateResult|TemplateResult[]} event.detail.description -
       *    Notification description
       */
      function quux () {}
      `,
      options: [
        'never',
        {
          wrapIndent: '   ',
        },
      ],
    },
    {
      code: `
      /**
       * Returns cached value of negative scale of the world transform.
       *
       * @returns {number} -1 if world transform has negative scale, 1 otherwise.
       */
      `,
      options: [
        'never',
      ],
    },
    {
      code: `
        /**
         * @param {string} lorem Description
         *   with multiple lines preserving existing indentation when wrapIndent is disabled.
         */
        function quux () {
        }
      `,
      options: [
        'any',
        {
          disableWrapIndent: true,
        },
      ],
    },
    {
      code: `
        /**
         * Function description with disableWrapIndent true, but wrapIndent defined.
         * Preserves existing indentation regardless of wrapIndent value.
         *
         * @param {string} lorem Description
         *   with multiple lines.
         */
        const fn = ( lorem ) => {}
      `,
      options: [
        'any',
        {
          disableWrapIndent: true,
          wrapIndent: '  ',
        },
      ],
    },
    // List indentation tests - should preserve nested list structure
    {
      code: `
        /**
         * @return {Promise} A promise.
         *   - On success, resolves.
         *   - On error, rejects with details:
         *     - When aborted, textStatus is "abort".
         *     - On timeout, textStatus is "timeout".
         */
        function test() {}
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {string} lorem Description with list:
         *   - First item
         *   - Second item
         *     - Nested item
         *     - Another nested item
         */
        function test() {}
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @return {Promise} A promise.
         *   1. First step
         *   2. Second step with continuation
         *      on another line
         *   3. Third step
         */
        function test() {}
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {Object} options Configuration options.
         *   * First option
         *   * Second option with details:
         *     * Nested detail
         *     * Another detail
         */
        function test() {}
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    // Test cases for "always" mode with list indentation
    {
      code: `
        /**
         * @param {string} param Description with list:
         *                         - Item 1
         *                           - Nested item
         */
        function test(param) {}
      `,
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * Function description.
         *
         * @param {string} lorem Description.
         * @param {int}    sit   Description with list:
         *                         - First item
         *                         - Second item
         *                           - Nested item
         */
        const fn = ( lorem, sit ) => {}
      `,
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @return {Promise} A promise.
         *                     - On success, resolves.
         *                     - On error, rejects with details:
         *                       - When aborted, status is "abort".
         *                       - On timeout, status is "timeout".
         */
        function test() {}
      `,
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a: string,
         *   b: number}} obj The obj
         */
        function quux (obj) {}
      `,
      options: [
        'always',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
          @param {string} lorem Description
            with multiple lines.
        */
        function quux (lorem) {}
      `,
      options: [
        'any',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {string} lorem Description
           with multiple lines.
         */
        function quux (lorem) {}
      `,
      options: [
        'never',
        {
          wrapIndent: '  ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a: string,
         *   b: number}} obj - The obj
         *                          with more text
         * @param {string}      str The str
         */
        function quux (obj, str) {}
      `,
      options: [
        'always',
      ],
    },
    {
      code: `
        /**
         * @param {{a: string,
         *   b: number}} obj - The obj:
         *                          - One
         *                            - Two
         */
        function quux (obj) {}
      `,
      options: [
        'always',
      ],
    },
  ],
});
