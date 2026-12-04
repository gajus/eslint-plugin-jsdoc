import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /** the  */
        let myValue = 3;
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /** The user id. */
        let userId: string;
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** the my value */
        let myValue = 3;
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /** value **/
        let myValue,
          count = 3;
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        let myValue,
          /** count **/
          count = 3;
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * the foo.
         */
        function foo() {}
      `,
      errors: [
        {
          endLine: 4,
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * the value foo.
         */
        const value = function foo() {}
      `,
      errors: [
        {
          endLine: 4,
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        const value = {
          /**
           * the  prop.
           */
          prop: true,
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * name
         */
        class Name {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * abc def
         */
        const abc = class Def {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        class Abc {
          /** the abc def! */
          def;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** The count. */
          #count = 0;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        interface User {
          /** The user id. */
          userId: string;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        type User = {
          /** The user id. */
          userId: string;
        };
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        interface Counter {
          /** Reset. */
          reset(): void;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        const _ = class Abc {
          /** the abc def! */
          def;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** the abc def! */
          def() {};
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** def */
          accessor def;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** def */
          def() {}
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** def */
          abstract accessor def;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** def */
          abstract def();
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** def */
          abstract def;
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        namespace Abc {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** def */
          def();
          def() {}
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        declare function abc();
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        enum Abc {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        enum Abc {
          /** def */
          def,
        }
      `,
      errors: [
        {
          line: 3,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** def */
        interface Def {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** def */
        type Def = {};
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * count
         *
         * @description the value
         */
        let value = 3;
      `,
      errors: [
        {
          line: 5,
          message: 'This tag description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /** @param {number} param - the param */
        function takesOne(param) {}
      `,
      errors: [
        {
          line: 2,
          message: 'This tag description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /** @other param - takes one */
        function takesOne(param) {}
      `,
      errors: [
        {
          line: 2,
          message: 'This tag description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * takes one
         * @other param - takes one
         */
        function takesOne(param) {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
        {
          line: 4,
          message: 'This tag description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * - takes one
         * @other param - takes one
         */
        function takesOne(param) {}
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
        {
          line: 4,
          message: 'This tag description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /** A smiley/winkey. */
        let emoji;
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
      options: [
        {
          aliases: {
            emoji: [
              'smiley', 'winkey',
            ],
          },
        },
      ],
    },
    {
      code: `
        /**
         * package name from path
         */
        export function packageNameFromPath(path) {
          const base = basename(path);
          return /^v\\d+(\\.\\d+)?$/.exec(base) || /^ts\\d\\.\\d/.exec(base) ? basename(dirname(path)) : base;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
    {
      code: `
        /**
         * package name from path
         */
        export default function packageNameFromPath(path) {
          const base = basename(path);
          return /^v\\d+(\\.\\d+)?$/.exec(base) || /^ts\\d\\.\\d/.exec(base) ? basename(dirname(path)) : base;
        }
      `,
      errors: [
        {
          line: 2,
          message: 'This description only repeats the name it describes.',
        },
      ],
    },
  ],
  valid: [
    {
      code: `
        /**   */
        let myValue = 3;
      `,
    },
    {
      code: `
        /** count */
        let myValue = 3;
      `,
    },
    {
      code: `
        /** Informative info user id. */
        let userId: string;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Resets all counters to zero.
         * @example
         * reset();
         */
        function reset () {}
      `,
    },
    {
      code: `
        let myValue,
          /** count value **/
          count = 3;
      `,
    },
    {
      code: `
        /**
         * Does X Y Z work.
         */
        function foo() {}
      `,
    },
    {
      code: `
        const value = {
          /**
           * the truthiness of the prop.
           */
          prop: true,
        }
      `,
    },
    {
      code: `
        const value = {
          /**
           * the truthiness of the prop.
           */
          ['prop']: true,
        }
      `,
    },
    {
      code: `
        /**
         * abc def ghi
         */
        const abc = function def() {}
      `,
    },
    {
      code: `
        /**
         * name extra
         */
        class Name {}
      `,
    },
    {
      code: `
        /**
         * abc name extra
         */
        const abc = class Name {}
      `,
    },
    {
      code: `
        class Abc {
          /** ghi */
          def;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** ghi */
          accessor def;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** ghi */
          def() {}
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** ghi */
          abstract accessor def;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** ghi */
          abstract def();
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** ghi */
          abstract def;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        namespace Def {}
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        class Abc {
          /** ghi */
          def();
          def() {}
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        declare function def();
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        enum Def {}
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        enum Abc {
          /** def */
          ghi,
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        interface Def {}
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        type Def = {};
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** abc */
        type Def = {};
      `,
      languageOptions: {
        ecmaVersion: 2_022,
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * count
         *
         * @description increment value
         */
        let value = 3;
      `,
    },
    {
      code: `
        /**
         * count
         *
         * @unknownTag - increment value
         */
        let value = 3;
      `,
    },
    {
      code: `
        /**
         * @other param - takes one two
         */
        function takesOne(param) {}
      `,
    },
    {
      code: `
        /**
         * takes abc param
         */
        function takesOne(param) {}
      `,
    },
    {
      code: `
        /**
         * @class
         *
         * @param {number} value - Some useful text
         */
        function MyAmazingThing(value) {}
      `,
    },
    {
      code: `
        /**
         * My option.
         * @default {}
         */
      `,
      options: [
        {
          excludedTags: [
            'default',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * The
         */
      `,
      options: [
        {
          uselessWords: [
            'an',
          ],
        },
      ],
    },
  ],
});
