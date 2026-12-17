export default {
  invalid: [
    {
      code: `
        /**
         * @throws
         */
      `,
      errors: [
        {
          line: 2,
          message: '@throws should have a type',
        },
      ],
    },
  ],
  valid: [
    {
      code: `
        /**
         * A block without the tag is not checked.
         * @param {string} a The a.
         */
        function quux (a) {}
      `,
    },
    {
      code: `
        /**
         * @throws {SomeType}
         */
      `,
    },
  ],
};
