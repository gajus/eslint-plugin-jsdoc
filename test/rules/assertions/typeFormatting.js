export default {
  invalid: [
    {
      code: `
        /**
         * @param {[string,number]} pair
         *   Continued description.
         */
      `,
      errors: [
        {
          line: 3,
          message: 'There was an error with type formatting',
        },
      ],
      options: [
        {
          ignoreMultilineTuples: true,
        },
      ],
      output: `
        /**
         * @param {[string, number]} pair
         *   Continued description.
         */
      `,
    },
    {
      code: `
        /**
         * @type {Array<[
         *   number,
         *   string
         * ]>}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      options: [
        {
          ignoreMultilineTuples: true,
        },
      ],
      output: `
        /**
         * @type {[number, string][]}
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {[
         *   [A, B],
         *   [C, D],
         * ]} Pairs
         */
      `,
      errors: [
        {
          line: 3,
          message: 'There was an error with type formatting',
        },
      ],
      output: `
        /**
         * @typedef {[[A, B], [C, D]]} Pairs
         */
      `,
    },
    {
      code: `
        /**
         * @type {{"it's": string}}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent object field quotes single',
        },
      ],
      options: [
        {
          objectFieldQuote: 'single',
        },
      ],
      output: `
        /**
         * @type {{'it\\'s': string}}
         */
      `,
    },
    {
      code: `
        /**
         * @type {{'say "hi"'(): void}}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Method quoting style should be "double"',
        },
      ],
      options: [
        {
          methodQuotes: 'double',
        },
      ],
      output: `
        /**
         * @type {{"say \\"hi\\""(): void}}
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string; b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'semicolon',
        },
      ],
      output: `
        /**
         * @param {{a: string; b: number; c: boolean}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string; b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'semicolon',
          objectFieldSeparatorTrailingPunctuation: true,
        },
      ],
      output: `
        /**
         * @param {{a: string; b: number; c: boolean;}} cfg
         */
      `,
    },
    {
      code: `
        /** @type {{[K in 'a' | 'b']: number}} */
      `,
      errors: [
        {
          line: 2,
          message: 'Inconsistent double string quotes usage',
        },
        {
          line: 2,
          message: 'Inconsistent double string quotes usage',
        },
      ],
      options: [
        {
          objectFieldSeparatorTrailingPunctuation: true,
        },
      ],
      output: `
        /** @type {{[K in "a" | "b"]: number}} */
      `,
    },
    {
      code: `
        /**
         * @type {{a: {[K in keyof T]: T[K];}, b: string}}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent comma separator usage',
        },
        {
          line: 3,
          message: 'Inconsistent comma separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparatorTrailingPunctuation: true,
          separatorForSingleObjectField: true,
        },
      ],
      output: `
        /**
         * @type {{a: {[K in keyof T]: T[K]}, b: string,}}
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string; b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'semicolon',
        },
      ],
      output: `
        /**
         * @param {{a: string; b: number; c: boolean}} cfg
         */
      `,
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
        /**
         * @param {{a: string; b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          enableFixer: false,
          objectFieldSeparator: 'semicolon',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a: string, b: number; c: boolean;}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent comma separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'comma',
        },
      ],
      output: `
        /**
         * @param {{a: string, b: number, c: boolean}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string, b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string
         *   b: number
         *   c: boolean
         * }} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{
         *   a: string,
         *   b: number;
         *   c: boolean,
         * }} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string
         *   b: number
         *   c: boolean
         * }} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {'abc'} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent double string quotes usage',
        },
      ],
      options: [
        {
          stringQuotes: 'double',
        },
      ],
      output: `
        /**
         * @param {"abc"} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {"it's"} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent single string quotes usage',
        },
      ],
      options: [
        {
          stringQuotes: 'single',
        },
      ],
      output: `
        /**
         * @param {'it\\'s'} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {'say "hi" \\' \\\\'} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent double string quotes usage',
        },
      ],
      options: [
        {
          stringQuotes: 'double',
        },
      ],
      output: `
        /**
         * @param {"say \\"hi\\" \\' \\\\"} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {Array<string>} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      options: [
        {
          arrayBrackets: 'square',
        },
      ],
      output: `
        /**
         * @param {string[]} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {SomeType<string>} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Dot usage should be true',
        },
      ],
      options: [
        {
          genericDot: true,
        },
      ],
      output: `
        /**
         * @param {SomeType.<string>} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent object field quotes double',
        },
      ],
      options: [
        {
          objectFieldQuote: 'double',
        },
      ],
      output: `
        /**
         * @param {{"a": string}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{"a": string}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent object field quotes null',
        },
      ],
      output: `
        /**
         * @param {{a: string}} cfg
         */
      `,
    },
    // {
    //   code: `
    //     /**
    //      * @param {ab.cd.ef} cfg
    //      */
    //   `,
    //   errors: [
    //     {
    //       line: 3,
    //       message: 'Inconsistent double property quotes usage',
    //     },
    //     {
    //       line: 3,
    //       message: 'Inconsistent double property quotes usage',
    //     },
    //   ],
    //   options: [
    //     {
    //       propertyQuotes: 'double',
    //     },
    //   ],
    //   output: `
    //     /**
    //      * @param {ab."cd"."ef"} cfg
    //      */
    //   `,
    // },
    {
      code: `
        /**
         * @param {{a: string}} cfg A long
         *   description
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon',
          separatorForSingleObjectField: true,
        },
      ],
      output: `
        /**
         * @param {{a: string;}} cfg A long
         *   description
         */
      `,
    },
    {
      code: `
        /** @param {{a: string, b: number; c: boolean,}} cfg */
      `,
      errors: [
        {
          line: 2,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /** @param {{
         *   a: string
         *   b: number
         *   c: boolean
         * }} cfg */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string, b: number; c: boolean,}} cfg */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string
         *   b: number
         *   c: boolean
         * }} cfg */
      `,
    },
    {
      code: `
        /** @param {{a: string, b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /** @param {{
         *   a: string
         *   b: number
         *   c: boolean
         * }} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{
         *   a: string,
         *   b: number
         * }} cfg A long
         *   description
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon-and-linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon-and-linebreak',
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string;
         *   b: number
         * }} cfg A long
         *   description
         */
      `,
    },
    {
      code: `
        /**
         * @param {{
         *   a: string,
         *   b: number
         * }} cfg A long
         *   description
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon-and-linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon-and-linebreak',
          objectFieldSeparatorTrailingPunctuation: true,
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string;
         *   b: number;
         * }} cfg A long
         *   description
         */
      `,
    },
    {
      code: `
        /**
         * @param {ab | cd} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent "" union spacing usage',
        },
      ],
      options: [
        {
          unionSpacing: '',
        },
      ],
      output: `
        /**
         * @param {ab|cd} cfg
         */
      `,
    },
    {
      code: `
        /**
         * Due to jsdoc-type-pratt-parser not consuming whitespace, the exact
         *   error will not be reported.
         * @param {ab|cd} cfg
         */
      `,
      errors: [
        {
          line: 5,
          message: 'There was an error with type formatting',
        },
      ],
      options: [
        {
          unionSpacing: ' ',
        },
      ],
      output: `
        /**
         * Due to jsdoc-type-pratt-parser not consuming whitespace, the exact
         *   error will not be reported.
         * @param {ab | cd} cfg
         */
      `,
    },
    {
      code: `
        /**
         * Due to jsdoc-type-pratt-parser not consuming whitespace, the exact
         *   error will not be reported.
         * @param {ab|cd} cfg
         */
      `,
      errors: [
        {
          line: 5,
          message: 'There was an error with type formatting',
        },
      ],
      ignoreReadme: true,
      options: [
        {
          enableFixer: false,
          unionSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * Due to jsdoc-type-pratt-parser representing the separator at the
         *   object level, the exact error will not be reported.
         * @param {{a: string, b: number; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 5,
          message: 'There was an error with type formatting',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'comma',
        },
      ],
      output: `
        /**
         * Due to jsdoc-type-pratt-parser representing the separator at the
         *   object level, the exact error will not be reported.
         * @param {{a: string, b: number, c: boolean}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @type {string}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Must have initial and final " " spacing',
        },
      ],
      options: [
        {
          typeBracketSpacing: ' ',
        },
      ],
      output: `
        /**
         * @type { string }
         */
      `,
    },
    {
      code: `
        /**
         * @type { string }
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Must have no initial spacing',
        },
      ],
      options: [
        {
          typeBracketSpacing: '',
        },
      ],
      output: `
        /**
         * @type {string}
         */
      `,
    },
    // {
    //   code: `
    //     /**
    //      * @param {ab."cd".ef} cfg
    //      */
    //   `,
    //   errors: [
    //     {
    //       line: 3,
    //       message: 'Inconsistent null property quotes usage',
    //     },
    //   ],
    //   options: [
    //     {
    //       propertyQuotes: null,
    //     },
    //   ],
    //   output: `
    //     /**
    //      * @param {ab.cd.ef} cfg
    //      */
    //   `,
    // },
    {
      code: `
        /**
         * @param {{a: string, b: number}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon-and-linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon-and-linebreak',
          objectFieldSeparatorOptionalLinebreak: true,
        },
      ],
      output: `
        /**
         * @param {{a: string; b: number}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{
         *   a: string,
         *   b: number
         * }} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon-and-linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon-and-linebreak',
          objectFieldSeparatorOptionalLinebreak: true,
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string;
         *   b: number
         * }} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {SomeType<T, U>} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Element spacing should be ""',
        },
      ],
      options: [
        {
          genericAndTupleElementSpacing: '',
        },
      ],
      output: `
        /**
         * @param {SomeType<T,U>} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {[string, number]} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Element spacing should be ""',
        },
      ],
      options: [
        {
          genericAndTupleElementSpacing: '',
        },
      ],
      output: `
        /**
         * @param {[string,number]} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {<T, U extends V = string, W = string>(x: T) => U} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Default value spacing should be ""',
        },
        {
          line: 3,
          message: 'Default value spacing should be ""',
        },
      ],
      options: [
        {
          parameterDefaultValueSpacing: '',
        },
      ],
      output: `
        /**
         * @param {<T, U extends V=string, W=string>(x: T) => U} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: 3}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post colon spacing should be ""',
        },
      ],
      options: [
        {
          keyValuePostColonSpacing: '',
        },
      ],
      output: `
        /**
         * @param {{a:3}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: 3}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post key spacing should be " "',
        },
      ],
      options: [
        {
          keyValuePostKeySpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {{a : 3}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a?: 3}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post optional (`?`) spacing should be " "',
        },
      ],
      options: [
        {
          keyValuePostOptionalSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {{a? : 3}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {[a: 3]} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post colon spacing should be ""',
        },
      ],
      options: [
        {
          keyValuePostColonSpacing: '',
        },
      ],
      output: `
        /**
         * @param {[a:3]} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {[a: 3]} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post key spacing should be " "',
        },
      ],
      options: [
        {
          keyValuePostKeySpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {[a : 3]} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {[a?: 3]} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post optional (`?`) spacing should be " "',
        },
      ],
      options: [
        {
          keyValuePostOptionalSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {[a? : 3]} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {() => void} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post-return-marker spacing should be ""',
        },
      ],
      options: [
        {
          arrowFunctionPostReturnMarkerSpacing: '',
        },
      ],
      output: `
        /**
         * @param {() =>void} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {() => void} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Pre-return-marker spacing should be ""',
        },
      ],
      options: [
        {
          arrowFunctionPreReturnMarkerSpacing: '',
        },
      ],
      output: `
        /**
         * @param {()=> void} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{hello(): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post-method-name spacing should be " "',
        },
      ],
      options: [
        {
          postMethodNameSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {{hello (): void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{new (): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post-`new` spacing should be ""',
        },
      ],
      options: [
        {
          postNewSpacing: '',
        },
      ],
      output: `
        /**
         * @param {{new(): void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {function(): void} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Pre-return-marker spacing should be " "',
        },
      ],
      options: [
        {
          functionOrClassPreReturnMarkerSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {function() : void} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{new (): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post-return-marker spacing should be ""',
        },
      ],
      options: [
        {
          functionOrClassPostReturnMarkerSpacing: '',
        },
      ],
      output: `
        /**
         * @param {{new ():void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{method(a: string, b: number): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Parameter spacing should be ""',
        },
      ],
      options: [
        {
          functionOrClassParameterSpacing: '',
        },
      ],
      output: `
        /**
         * @param {{method(a: string,b: number): void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{method<T>(a: T, b: number): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post-generic spacing should be " "',
        },
      ],
      options: [
        {
          functionOrClassPostGenericSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {{method<T> (a: T, b: number): void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{method<T, U>(a: T, b: U): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Type parameter spacing should be ""',
        },
      ],
      options: [
        {
          functionOrClassTypeParameterSpacing: '',
        },
      ],
      output: `
        /**
         * @param {{method<T,U>(a: T, b: U): void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{'some-method'(a: string, b: number): void}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Method quoting style should be "double"',
        },
      ],
      options: [
        {
          methodQuotes: 'double',
        },
      ],
      output: `
        /**
         * @param {{"some-method"(a: string, b: number): void}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {[a: string, ...b: number]} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Post variadic (`...`) spacing should be " "',
        },
      ],
      options: [
        {
          keyValuePostVariadicSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {[a: string, ... b: number]} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'There was an error with type formatting',
        },
      ],
      options: [
        {
          objectTypeBracketSpacing: ' ',
        },
      ],
      output: `
        /**
         * @param {{ a: string }} cfg
         */
      `,
    },

    {
      code: `
        /**
         * @typedef {{ a: boolean, b: string, c: number, }} Example
         */
      `,
      errors: [
        {
          line: 3,
          message: 'There was an error with type formatting',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'comma-and-linebreak',
          objectFieldSeparatorTrailingPunctuation: true,
          objectTypeBracketSpacing: ' ',
          trailingPunctuationMultilineOnly: true,
        },
      ],
      output: `
        /**
         * @typedef {{ a: boolean, b: string, c: number }} Example
         */
      `,
    },
    {
      code: `
        /**
         * @typedef {{
         * a: boolean,
         * b: string,
         * c: number
         * }} Example
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent comma-and-linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'comma-and-linebreak',
          objectFieldSeparatorTrailingPunctuation: true,
          objectTypeBracketSpacing: ' ',
          trailingPunctuationMultilineOnly: true,
        },
      ],
      output: `
        /**
         * @typedef {{
         * a: boolean,
         * b: string,
         * c: number,
         * }} Example
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string; b: {bar: string; [Symbol.dispose](): void}; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'semicolon',
        },
      ],
      output: `
        /**
         * @param {{a: string; b: {bar: string; [Symbol.dispose](): void}; c: boolean}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string; b: {bar: string; [Symbol.dispose](): void}; c: boolean,}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent semicolon separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'semicolon',
        },
      ],
      output: `
        /**
         * @param {{a: string; b: {bar: string; [Symbol.dispose](): void}; c: boolean}} cfg
         */
      `,
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
          /**
           * @param {{a: string,
           *   b: number}} obj The obj
           */
          function quux (obj) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent comma separator usage',
        },
      ],
      output: `
          /**
           * @param {{a: string, b: number}} obj The obj
           */
          function quux (obj) {}
      `,
    },
    {
      code: `
          /**
           * @param {Array<string>}
           *   foo The foo description
           */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
          /**
           * @param {string[]} foo The foo description
           */
          function quux (foo) {}
      `,
    },
    {
      code: `
          /**
           * @param {Array<string>}
           *   foo The foo */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
          /**
           * @param {string[]} foo The foo */
          function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param {Array<() => void>} foo The foo
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
        /**
         * @param {(() => void)[]} foo The foo
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param {Array<keyof Foo>} foo The foo
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
        /**
         * @param {(keyof Foo)[]} foo The foo
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param {Array<?Foo>} foo The foo
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
        /**
         * @param {(?Foo)[]} foo The foo
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param {Array<A extends B ? C : D>} foo The foo
         */
        function quux (foo) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
        /**
         * @param {(A extends B ? C : D)[]} foo The foo
         */
        function quux (foo) {}
      `,
    },
    {
      code: `
        /**
         * @param {{a: string, b: number}} cfg The configuration
         */
        function quux (cfg) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /**
         * @param {{
         *   a: string
         *   b: number
         * }} cfg The configuration
         */
        function quux (cfg) {}
      `,
    },
    {
      code: `
        /**
         * @returns {{a: string, b: number}} The result
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /**
         * @returns {{
         *   a: string
         *   b: number
         * }} The result
         */
        function quux () {}
      `,
    },
    {
      code: `
        /** @param {{a: string, b: number}} cfg The configuration */
        function quux (cfg) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: `
        /** @param {{
         *   a: string
         *   b: number
         * }} cfg The configuration */
        function quux (cfg) {}
      `,
    },
    {
      code: `
        /**
         * @param {readonly string[][]} names The names.
         */
        function quux (names) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be angle',
        },
      ],
      options: [
        {
          arrayBrackets: 'angle',
        },
      ],
      output: `
        /**
         * @param {readonly Array<string>[]} names The names.
         */
        function quux (names) {}
      `,
    },
    {
      code: '/** @type {{\n *   a: string;\n * }} */\nlet x;\n',
      errors: [
        {
          line: 1,
          message: 'Inconsistent comma separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'comma',
        },
      ],
      output: '/** @type {{a: string}}\n */\nlet x;\n',
    },
    {
      code: '/** @type {{\r\n *   a: string;\r\n * }} */\r\nlet x;\r\n',
      errors: [
        {
          line: 1,
          message: 'Inconsistent comma separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparator: 'comma',
        },
      ],
      output: '/** @type {{a: string}}\r\n */\r\nlet x;\r\n',
    },
    {
      code: '/** @param {{a: string, b: number}} cfg */\r\nfunction quux (cfg) {}\r\n',
      errors: [
        {
          line: 1,
          message: 'Inconsistent linebreak separator usage',
        },
      ],
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'linebreak',
        },
      ],
      output: '/** @param {{\r\n *   a: string\r\n *   b: number\r\n * }} cfg */\r\nfunction quux (cfg) {}\r\n',
    },
    {
      code: '/**\r\n * @param {Array<string>}\r\n *   foo The foo */\r\nfunction quux (foo) {}\r\n',
      errors: [
        {
          line: 2,
          message: 'Array bracket style should be square',
        },
      ],
      output: '/**\r\n * @param {string[]} foo The foo */\r\nfunction quux (foo) {}\r\n',
    },
    {
      code: `
        /**
         * @param {{a: {}}} cfg
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inconsistent comma separator usage',
        },
      ],
      options: [
        {
          objectFieldSeparatorTrailingPunctuation: true,
        },
      ],
      output: `
        /**
         * @param {{a: {},}} cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param
         * {Array<string>} cfg The items
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
        /**
         * @param {string[]} cfg The items
         */
      `,
    },
    {
      code: `
        /**
         * @returns
         *   {Array<string>}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be square',
        },
      ],
      output: `
        /**
         * @returns {string[]}
         */
      `,
    },
    {
      code: `
        /**
         * @type {typeof Array<string[]>[]}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Array bracket style should be angle',
        },
      ],
      options: [
        {
          arrayBrackets: 'angle',
        },
      ],
      output: `
        /**
         * @type {typeof Array<Array<string>>[]}
         */
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
  ],
  valid: [
    {
      code: `
        /** @type {{[K in keyof T]: T[K]}} */
      `,
      options: [
        {
          objectFieldSeparatorTrailingPunctuation: true,
          separatorForSingleObjectField: true,
        },
      ],
    },
    {
      code: `
        /** @type {{[K in keyof T]: T[K];}} */
      `,
      options: [
        {
          objectFieldSeparator: 'semicolon',
          objectFieldSeparatorTrailingPunctuation: true,
        },
      ],
    },
    {
      code: `
        /**
         * @typedef {[
         *   [A, B],
         *   [C, D],
         * ]} Pairs
         */
      `,
      options: [
        {
          ignoreMultilineTuples: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {[
         *   x: number,
         *   y: number,
         * ]} point
         */
      `,
      options: [
        {
          ignoreMultilineTuples: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a: string; b: number; c: boolean}} cfg
         */
      `,
      options: [
        {
          objectFieldSeparator: 'semicolon',
        },
      ],
    },
    {
      code: `
        /**
         * @param {"abc"} cfg
         */
      `,
      options: [
        {
          stringQuotes: 'double',
        },
      ],
    },
    {
      code: `
        /**
         * @param {string[]} cfg
         */
      `,
      options: [
        {
          arrayBrackets: 'square',
        },
      ],
    },
    {
      code: `
        /**
         * @param {SomeType.<string>} cfg
         */
      `,
      options: [
        {
          genericDot: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {A<} badParam
         */
      `,
    },
    {
      code: `
        /**
         * @param {{"a bc": string}} quotedKeyParam
         */
      `,
    },
    {
      code: `
        /**
         * @param {{55: string}} quotedKeyParam
         */
      `,
    },
    {
      code: `
        /**
         * @param {{"a-b-c": string}} quotedKeyParam
         */
      `,
      options: [
        {
          objectFieldQuote: null,
        },
      ],
    },
    {
      code: `
        /**
         * @param {{55: string}} quotedKeyParam
         */
      `,
      options: [
        {
          objectFieldQuote: 'double',
        },
      ],
    },
    // {
    //   code: `
    //     /**
    //      * @param {ab.cd.ef} cfg
    //      */
    //   `,
    //   options: [
    //     {
    //       propertyQuotes: null,
    //     },
    //   ],
    // },
    // {
    //   code: `
    //     /**
    //      * @param {ab."cd ef".gh} cfg
    //      */
    //   `,
    //   options: [
    //     {
    //       propertyQuotes: null,
    //     },
    //   ],
    // },
    {
      code: `
        /**
         * @param {ab | cd} cfg
         */
      `,
      options: [
        {
          unionSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {ab|cd} cfg
         */
      `,
      options: [
        {
          unionSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param cfg
         */
      `,
    },
    {
      code: `
        /**
         * @param {{a: string; b: number}} cfg
         */
      `,
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon-and-linebreak',
          objectFieldSeparatorOptionalLinebreak: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {{
         *   a: string;
         *   b: number
         * }} cfg
         */
      `,
      options: [
        {
          objectFieldIndent: '  ',
          objectFieldSeparator: 'semicolon-and-linebreak',
          objectFieldSeparatorOptionalLinebreak: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {SomeType<T,U>} cfg
         */
      `,
      options: [
        {
          genericAndTupleElementSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {SomeType<T, U>} cfg
         */
      `,
      options: [
        {
          genericAndTupleElementSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {[string,number]} cfg
         */
      `,
      options: [
        {
          genericAndTupleElementSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {<T, U extends V=string, W=string>(x: T) => U} cfg
         */
      `,
      options: [
        {
          parameterDefaultValueSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a:3}} cfg
         */
      `,
      options: [
        {
          keyValuePostColonSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a : 3}} cfg
         */
      `,
      options: [
        {
          keyValuePostKeySpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a? : 3}} cfg
         */
      `,
      options: [
        {
          keyValuePostOptionalSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {[a:3]} cfg
         */
      `,
      options: [
        {
          keyValuePostColonSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {[a : 3]} cfg
         */
      `,
      options: [
        {
          keyValuePostKeySpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {[a? : 3]} cfg
         */
      `,
      options: [
        {
          keyValuePostOptionalSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {() =>void} cfg
         */
      `,
      options: [
        {
          arrowFunctionPostReturnMarkerSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {()=> void} cfg
         */
      `,
      options: [
        {
          arrowFunctionPreReturnMarkerSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{hello (): void}} cfg
         */
      `,
      options: [
        {
          postMethodNameSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{new(): void}} cfg
         */
      `,
      options: [
        {
          postNewSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{new (): void}} cfg
         */
      `,
      options: [
        {
          postNewSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {function() : void} cfg
         */
      `,
      options: [
        {
          functionOrClassPreReturnMarkerSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{new ():void}} cfg
         */
      `,
      options: [
        {
          functionOrClassPostReturnMarkerSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{method(a: string,b: number): void}} cfg
         */
      `,
      options: [
        {
          functionOrClassParameterSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{method<T> (a: T, b: number): void}} cfg
         */
      `,
      options: [
        {
          functionOrClassPostGenericSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{method<T,U>(a: T, b: U): void}} cfg
         */
      `,
      options: [
        {
          functionOrClassTypeParameterSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{"some-method"(a: string, b: number): void}} cfg
         */
      `,
      options: [
        {
          methodQuotes: 'double',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{a: string}} cfg
         */
      `,
      options: [
        {
          objectTypeBracketSpacing: '',
        },
      ],
    },
    {
      code: `
        /**
         * @typedef {{ a: boolean, b: string, c: number }} Example
         */
      `,
      options: [
        {
          objectFieldSeparator: 'comma-and-linebreak',
          objectFieldSeparatorTrailingPunctuation: true,
          objectTypeBracketSpacing: ' ',
          trailingPunctuationMultilineOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         * @typedef {{
         * a: boolean,
         * b: string,
         * c: number,
         * }} Example
         */
      `,
      options: [
        {
          objectFieldSeparator: 'comma-and-linebreak',
          objectFieldSeparatorTrailingPunctuation: true,
          objectTypeBracketSpacing: ' ',
          trailingPunctuationMultilineOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         * @template {string} K
         * @typedef {K extends keyof AllCodeGenerationSchemas ? AllCodeGenerationSchemas[K] : EXPECTED_ANY} CodeGenValue
         */
      `,
      options: [
        {
          objectFieldSeparator: 'comma-and-linebreak',
          objectFieldSeparatorTrailingPunctuation: true,
          objectTypeBracketSpacing: ' ',
          trailingPunctuationMultilineOnly: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {Array<string>} foo The foo
         */
        function quux (foo) {}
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
         * @param {readonly string[]} names The names.
         */
        function quux (names) {}
      `,
      options: [
        {
          arrayBrackets: 'angle',
        },
      ],
    },
    {
      code: `
        /**
         * @param {{}} cfg
         */
      `,
      options: [
        {
          objectFieldSeparatorTrailingPunctuation: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param {{}} cfg
         */
      `,
      options: [
        {
          objectTypeBracketSpacing: ' ',
        },
      ],
    },
    {
      code: `
        /**
         * @type {typeof someValue[]}
         */
      `,
      options: [
        {
          arrayBrackets: 'angle',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
        /**
         * @type {typeof Array<string>}
         */
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
        /**
         * @type {typeof someValue[][]}
         */
      `,
      options: [
        {
          arrayBrackets: 'angle',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
    {
      code: `
        /**
         * @type {typeof Array<string>[]}
         */
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
  ],
};
