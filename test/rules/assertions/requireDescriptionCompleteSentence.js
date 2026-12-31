export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * @param   {string} foo the foo.
         * @returns {string} The bar.
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * @param   {string} foo The foo.
         * @returns {string} The bar.
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @template       T   The type.
         * @param    {T}   foo - The foo
         * @returns  {Bar}     The bar.
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * @template       T   The type.
         * @param    {T}   foo - The foo.
         * @returns  {Bar}     The bar.
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo} of the instance
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * @returns {@link Foo} of the instance.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo} of the instance. it is new.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * @returns {@link Foo} of the instance. It is new.
         */
        function quux () {}
      `,
    },
    {
      code: '/**\r\n * Formats.\r\n * @param {{\r\n *   x: number,\r\n *   y: number,\r\n * }} point The point.\r\n * @returns {string} text\r\n */\r\nfunction format (point) {}\r\n',
      errors: [
        {
          line: 7,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 7,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          newlineBeforeCapsAssumesBadSentenceEnd: true,
        },
      ],
      output: '/**\r\n * Formats.\r\n * @param {{\r\n *   x: number,\r\n *   y: number,\r\n * }} point The point.\r\n * @returns {string} Text.\r\n */\r\nfunction format (point) {}\r\n',
    },
    {
      code: '/**\r\n * Loads the data.\r\n * @param {string} url The address.\r\n *\r\n * Must be absolute\r\n */\r\nfunction load (url) {}\r\n',
      errors: [
        {
          line: 5,
          message: 'Sentences must end with a period.',
        },
      ],
      output: '/**\r\n * Loads the data.\r\n * @param {string} url The address.\r\n *\r\n * Must be absolute.\r\n */\r\nfunction load (url) {}\r\n',
    },
    {
      code: `
        /**
         * Loads the data.
         * @param {string} url The address of
         *   the server. it must be absolute.
         */
        function load (url) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Loads the data.
         * @param {string} url The address of
         *   the server. It must be absolute.
         */
        function load (url) {}
      `,
    },
    {
      code: `
        /**
         * Loads the data.
         * @param {string} url The address.
         *
         * must be absolute.
         * @returns {void}
         */
        function load (url) {}
      `,
      errors: [
        {
          line: 6,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Loads the data.
         * @param {string} url The address.
         *
         * Must be absolute.
         * @returns {void}
         */
        function load (url) {}
      `,
    },
    {
      code: `
        /**
         * Supported values:
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
    },
    {
      code: `
          /**
           * foo.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * foo?
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Foo?
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @description foo.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * @description Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo)
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Foo).
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * \`foo\` is a variable
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * \`foo\` is a variable.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * foo.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Foo.
           *
           * Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * тест.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Тест.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo
           *
           * @param x
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Foo.
           *
           * @param x
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo
           * Bar.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'A line of text is started with an uppercase character, but the preceding line does not end the sentence.',
        },
      ],
      options: [
        {
          newlineBeforeCapsAssumesBadSentenceEnd: true,
        },
      ],
    },
    {
      code: `
          /**
           * Foo.
           *
           * @param foo foo.
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Foo.
           *
           * @param foo Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * @param foo bar
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 5,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Foo.
           *
           * @param foo Bar.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * {@see Foo.bar} buz
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * {@see Foo.bar} buz.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * @returns {number} foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 5,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Foo.
           *
           * @returns {number} Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * @returns foo.
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Foo.
           *
           * @returns Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * lorem ipsum dolor sit amet, consectetur adipiscing elit. pellentesque elit diam,
           * iaculis eu dignissim sed, ultrices sed nisi. nulla at ligula auctor, consectetur neque sed,
           * tincidunt nibh. vivamus sit amet vulputate ligula. vivamus interdum elementum nisl,
           * vitae rutrum tortor semper ut. morbi porta ante vitae dictum fermentum.
           * proin ut nulla at quam convallis gravida in id elit. sed dolor mauris, blandit quis ante at,
           * consequat auctor magna. duis pharetra purus in porttitor mollis.
           */
          function longDescription (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque elit diam,
           * iaculis eu dignissim sed, ultrices sed nisi. Nulla at ligula auctor, consectetur neque sed,
           * tincidunt nibh. Vivamus sit amet vulputate ligula. Vivamus interdum elementum nisl,
           * vitae rutrum tortor semper ut. Morbi porta ante vitae dictum fermentum.
           * Proin ut nulla at quam convallis gravida in id elit. Sed dolor mauris, blandit quis ante at,
           * consequat auctor magna. Duis pharetra purus in porttitor mollis.
           */
          function longDescription (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @arg {number} foo - Foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * @arg {number} foo - Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @argument {number} foo - Foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * @argument {number} foo - Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @return {number} foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * @return {number} Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * Returns bar.
           *
           * @return {number} bar
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 5,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Returns bar.
           *
           * @return {number} Bar.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
        /**
         * @throws {object} Hello World
         * hello world
        */
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * @throws {object} Hello World
         * hello world.
        */
      `,
    },
    {
      code: `
          /**
           * @summary Foo
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * @summary Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @throws {SomeType} Foo
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * @throws {SomeType} Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @see Foo
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          tags: [
            'see',
          ],
        },
      ],
      output: `
          /**
           * @see Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
        /**
         * @param foo Foo bar
         */
        function quux (foo) {

        }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          tags: [
            'param',
          ],
        },
      ],
      output: `
        /**
         * @param foo Foo bar.
         */
        function quux (foo) {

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
          /**
           * Sorry, but this isn't a complete sentence, Mr.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          abbreviations: [
            'Mr',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence Mr.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          abbreviations: [
            'Mr.',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence Mr.\u0020
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          abbreviations: [
            'Mr',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence Mr. and Mrs.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          abbreviations: [
            'Mr', 'Mrs',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * This is a complete sentence. But this isn't, Mr.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          abbreviations: [
            'Mr',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * This is a complete Mr. sentence. But this isn't, Mr.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          abbreviations: [
            'Mr',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * This is a complete Mr. sentence.
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * This is a complete Mr. Sentence.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * This is fun, i.e. enjoyable, but not superlatively so, e.g. not
           * super, wonderful, etc..
           */
          function quux () {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * This is fun, i.e. Enjoyable, but not superlatively so, e.g. Not
           * super, wonderful, etc..
           */
          function quux () {

          }
      `,
    },
    {
      code: `
      /**
       * Do not have dynamic content; e.g. homepage. Here a simple unique id
       * suffices.
       */
       function quux () {

       }
       `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
      /**
       * Do not have dynamic content; e.g. Homepage. Here a simple unique id
       * suffices.
       */
       function quux () {

       }
       `,
    },
    {
      code: `
      /**
       * Implements support for the
       * Swahili voice synthesizer.
       */
      function speak() {
      }
      `,
      errors: [
        {
          line: 3,
          message: 'A line of text is started with an uppercase character, but the preceding line does not end the sentence.',
        },
      ],
      options: [
        {
          newlineBeforeCapsAssumesBadSentenceEnd: true,
        },
      ],
    },
    {
      code: `
          /**
           * Foo.
           *
           * @template TempA, TempB foo.
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      options: [
        {
          tags: [
            'template',
          ],
        },
      ],
      output: `
          /**
           * Foo.
           *
           * @template TempA, TempB Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
      /**
       * Just a component.
       * @param {Object} props Свойства.
       * @return {ReactElement}.
       */
      function quux () {}
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences must be more than punctuation.',
        },
      ],
    },
    {
      code: `
        /**
         * Adds numbers.
         * @example
         * const total = sum(a, b)
         * @returns {number} sum(a, b)
         */
        function sum (a, b) {}
      `,
      errors: [
        {
          line: 6,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 6,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * Adds numbers.
         * @example
         * const total = sum(a, b)
         * @returns {number} Sum(a, b).
         */
        function sum (a, b) {}
      `,
    },
    {
      code: `
        /**
         * Formats the user name
         * for display.
         * @param {string} name user name
         */
        function quux (name) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 5,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * Formats the user name
         * for display.
         * @param {string} name User name.
         */
        function quux (name) {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @param {string} a The value */
        function quux (a) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * Desc.
         * @param {string} a The value. */
        function quux (a) {}
      `,
    },
    {
      code: `
          /** returns the name. */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /** Returns the name. */
          function quux () {}
      `,
    },
    {
      code: `
          /** Returns the name */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /** Returns the name. */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * returns the name. */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Returns the name. */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * Returns the name */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
          /**
           * Returns the name. */
          function quux () {}
      `,
    },
    {
      code: `
          /**
           * returns the name.\u0020
           */
          function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
          /**
           * Returns the name.\u0020
           */
          function quux () {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @returns {Foo} an instance of {@link Foo}.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Desc.
         * @returns {Foo} An instance of {@link Foo}.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * see {@link Foo} for details.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * See {@link Foo} for details.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * numeric id for built-ins ({@link FONT_FAMILY}), qualified name.
         */
        const a = 1;
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Numeric id for built-ins ({@link FONT_FAMILY}), qualified name.
         */
        const a = 1;
      `,
    },
    {
      code: `
        /**
         * Creates the store. it returns a {@link Store} which
         * \`{ id, label }\` entries are added to.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Creates the store. It returns a {@link Store} which
         * \`{ id, label }\` entries are added to.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @param foo {@link Bar} foo is.
         * foo {@link Bar}
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          tags: [
            'param',
          ],
        },
      ],
      output: `
        /**
         * @param foo {@link Bar} foo is.
         * Foo {@link Bar}.
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param {Bar}
         * foo {@link Bar} foo is.
         * foo {@link Bar}
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          tags: [
            'param',
          ],
        },
      ],
      output: `
        /**
         * @param {Bar}
         * foo {@link Bar} foo is.
         * Foo {@link Bar}.
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @returns {foo} The value.
         * foo
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      options: [
        {
          tags: [
            'returns',
          ],
        },
      ],
      output: `
        /**
         * @returns {foo} The value.
         * Foo.
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * Creates the store.
         * @param opts the options of {@link Store
         * the store} to create.
         * @returns the store, see {@link Store}
         * for its options.
         */
        function quux (opts) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 6,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      options: [
        {
          tags: [
            'param', 'returns',
          ],
        },
      ],
      output: `
        /**
         * Creates the store.
         * @param opts The options of {@link Store
         * the store} to create.
         * @returns the store, see {@link Store}
         * for its options.
         */
        function quux (opts) {}
      `,
    },
    {
      code: `
        /**
         * Desc. use e.g. this one.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      options: [
        {
          abbreviations: [
            'e.g.',
          ],
        },
      ],
      output: `
        /**
         * Desc. Use e.g. this one.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Desc. e.g. this one, or i.e.
         * that one.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      options: [
        {
          abbreviations: [
            'e.g.', 'i.e.',
          ],
        },
      ],
      output: `
        /**
         * Desc. e.g. This one, or i.e.
         * that one.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @param {number} x The x offset, in pixels.
         * @param {number} y in pixels.
         */
        function quux (x, y) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Desc.
         * @param {number} x The x offset, in pixels.
         * @param {number} y In pixels.
         */
        function quux (x, y) {}
      `,
    },
    {
      code: `
        /**
         * Runs the job.
         * @param options options for the job.
         * @param {string | number} value number or string to set.
         */
        function quux (options, value) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences should start with an uppercase character.',
        },
        {
          line: 5,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Runs the job.
         * @param options Options for the job.
         * @param {string | number} value number or string to set.
         */
        function quux (options, value) {}
      `,
    },
    {
      code: `
        /**
         * Gets the name of
         * the user. the name is cached.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      output: `
        /**
         * Gets the name of
         * the user. The name is cached.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Finds the elements with $$('li')
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * Finds the elements with $$('li').
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Finds a variable.
         * @param {string} name The name without the '$' prefix
         */
        function quux (name) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * Finds a variable.
         * @param {string} name The name without the '$' prefix.
         */
        function quux (name) {}
      `,
    },
    {
      code: `
        /**
         * https://example.com describes the format
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * https://example.com describes the format.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo} - list of things
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * @returns {@link Foo} - list of things.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo}s for it
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * @returns {@link Foo}s for it.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @throws {@link Foo}, if it fails
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences must end with a period.',
        },
      ],
      output: `
        /**
         * @throws {@link Foo}, if it fails.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Reads the index. then reads the value.
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Sentences should start with an uppercase character.',
        },
      ],
      options: [
        {
          abbreviations: [
            'e.g.', 'ex.',
          ],
        },
      ],
      output: `
        /**
         * Reads the index. Then reads the value.
         */
        function quux () {}
      `,
    },
  ],
  valid: [
    {
      code: `
        /**
         * @param   {{
         *   bar: string
         * }} foo The foo.
         * @returns {string} The bar.
         */
        function quux (foo) {}
      `,
    },
    {
      code: '/**\r\n * Loads the data.\r\n * @param {string} url The address.\r\n * Must be absolute.\r\n */\r\nfunction load (url) {}\r\n',
      options: [
        {
          newlineBeforeCapsAssumesBadSentenceEnd: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param foo - Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           * Bar.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * Bar.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Тест.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo
           * bar.
           */
          function quux () {

          }
      `,
    },
    {
      // @see https://github.com/gajus/eslint-plugin-jsdoc/issues/10
      code: `
          /**
           * @returns Foo bar.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo {@see Math.sin}.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo {@see Math.sin} bar.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo?
           *
           * Bar!
           *
           * Baz:
           *   1. Foo.
           *   2. Bar.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Hello:
           * World.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Hello: world.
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
           * @description Foo.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * \`foo\` is a variable.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * \`foo\`.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo - \`bar\`.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @returns {number} \`foo\`.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo
           * \`bar\`.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @example Foo
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * @see Foo
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * @param foo Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * Foo.
           *
           * @param foo Foo.
           */
          function quux (foo) {

          }
      `,
      options: [
        {
          tags: [
            'param',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param foo Foo bar.
         */
        function quux (foo) {

        }
      `,
      options: [
        {
          tags: [
            'param',
          ],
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
        function quux (foo) {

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
      /**
      * We stop loading Items when we have loaded:
      *
      * 1) The main Item;
      * 2) All its variants.
      */
`,
    },
    {
      code: `
      /**
       * This method is working on 2 steps.
       *
       * | Step | Comment     |
       * |------|-------------|
       * |   1  | do it       |
       * |   2  | do it again |
       */
      `,
    },
    {
      code: `
          /**
           * This is something that
           * I want to test.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * When making HTTP requests, the
           * URL is super important.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence, Mr.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
        /**
         * Example:
         * \`\`\`js
         * foo();
         * \`\`\`
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Usage:
         *
         * \`\`\`js
         * foo();
         * \`\`\`
         * @returns {void}
         */
        function quux () {}
      `,
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence Mr..
           */
          function quux () {

          }
      `,
      options: [
        {
          abbreviations: [
            'Mr.',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence Mr.\u0020
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * Sorry, but this isn't a complete sentence Mr. and Mrs..
           */
          function quux () {

          }
      `,
      options: [
        {
          abbreviations: [
            'Mr', 'Mrs',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * This is a complete sentence aMr.
           */
          function quux () {

          }
      `,
      options: [
        {
          abbreviations: [
            'Mr',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * This is a complete sentence. But this isn't, Mr.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * This is a complete Mr. Sentence. But this isn't, Mr.
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * This is a complete Mr. sentence.
           */
          function quux () {

          }
      `,
      options: [
        {
          abbreviations: [
            'Mr',
          ],
        },
      ],
    },
    {
      code: `
          /**
           * This is fun, i.e. enjoyable, but not superlatively so, e.g. not
           * super, wonderful, etc..
           */
          function quux () {

          }
      `,
      options: [
        {
          abbreviations: [
            'etc', 'e.g.', 'i.e.',
          ],
        },
      ],
    },
    {
      code: `

      /**
       * Do not have dynamic content; e.g. homepage. Here a simple unique id
       * suffices.
       */
       function quux () {

       }
       `,
      options: [
        {
          abbreviations: [
            'etc', 'e.g.', 'i.e.',
          ],
        },
      ],
    },
    {
      code: `
      /**
       * Implements support for the
       * Swahili voice synthesizer.
       */
      function speak() {
      }
      `,
    },
    {
      code: `
      /**
       * @param foo
       *
       * @returns {void}
       */
      export default (foo) => {
        foo()
      }
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
      /** @file To learn more,
       * see: https://github.com/d3/d3-ease. */
      `,
    },
    {
      code: `
      /** To learn more,
       * see: https://github.com/d3/d3-ease. */
      `,
    },
    {
      code: `
      /**
       * Maps the state to props.
       *
       * @param {object} state - The current state.
       * @param {object} ownProps - The props currently passed to the component.
       * @returns {{
       *    currentSupplierIntId: number,
       *    currentAccountIntId: number,
       *    isLoading: boolean
       *    }} - The props.
       */
      const mapStateToProps = (state, ownProps) => {
      }
      `,
      ignoreReadme: true,
    },
    {
      code: `
          /**
           * This is a complete sentence...
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * He wanted a few items: a jacket and shirt...
           */
          function quux () {

          }
      `,
    },
    {
      code: `
          /**
           * The code in question was...
           * \`\`\`
           * alert('hello');
           * \`\`\`
           */
          function quux () {

          }
      `,
    },
    {
      code: `
      /**
       * @param {number|string|Date|Object|OverType|WhateverElse} multiType -
       * Nice long explanation...
       */
      function test (multiType) {
      }
      `,
    },
    {
      code: `
      /**
       * Any kind of fowl (e.g., a duck).
       */
      function quux () {}
      `,
    },
    {
      code: `
          /**
           * The code in question was...
           * \`\`\`
           * do something
           *
           * interesting
           * \`\`\`
           */
          function quux () {

          }
      `,
    },
    {
      code: `
      /** @param options {@link RequestOptions} specifying path parameters and query parameters. */
      `,
    },
    {
      code: `
        /**
         * A single line for testing.
         *
         * \`\`\`js
         * const aCodeExample = true;
         * \`\`\`
         *
         * @param parameter
         */
        const code = (parameter) => 123;
      `,
    },
    {
      code: `
        /**
         * ### Overview
         * My class is doing.
         *
         * ### Example
         * \`\`\`javascript
         *  const toto = 'toto';
         * \`\`\`
         */
        export class ClassExemple {
        }

      `,
    },
    {
      code: `
        /** {@inheritDoc SomeClass} */
      `,
    },
    {
      code: `
        /**
         * Creates the store. {@link Store} does the rest.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @param opts The options. {@link Options} lists them.
         */
        function quux (opts) {}
      `,
    },
    {
      code: `
        /**
         * https://tc39.es/ecma262/#sec-tostring
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Converts a value to a string.
         *
         * https://tc39.es/ecma262/#sec-tostring
         * https://tc39.es/ecma262/#sec-toprimitive
         * @param foo https://example.com/foo
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * Reads the page. https://example.com describes its format.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo} of the instance.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @throws {@link Foo}.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo}
         * @throws {@link Bar}
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @deprecated {@link Foo} and {@link Bar} replace it. Use them.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @returns {@link Foo}
         *
         * Second paragraph here.
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * Gets the start index.
         * @param foo The items, e.g. the first ones, ex. a list.
         */
        function quux (foo) {}
      `,
      options: [
        {
          abbreviations: [
            'e.g.', 'ex.',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Starts the task, т.е. the job.
         */
        function quux () {}
      `,
      options: [
        {
          abbreviations: [
            'т.е.',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Infers the name.
         * e.g., '../button' becomes 'Button'.
         */
        function quux () {}
      `,
      options: [
        {
          abbreviations: [
            'e.g.',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Infers the name.
         * e.g.: '../button' becomes 'Button'.
         *
         * Infers the type.
         * e.g.; '../button' becomes a button.
         */
        function quux () {}
      `,
      options: [
        {
          abbreviations: [
            'e.g.',
          ],
        },
      ],
    },
  ],
});
