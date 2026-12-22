export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: '/**\r\n *\r\n * Desc line one.\r\n * Desc line two.\r\n */\r\nfunction quux () {}\r\n',
      errors: [
        {
          line: 3,
          message: 'There should be no extra blank lines in block descriptions not followed by tags.',
        },
      ],
      output: '/**\r\n * Desc line one.\r\n * Desc line two.\r\n */\r\nfunction quux () {}\r\n',
    },
    {
      code: `
      /**
       *
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
      errors: [
        {
          line: 3,
          message: 'There should be no blank lines in block descriptions followed by tags.',
        },
      ],
      output: `
      /**
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
    },
    {
      code: `
      /**
       *
       *
       */
      function functionWithClearName() {}
      `,
      errors: [
        {
          line: 4,
          message: 'There should be no extra blank lines in block descriptions not followed by tags.',
        },
      ],
      output: `
      /**
       *
       */
      function functionWithClearName() {}
      `,
    },
    {
      code: `
      /**
       *
       * Some text
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
      errors: [
        {
          line: 3,
          message: 'There should be no blank lines in block descriptions followed by tags.',
        },
      ],
      output: `
      /**
       * Some text
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
    },
    {
      code: `
      /**

       * Some text
       * More text
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
      errors: [
        {
          line: 3,
          message: 'There should be no blank lines in block descriptions followed by tags.',
        },
      ],
      output: `
      /**
       * Some text
       * More text
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
    },
    {
      code: `
        /**
         *
         * Seniority levels that participate in distribution, in display
         * order. \`custom\` is never a real distribution key. Every test shown in this
         * modal can recruit each of these levels, so all three are always editable.
         */
        const SENIORITY_ORDER = ['senior', 'middle', 'specialist'];
      `,
      errors: [
        {
          line: 4,
          message: 'There should be no extra blank lines in block descriptions not followed by tags.',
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
  ],
  valid: [
    {
      code: `
        /** @typedef {{
         *   host: string,
         *   port: number
         * }} Config
         */
      `,
    },
    {
      code: `
        /** @type {{
         *   host: string,
         *   port: number
         * }} The config */
        const config = {};
      `,
    },
    {
      code: `
        /** @returns {{
         *   host: string
         * }}
         *
         * @see foo
         */
        function quux () {}
      `,
    },
    {
      code: `
      /**
       * Non-empty description
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
    },
    {
      code: `
      /**
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
    },
    {
      code: `
      /**
       *
       */
      function functionWithClearName() {}
      `,
    },
    {
      code: `
      /**
       */
      function functionWithClearName() {}
      `,
    },
    {
      code: `
      /** */
      function functionWithClearName() {}
      `,
    },
    {
      code: `
      /** Some desc. */
      function functionWithClearName() {}
      `,
    },
    {
      code: `
      /** @someTag */
      function functionWithClearName() {}
      `,
    },
    {
      code: `
      /** Some desc.
       *
       * @param {number} x
       */
      function functionWithClearName(x) {}
      `,
    },
    {
      code: `
      /** Some desc.
       *
       * More desc.
       */
      function functionWithClearName() {}
      `,
    },
  ],
});
