export default {
  invalid: [
    {
      code: `
        /**
         * @next
         */
      `,
      errors: [
        {
          line: 2,
          message: '@next should have a type',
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
         * @next {SomeType}
         */
      `,
    },
  ],
};
