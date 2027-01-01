import * as babelEslintParser from '@babel/eslint-parser';
import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * @param { string } cfg
         * @param {number} cfg.id
         */
        function render (cfg) {}
      `,
      errors: [
        {
          line: 3,
          message: '@param "cfg" with documented properties must not have type "string".',
        },
      ],
      options: [
        {
          disallowedRootTypes: [
            'string',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {boolean} cfg
         * @param {number} cfg.id
         * @param {number} stale.port
         */
        function render (cfg) {}
      `,
      errors: [
        {
          line: 5,
          message: '@param path declaration ("stale.port") root node name ("stale") does not match previous real parameter name ("cfg").',
        },
      ],
      options: [
        {
          disallowedRootTypes: [
            'boolean',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {boolean} cfg
         * @see related
         * @param {string} cfg.name
         * @param {boolean} cfg.ok
         */
        function render (cfg) {}
      `,
      errors: [
        {
          line: 3,
          message: '@param "cfg" with documented properties must not have type "boolean".',
        },
      ],
      options: [
        {
          disallowedRootTypes: [
            'boolean',
            'string',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {MyType} cfg
         * @param {string} cfg[].name
         */
        function render (cfg) {}
      `,
      errors: [
        {
          line: 3,
          message: '@param "cfg" with documented properties must not have type "MyType".',
        },
      ],
      options: [
        {
          disallowedRootTypes: [
            'MyType',
          ],
        },
      ],
    },
    {
      code: `
        export abstract class Repository<T> {
          /**
           * Finds an entity.
           * @param identifier The id.
           */
          abstract findById(id: string): Promise<T>;
        }
      `,
      errors: [
        {
          line: 5,
          message: 'Expected @param names to be "id". Got "identifier".',
          suggestions: [
            {
              desc: 'Rename @param "identifier" to "id".',
              output: `
        export abstract class Repository<T> {
          /**
           * Finds an entity.
           * @param id The id.
           */
          abstract findById(id: string): Promise<T>;
        }
      `,
            },
          ],
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          contexts: [
            'TSEmptyBodyFunctionExpression',
          ],
        },
      },
    },
    {
      code: `
        export class Store {
          /**
           * Gets an entity.
           * @param identifier The id.
           */
          get(id: string): string;
          get(id: number): string;
          get(id: string | number): string {
            return String(id);
          }
        }
      `,
      errors: [
        {
          line: 5,
          message: 'Expected @param names to be "id". Got "identifier".',
          suggestions: [
            {
              desc: 'Rename @param "identifier" to "id".',
              output: `
        export class Store {
          /**
           * Gets an entity.
           * @param id The id.
           */
          get(id: string): string;
          get(id: number): string;
          get(id: string | number): string {
            return String(id);
          }
        }
      `,
            },
          ],
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          contexts: [
            'TSEmptyBodyFunctionExpression',
          ],
        },
      },
    },
    {
      code: `
        declare class Client {
          /**
           * Fetches an entity.
           * @param identifier The id.
           */
          fetch(id: string): Promise<string>;
        }
      `,
      errors: [
        {
          line: 5,
          message: 'Expected @param names to be "id". Got "identifier".',
          suggestions: [
            {
              desc: 'Rename @param "identifier" to "id".',
              output: `
        declare class Client {
          /**
           * Fetches an entity.
           * @param id The id.
           */
          fetch(id: string): Promise<string>;
        }
      `,
            },
          ],
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      settings: {
        jsdoc: {
          contexts: [
            'TSEmptyBodyFunctionExpression',
          ],
        },
      },
    },
    {
      code: `
        /**
         * @param opts The options.
         * @param a The a.
         */
        function quux (a, {b}) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "a, opts". Got "opts, a".',
        },
      ],
    },
    {
      code: `
          /**
           * @param {string} first - First value.
           * @param {string} third - Third value.
           *   More details about the third value.
           * @param {string} second - Second value.
           *
           * Trailing text for the second value.
           */
          function quux (first, second, third) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Expected @param names to be "first, second, third". Got "first, third, second".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param {string} first - First value.
           * @param {string} second - Second value.
           *
           * Trailing text for the second value.
           * @param {string} third - Third value.
           *   More details about the third value.
           */
          function quux (first, second, third) {

          }
      `,
    },
    {
      code: `
          /**
           * @param bar number to return
           * @param this desc
           * @returns number returned back to caller
           */
          function foo(this: T, bar: number): number {
            console.log(this.name);
            return bar;
          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "this, bar". Got "bar, this".',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param this desc
           * @param bar number to return
           * @returns number returned back to caller
           */
          function foo(this: T, bar: number): number {
            console.log(this.name);
            return bar;
          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param extra
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: '@param "extra" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "extra".',
              output: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
            },
          ],
        },
      ],
      options: [
        {
          extraParams: true,
        },
      ],
      output: `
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
           * @param foo
           * @param extra
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: '@param "extra" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "extra".',
              output: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
            },
          ],
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @param {string} bar - A value.
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "foo". Got "bar".',
          suggestions: [
            {
              desc: 'Rename @param "bar" to "foo".',
              output: `
          /**
           * @param {string} foo - A value.
           */
          function quux (foo) {

          }
      `,
            },
          ],
        },
      ],
      options: [
        {
          badParamNames: true,
        },
      ],
      output: `
          /**
           * @param {string} foo - A value.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @param {string} bar - A value.
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "foo". Got "bar".',
          suggestions: [
            {
              desc: 'Rename @param "bar" to "foo".',
              output: `
          /**
           * @param {string} foo - A value.
           */
          function quux (foo) {

          }
      `,
            },
          ],
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo.value
           * @param bar
           */
          function quux (bar, foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "bar, foo". Got "foo, bar".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @param Foo
           */
          function quux (foo = 'FOO') {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "foo". Got "Foo".',
          suggestions: 1,
        },
      ],
    },
    {
      code: `
          /**
           * @arg Foo
           */
          function quux (foo = 'FOO') {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @arg names to be "foo". Got "Foo".',
          suggestions: 1,
        },
      ],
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
           * @param Foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "foo". Got "Foo".',
          suggestions: 1,
        },
      ],
    },
    {
      code: `
          /**
           * @param Foo.Bar
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message:
            '@param path declaration ("Foo.Bar") appears before any real parameter.',
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           * @param Foo.Bar
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message:
            '@param path declaration ("Foo.Bar") root node name ("Foo") does not match previous real parameter name ("foo").',
        },
      ],
    },
    {
      code: `
          /**
           * Assign the project to a list of employees.
           * @param {string} employees[].name - The name of an employee.
           * @param {string} employees[].department - The employee's department.
           */
          function assign (employees) {

          };
      `,
      errors: [
        {
          line: 4,
          message:
            '@param path declaration ("employees[].name") appears before any real parameter.',
        },
      ],
    },
    {
      code: `
          /**
           * Assign the project to a list of employees.
           * @param {string} employees[].name - The name of an employee.
           * @param {string} employees[].name - The employee's department.
           */
          function assign (employees) {

          };
      `,
      errors: [
        {
          line: 5,
          message: 'Duplicate @param "employees[].name"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * Assign the project to a list of employees.
           * @param {string} employees[].name - The name of an employee.
           */
          function assign (employees) {

          };
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo.bar
           * @param bar
           */
          function quux (bar, foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "bar, foo". Got "foo, bar".',
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           * @param bar
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message:
            '@param "bar" does not match an existing function parameter.',
          suggestions: 1,
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           * @param foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Duplicate @param "foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
      class bar {
          /**
           * @param foo
           * @param foo
           */
          quux (foo) {

          }
      }
      `,
      errors: [
        {
          line: 5,
          message: 'Duplicate @param "foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
      class bar {
          /**
           * @param foo
           */
          quux (foo) {

          }
      }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo
           */
          function quux (foo, bar) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Duplicate @param "foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param foo
           */
          function quux (foo, bar) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo
           */
          function quux (foo, foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Duplicate @param "foo"',
        },
      ],
      languageOptions: {
        sourceType: 'script',
      },
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param foo
           */
          function quux (foo, foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param cfg.foo
           */
          function quux ({foo}) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Duplicate @param "cfg.foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param cfg
           * @param cfg.foo
           */
          function quux ({foo}) {

          }
      `,
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param cfg.foo
           */
          function quux ({foo}) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Duplicate @param "cfg.foo"',
        },
      ],
      output: null,
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           */
          function quux ({foo, bar}) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "cfg.bar"',
        },
      ],
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param [cfg.foo]
           * @param baz
           */
          function quux ({foo}, baz) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Duplicate @param "cfg.foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param baz
           */
          function quux ({foo}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param [cfg.foo="with a default"]
           * @param baz
           */
          function quux ({foo, bar}, baz) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "cfg.bar"',
        },
      ],
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param [cfg.foo="with a default"]
           * @param baz
           */
          function quux ({foo}, baz) {

          }
      `,
      errors: [
        {
          line: 5,
          message: 'Duplicate @param "cfg.foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param baz
           */
          function quux ({foo}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param cfg
           * @param [cfg.foo="with a default"]
           * @param baz
           */
          function quux ({foo, bar}, baz) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "cfg.bar"',
        },
      ],
    },
    {
      code: `
          /**
           * @param args
           */
          function quux ({a, b}) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "args.a"',
        },
        {
          line: 3,
          message: 'Missing @param "args.b"',
        },
      ],
    },
    {
      code: `
          /**
           * @param args
           */
          function quux ({a, b} = {}) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "args.a"',
        },
        {
          line: 3,
          message: 'Missing @param "args.b"',
        },
      ],
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param prop
           */
          constructor(private property: string) {}
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Expected @param names to be "property". Got "prop".',
          suggestions: 1,
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param prop
           * @param prop.foo
           */
          constructor(prop: { foo: string, bar: string }) {}
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Missing @param "prop.bar"',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param prop
           * @param prop.foo
           * @param prop.bar
           */
          constructor(options: { foo: string, bar: string }) {}
        }
      `,
      errors: [
        {
          line: 4,
          message: '@param "prop" does not match parameter name "options"',
        },
        {
          line: 4,
          message: 'Missing @param "options.foo"',
        },
        {
          line: 4,
          message: 'Missing @param "options.bar"',
        },
        {
          line: 5,
          message: '@param "prop.foo" does not exist on prop',
        },
        {
          line: 6,
          message: '@param "prop.bar" does not exist on prop',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param options
           * @param options.foo
           * @param options.bar
           */
          constructor(options: { foo: string }) {}
        }
      `,
      errors: [
        {
          line: 6,
          message: '@param "options.bar" does not exist on options',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
          /**
           * @param foo
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Unexpected tag `@param`',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            param: false,
          },
        },
      },
    },
    {
      code: `
          /**
           * @param {Error} error Exit code
           * @param {number} [code = 1] Exit code
           */
          function quux (error, cde = 1) {
          };
      `,
      errors: [
        {
          line: 4,
          message:
            'Expected @param names to be "error, cde". Got "error, code".',
          suggestions: 1,
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           */
          function quux ([a, b] = []) {

          }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "foo."0""',
        },
        {
          line: 3,
          message: 'Missing @param "foo."1""',
        },
      ],
    },
    {
      code: `
      /**
       * @param options
       * @param options.foo
       */
      function quux ({foo, ...extra}) {
      }
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "options.extra"',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_018,
      },
      options: [
        {
          checkRestProperty: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param cfg.bar
           * @param cfg.extra
           */
          function quux ({foo, ...extra}) {

          }
      `,
      errors: [
        {
          line: 5,
          message: '@param "cfg.bar" does not exist on cfg',
        },
      ],
      languageOptions: {
        ecmaVersion: 2_018,
      },
      options: [
        {
          checkRestProperty: true,
        },
      ],
    },
    {
      code: `
      /**
       * Converts an SVGRect into an object.
       * @param {SVGRect} bbox - a SVGRect
       */
      const bboxToObj = function ({x, y, width, height}) {
        return {x, y, width, height};
      };
      `,
      errors: [
        {
          line: 4,
          message: 'Missing @param "bbox.x"',
        },
        {
          line: 4,
          message: 'Missing @param "bbox.y"',
        },
        {
          line: 4,
          message: 'Missing @param "bbox.width"',
        },
        {
          line: 4,
          message: 'Missing @param "bbox.height"',
        },
      ],
      options: [
        {
          checkTypesPattern: 'SVGRect',
        },
      ],
    },
    {
      code: `
      /**
       * Converts an SVGRect into an object.
       * @param {object} bbox - a SVGRect
       */
      const bboxToObj = function ({x, y, width, height}) {
        return {x, y, width, height};
      };
      `,
      errors: [
        {
          line: 4,
          message: 'Missing @param "bbox.x"',
        },
        {
          line: 4,
          message: 'Missing @param "bbox.y"',
        },
        {
          line: 4,
          message: 'Missing @param "bbox.width"',
        },
        {
          line: 4,
          message: 'Missing @param "bbox.height"',
        },
      ],
    },
    {
      code: `
      module.exports = class GraphQL {
        /**
         * @param fetchOptions
         * @param cacheKey
         */
        fetch = ({ url, ...options }, cacheKey) => {
        }
      };
      `,
      errors: [
        {
          line: 4,
          message: 'Missing @param "fetchOptions.url"',
        },
        {
          line: 4,
          message: 'Missing @param "fetchOptions.options"',
        },
      ],
      languageOptions: {
        parser: babelEslintParser,
      },
      options: [
        {
          checkRestProperty: true,
        },
      ],
    },
    {
      code: `
      /**
       * Testing
       *
       * @param options
       * @param options.one One
       * @param options.two Two
       * @param options.four Four
       */
      function testingEslint(options: {
        one: string;
        two: string;
        three: string;
      }): string {
        return one + two + three;
      }
      `,
      errors: [
        {
          line: 5,
          message: 'Missing @param "options.three"',
        },
        {
          line: 8,
          message: '@param "options.four" does not exist on options',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           *
           */
          function quux() {

          }
      `,
      errors: [
        {
          line: 1,
          message: 'Cannot add "name" to `require` with the tag\'s `name` set to `false`',
        },
      ],
      settings: {
        jsdoc: {
          structuredTags: {
            see: {
              name: false,
              required: [
                'name',
              ],
            },
          },
        },
      },
    },
    {
      code: `
          /**
           * @param root
           * @param foo
           */
          function quux ({foo, bar}, baz) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Expected @param names to be "root, baz". Got "root, foo".',
          suggestions: 1,
        },
      ],
      options: [
        {
          checkDestructured: false,
        },
      ],
    },
    {
      code: `
      /**
       * Description.
       * @param {Object} options
       * @param {FooBar} foo
       */
      function quux ({ foo: { bar } }) {}
      `,
      errors: [
        {
          line: 4,
          message: 'Missing @param "options.foo"',
        },
        {
          line: 4,
          message: 'Missing @param "options.foo.bar"',
        },
      ],
    },
    {
      code: `
      /**
       * Description.
       * @param {Object} options
       * @param options.foo
       */
      function quux ({ foo: { bar } }) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Missing @param "options.foo.bar"',
        },
      ],
    },
    {
      code: `
      /**
       * Description.
       * @param {object} options Options.
       * @param {object} options.foo A description.
       * @param {object} options.foo.bar
       */
      function foo({ foo: { bar: { baz } }}) {}
      `,
      errors: [
        {
          line: 6,
          message: 'Missing @param "options.foo.bar.baz"',
        },
      ],
    },
    {
      code: `
      /**
      * Returns a number.
      * @param {Object} props Props.
      * @param {Object} props.prop Prop.
      * @param {string} props.prop.a String.
      * @param {string} props.prop.b String.
      * @return {number} A number.
      */
      export function testFn1 ({ prop = { a: 1, b: 2 } }) {
      }
      `,
      errors: [
        {
          line: 6,
          message: '@param "props.prop.a" does not exist on props',
        },
        {
          line: 7,
          message: '@param "props.prop.b" does not exist on props',
        },
      ],
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          useDefaultObjectProperties: false,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} cfg
           * @param {string} cfg.foo
           * @param {string} cfg.bar
           * @param {object} cfg.extra
           */
          function quux ({foo}) {

          }
      `,
      errors: [
        {
          line: 5,
          message: '@param "cfg.bar" does not exist on cfg',
        },
        {
          line: 6,
          message: '@param "cfg.extra" does not exist on cfg',
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} cfg
           * @param {string} cfg.foo
           * @param {string} cfg.bar
           * @param {object} cfg.extra
           */
          function quux ({foo}) {

          }
      `,
      errors: [
        {
          line: 5,
          message: '@param "cfg.bar" does not exist on cfg',
        },
        {
          line: 6,
          message: '@param "cfg.extra" does not exist on cfg',
        },
      ],
      options: [
        {
          disableExtraPropertyReporting: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} root
           * @param {object} root.cfg
           * @param {object} root.cfg.a
           * @param {string} root.cfg.a.foo
           * @param {string} root.cfg.a.bar
           * @param {object} root.cfg.a.extra
           */
          function quux ({cfg: {a: {foo}}}) {

          }
      `,
      errors: [
        {
          line: 7,
          message: '@param "root.cfg.a.bar" does not exist on root',
        },
        {
          line: 8,
          message: '@param "root.cfg.a.extra" does not exist on root',
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} root
           * @param {object} root.cfg
           * @param {object} root.cfg.a
           * @param {string} root.cfg.a.foo
           * @param {string} root.cfg.a.bar
           * @param {object} root.cfg.a.extra
           */
          function quux ({cfg: {a: {foo}}}) {

          }
      `,
      errors: [
        {
          line: 7,
          message: '@param "root.cfg.a.bar" does not exist on root',
        },
        {
          line: 8,
          message: '@param "root.cfg.a.extra" does not exist on root',
        },
      ],
      options: [
        {
          disableExtraPropertyReporting: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} root
           * @param {object} root.cfg
           * @param {string} root.cfg.foo
           * @param {string} root.cfg.bar
           * @param {object} root.cfg.extra
           */
          function quux ({cfg}) {

          }
      `,
      errors: [
        {
          line: 5,
          message: '@param "root.cfg.foo" does not exist on root',
        },
        {
          line: 6,
          message: '@param "root.cfg.bar" does not exist on root',
        },
        {
          line: 7,
          message: '@param "root.cfg.extra" does not exist on root',
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           * @param foo
           *   on another line
           */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: 'Duplicate @param "foo"',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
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
       * @param barr This is the description of bar. Oops, we misspelled "bar" as "barr".
       */
      declare function foo(bar: number)
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "bar". Got "barr".',
          suggestions: 1,
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param foo
         * @param foo.bar
         */
        function quux (bar, foo) {
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "bar, foo". Got "foo".',
          suggestions: [],
        },
      ],
      options: [
        {
          disableMissingParamChecks: false,
        },
      ],
    },
    {
      code: `
        /**
         * @param foo
         */
        function quux (bar, baz) {
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "bar, baz". Got "foo".',
          suggestions: 1,
        },
      ],
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param bar
         * @param foo
         */
        function quux (foo, bar) {
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "foo, bar". Got "bar, foo".',
        },
      ],
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param foo
         * @param bar
         */
        function quux (foo) {
        }
      `,
      errors: [
        {
          line: 4,
          message: '@param "bar" does not match an existing function parameter.',
          suggestions: 1,
        },
      ],
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
        export interface B {
            /**
             * @param paramA Something something
             */
            methodB(paramB: string): void
        };
      `,
      errors: [
        {
          line: 4,
          message: 'Expected @param names to be "paramB". Got "paramA".',
          suggestions: 1,
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        interface A {
          /**
           * @param params Values for the placeholders
           */
          getText(key: string, ...params: string[]): string
        }
      `,
      errors: [
        {
          line: 4,
          message: 'Expected @param names to be "key, ...params". Got "params".',
          suggestions: [],
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param arg Arg
         */
        export function fn(...[type, arg]: FnArgs): void {
          // ...
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param name to be "type". Got "arg".',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        interface Foo {
          /** @param wrongNameA ... */
          method(name1: string): void
          /** @param wrongNameB ... */
          arrow: (name2: string) => void
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "name1". Got "wrongNameA".',
          suggestions: 1,
        },
        {
          line: 5,
          message: 'Expected @param names to be "name2". Got "wrongNameB".',
          suggestions: 1,
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        /**
         * @param b
         * @param a */
        function quux (a, b) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "a, b". Got "b, a".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * @param a
         * @param b
         */
        function quux (a, b) {}
      `,
    },
    {
      code: `
        /**
         * @param b
         * @param a Some text
         *   continued here */
        function quux (a, b) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "a, b". Got "b, a".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
        /**
         * @param a Some text
         *   continued here
         * @param b
         */
        function quux (a, b) {}
      `,
    },
    {
      code: '/**\r\n * @param b\r\n * @param a */\r\nfunction quux (a, b) {}',
      errors: [
        {
          line: 2,
          message: 'Expected @param names to be "a, b". Got "b, a".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: '/**\r\n * @param a\r\n * @param b\r\n */\r\nfunction quux (a, b) {}',
    },
    {
      code: `
          /**
           * @param foo Foo.
           * @param bar Bar. */
          function quux (foo) {

          }
      `,
      errors: [
        {
          line: 4,
          message: '@param "bar" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "bar".',
              output: `
          /**
           * @param foo Foo.
           */
          function quux (foo) {

          }
      `,
            },
          ],
        },
      ],
      options: [
        {
          extraParams: true,
        },
      ],
      output: `
          /**
           * @param foo Foo.
           */
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /** @param b The b
           * @param a The a
           */
          function quux (a, b) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected @param names to be "a, b". Got "b, a".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param a The a
           * @param b The b
           */
          function quux (a, b) {}
      `,
    },
    {
      code: `
          /** @param c The c
           * @param a The a
           * @param b The b
           */
          function quux (a, b, c) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected @param names to be "a, b, c". Got "c, a, b".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param a The a
           * @param b The b
           * @param c The c
           */
          function quux (a, b, c) {}
      `,
    },
    {
      code: `
          /** @param {number} b The b
           *   value.
           * @param {number} a The a.
           */
          function quux (a, b) {}
      `,
      errors: [
        {
          line: 2,
          message: 'Expected @param names to be "a, b". Got "b, a".',
        },
      ],
      options: [
        {
          enableFixer: true,
        },
      ],
      output: `
          /**
           * @param {number} a The a.
           * @param {number} b The b
           *   value.
           */
          function quux (a, b) {}
      `,
    },
    {
      code: `
          /**
           * @param {number} [count=1] How many.
           */
          function quux (total) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "total". Got "count".',
          suggestions: [
            {
              desc: 'Rename @param "count" to "total".',
              output: `
          /**
           * @param {number} [total=1] How many.
           */
          function quux (total) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          badParamNames: true,
        },
      ],
      output: `
          /**
           * @param {number} [total=1] How many.
           */
          function quux (total) {}
      `,
    },
    {
      code: `
          /**
           * @param {string} label The label.
           */
          function quux (id, label) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "id, label". Got "label".',
        },
      ],
      options: [
        {
          badParamNames: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} options Options.
           * @param {boolean} options.verbose Verbose.
           */
          function quux (opts) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "opts". Got "options".',
          suggestions: [
            {
              desc: 'Rename @param "options" to "opts".',
              output: `
          /**
           * @param {object} opts Options.
           * @param {boolean} opts.verbose Verbose.
           */
          function quux (opts) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          badParamNames: true,
        },
      ],
      output: `
          /**
           * @param {object} opts Options.
           * @param {boolean} opts.verbose Verbose.
           */
          function quux (opts) {}
      `,
    },
    {
      code: `
          /**
           * @param a A.
           * @param b B.
           * @param b.c C.
           */
          function quux (a) {}
      `,
      errors: [
        {
          line: 4,
          message: '@param "b" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "b".',
              output: `
          /**
           * @param a A.
           */
          function quux (a) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          extraParams: true,
        },
      ],
      output: `
          /**
           * @param a A.
           */
          function quux (a) {}
      `,
    },
    {
      code: `
          /**
           * @param {object[]} employees The employees.
           * @param {string} employees[].name The name.
           */
          function quux (staff) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "staff". Got "employees".',
          suggestions: [
            {
              desc: 'Rename @param "employees" to "staff".',
              output: `
          /**
           * @param {object[]} staff The employees.
           * @param {string} staff[].name The name.
           */
          function quux (staff) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          badParamNames: true,
        },
      ],
      output: `
          /**
           * @param {object[]} staff The employees.
           * @param {string} staff[].name The name.
           */
          function quux (staff) {}
      `,
    },
    {
      code: `
          /**
           * @param {string} a The a.
           * @param {object[]} employees The employees.
           * @param {string} employees[].name The name.
           */
          function quux (a) {}
      `,
      errors: [
        {
          line: 4,
          message: '@param "employees" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "employees".',
              output: `
          /**
           * @param {string} a The a.
           */
          function quux (a) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          extraParams: true,
        },
      ],
      output: `
          /**
           * @param {string} a The a.
           */
          function quux (a) {}
      `,
    },
    {
      code: `
        /**
         * @param patsh
         */
        function quux (id: string, patch: { a?: string }) {
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "id, patch". Got "patsh".',
          suggestions: 1,
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} payload - The payload.
           */
          function quux ($$payload) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param names to be "$$payload". Got "payload".',
          suggestions: [
            {
              desc: 'Rename @param "payload" to "$$payload".',
              output: `
          /**
           * @param {object} $$payload - The payload.
           */
          function quux ($$payload) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          badParamNames: true,
        },
      ],
      output: `
          /**
           * @param {object} $$payload - The payload.
           */
          function quux ($$payload) {}
      `,
    },
    {
      code: `
          /**
           * @param {number} time The time in seconds.
           * @param {object} frame The frame.
           */
          function update (time /*, camera */) {}
      `,
      errors: [
        {
          line: 4,
          message: '@param "frame" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "frame".',
              output: `
          /**
           * @param {number} time The time in seconds.
           */
          function update (time /*, camera */) {}
      `,
            },
          ],
        },
      ],
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} options The options.
           */
          function render ({scale} /* options */) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Missing @param "options.scale"',
        },
      ],
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {number} time The time in seconds.
           * @param {object} frame The frame.
           */
          const update = time => (/* frame */ time);
      `,
      errors: [
        {
          line: 4,
          message: '@param "frame" does not match an existing function parameter.',
          suggestions: [
            {
              desc: 'Remove the extra @param "frame".',
              output: `
          /**
           * @param {number} time The time in seconds.
           */
          const update = time => (/* frame */ time);
      `,
            },
          ],
        },
      ],
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param a A
         */
        function quux (...[, b]) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Expected @param name to be "b". Got "a".',
        },
      ],
    },
    {
      code: `
          /**
           * @overload
           * @param {string} foo
           * @returns {string}
           *
           * @param {string} foo
           * @param {string} foo
           * @returns {string}
           */
          function quux (foo) {}
      `,
      errors: [
        {
          line: 8,
          message: 'Duplicate @param "foo"',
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
         * @param use
         * @param info
         */
        const fixture = async ({}, use, workerInfo) => {};
      `,
      errors: [
        {
          line: 4,
          message: 'Expected @param names to be "use, workerInfo". Got "use, info".',
          suggestions: [
            {
              desc: 'Rename @param "info" to "workerInfo".',
              output: `
        /**
         * @param use
         * @param workerInfo
         */
        const fixture = async ({}, use, workerInfo) => {};
      `,
            },
          ],
        },
      ],
    },
  ],
  valid: [
    {
      code: `
        /**
         * @param props
         * @param props.'data-id'
         * @param props.'data-id'.value
         */
        function quux ({'data-id': {value}}) {}
      `,
    },
    {
      code: `
        /**
         * @param props
         * @param props.id
         */
        function quux ({id, 'data id': {value}}) {}
      `,
    },
    {
      code: `
        /**
         * @param props
         * @param [props.'data id']
         * @param [props.'data id'.value]
         */
        function quux ({'data id': {value}}) {}
      `,
    },
    {
      code: `
        /**
         * @param {boolean} cfg
         * @param {string} cfg.name
         */
        function render (cfg) {}
      `,
    },
    {
      code: `
        /**
         * @param {string} title
         * @param {object} cfg
         * @param {string} cfg.name
         */
        function render (title, cfg) {}
      `,
      options: [
        {
          disallowedRootTypes: [
            'string',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {Array<string>} cfg
         * @param {number} cfg.length
         */
        function render (cfg) {}
      `,
      options: [
        {
          disallowedRootTypes: [
            'string',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * @param {string} cfg
         * @param {number} cfg.length
         */
        function render (cfg) {}
      `,
      options: [
        {
          checkDestructured: false,
          disallowedRootTypes: [
            'string',
          ],
        },
      ],
    },
    {
      code: `
        /**
         * Renders the button.
         * @param props The props.
         * @param props.title The title.
         * @param props."aria-label" The label.
         */
        function render (props: {title: string; 'aria-label': string}) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           * @param bar
           * @param foo
           */
          function quux (foo, bar) {

          }
      `,
      options: [
        {
          badParamOrder: false,
          enableFixer: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param foo
           * @param foo
           */
          function quux (foo) {

          }
      `,
      options: [
        {
          duplicateParams: false,
          enableFixer: true,
        },
      ],
    },
    {
      code: `
          /**
           *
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
          function quux (foo) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param bar
           */
          function quux (foo, bar) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param bar
           */
          function quux (foo, bar, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo.foo
           * @param bar
           */
          function quux (foo, bar) {

          }
      `,
    },
    {
      code: `
          /**
           * @param args
           */
          function quux (...args) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo.a
           * @param foo.b
           */
          function quux ({a, b}) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo.a
           * @param foo.b
           */
          function quux ({"a": A, b}) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo."a"
           * @param foo.b
           */
          function quux ({a: A, b}) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo."a-b"
           * @param foo.b
           */
          function quux ({"a-b": A, b}) {

          }
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param foo.bar
           * @param foo.baz
           * @param bar
           */
          function quux (foo, bar) {

          }
      `,
    },
    {
      code: `
          /**
           * Assign the project to a list of employees.
           * @param {object[]} employees - The employees who are responsible for the project.
           * @param {string} employees[].name - The name of an employee.
           * @param {string} employees[].department - The employee's department.
           */
          function assign (employees) {

          };
      `,
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param property
           */
          constructor(private property: string) {}
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param options
           * @param options.foo
           * @param options.bar
           */
          constructor(options: { foo: string, bar: string }) {}
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param options
           * @param options.foo
           * @param options.bar
           */
          constructor({ foo, bar }: { foo: string, bar: string }) {}
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        export class SomeClass {
          /**
           * @param options
           * @param options.foo
           * @param options.bar
           */
          constructor({ foo, bar }: { foo: string, bar: string }) {}
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
          /**
           * @param {Error} error Exit code
           * @param {number} [code = 1] Exit code
           */
          function quux (error, code = 1) {
          };
      `,
    },
    {
      code: `
          /**
           * @param foo
           * @param bar
           */
          function quux (foo) {

          }
      `,
      options: [
        {
          allowExtraTrailingParamDocs: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param baz
           */
          function quux ({foo}, baz) {

          }
      `,
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param cfg2
           */
          function quux ({foo}, cfg2) {

          }
      `,
    },
    {
      code: `
          /**
           * @param cfg
           * @param cfg.foo
           * @param baz
           * @param baz.cfg
           */
          function quux ({foo}, {cfg}) {

          }
      `,
    },
    {
      code: `
      /**
       * @param options
       * @param options.foo
       */
      function quux ({foo, ...extra}) {
      }
      `,
      languageOptions: {
        ecmaVersion: 2_018,
      },
    },
    {
      code: `
          /**
           * @param foo
           * @param bar
           */
          function quux (foo, bar, ...extra) {

          }
      `,
    },
    {
      code: `
      /**
       * Converts an SVGRect into an object.
       * @param {SVGRect} bbox - a SVGRect
       */
      const bboxToObj = function ({x, y, width, height}) {
        return {x, y, width, height};
      };
      `,
    },
    {
      code: `
      /**
      * Converts an SVGRect into an object.
      * @param {object} bbox - a SVGRect
      */
      const bboxToObj = function ({x, y, width, height}) {
        return {x, y, width, height};
      };
      `,
      options: [
        {
          checkTypesPattern: 'SVGRect',
        },
      ],
    },
    {
      code: `
      class CSS {
        /**
         * Set one or more CSS properties for the set of matched elements.
         *
         * @param {Object} propertyObject - An object of property-value pairs to set.
         */
        setCssObject(propertyObject: {[key: string]: string | number}): void {
        }
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * Logs a string.
       *
       * @param input - String to output.
       */
      export default function (input: {
        [foo: string]: { a: string; b: string };
      }): void {
        input;
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      export class Thing {
        foo: any;

        /**
         * @param {} C
         */
        constructor(C: { new (): any }) {
          this.foo = new C();
        }
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
          /**
           * @param foo
           * @param root
           */
          function quux (foo, {bar}) {

          }
      `,
      options: [
        {
          checkDestructured: false,
        },
      ],
    },
    {
      code: `
      class A {
        /**
         * Show a prompt.
         * @param hideButton true if button should be hidden, false otherwise
         * @param onHidden delegate to call when the prompt is hidden
         */
        public async showPrompt(hideButton: boolean, onHidden: {(): void}): Promise<void>
        {
        }
      }
`,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
      /**
       * Description.
       * @param {Object} options Options.
       * @param {FooBar} options.foo foo description.
       */
      function quux ({ foo: { bar }}) {}
      `,
    },
    {
      code: `
      /**
       * Description.
       * @param {FooBar} options
       * @param {Object} options.foo
       */
      function quux ({ foo: { bar } }) {}
      `,
      options: [
        {
          checkTypesPattern: 'FooBar',
        },
      ],
    },
    {
      code: `
      /**
       * Description.
       * @param {Object} options
       * @param {FooBar} options.foo
       * @param {FooBar} options.baz
       */
      function quux ({ foo: { bar }, baz: { cfg } }) {}
      `,
    },
    {
      code: `
      /**
       * Item
       *
       * @param {object} props
       * @param {object} props.data - case data
       * @param {string} props.data.className - additional css class
       * @param props.val
       */
      export default function Item({
        data: {
          className,
        } = {},
        val = 4
      }) {
      }
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
    {
      code: `
      /**
       * @param obj
       * @param obj.data
       * @param obj.data."0"
       * @param obj.data."1"
       * @param obj.data."2"
       * @param obj.defaulting
       * @param obj.defaulting."0"
       * @param obj.defaulting."1"
       */
      function Item({
        data: [foo, bar, ...baz],
        defaulting: [quux, xyz] = []
      }) {
      }
      `,
    },
    {
      code: `
      /**
      * Returns a number.
      * @param {Object} props Props.
      * @param {Object} props.prop Prop.
      * @param {string} props.prop.a String.
      * @param {string} props.prop.b String.
      * @return {number} A number.
      */
      export function testFn1 ({ prop = { a: 1, b: 2 } }) {
      }
      `,
      languageOptions: {
        sourceType: 'module',
      },
      options: [
        {
          useDefaultObjectProperties: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} root
           * @param {object} root.cfg
           * @param {string} root.cfg.foo
           * @param {string} root.cfg.bar
           * @param {object} root.cfg.extra
           */
          function quux ({cfg}) {

          }
      `,
      options: [
        {
          disableExtraPropertyReporting: true,
        },
      ],
    },
    {
      code: `
      class A {
          /**
           * @param cfg
           * @param cfg.abc
           */
          constructor({
              [new.target.prop]: cX,
              abc
          }) {
          }
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      /**
       * @param root
       * @param root."0" Ignored
       * @param root."1" Our "b"
       */
      const foo = ([, b]) => b;
      `,
    },
    {
      code: `
      /**
       * @param arg1 This is the description for arg1.
       */
      function foo(this: void, arg1: number): void;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      declare global {
        /**
         * @param arg1 This is the number for foo.
         */
        function foo(this: void, arg1: number): void;
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      class A {
        /**
         * Helper function
         * @param collisionFunc
         */
        public registerCustomPickup(
          collisionFunc: (this: void, player: EntityPlayer) => boolean = () => true,
        ): void {}
       }
      `,
      ignoreReadme: true,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      class A {
        /**
         * Helper function
         * @param collisionFunc
         */
        @Exported
        public registerCustomPickup(
          collisionFunc: (this: void, player: EntityPlayer) => boolean = () => true,
        ): void {}
       }
      `,
      ignoreReadme: true,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
      declare global {
        /**
         * @param r Range is 0-1.
         * @param g Range is 0-1.
         * @param b Range is 0-1.
         */
        function Color(
          this: void,
          r: float,
          g: float,
          b: float,
        ): Color;
      }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param this desc
         * @param bar number to return
         * @returns number returned back to caller
         */
        function foo(this: T, bar: number): number {
          console.log(this.name);
          return bar;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param bar number to return
         * @param this desc
         * @returns number returned back to caller
         */
        function foo(this: T, bar: number): number {
          console.log(this.name);
          return bar;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          badParamOrder: false,
        },
      ],
    },
    {
      code: `
        /**
         * Documentation
         */
        function quux (foo, bar) {
        }
      `,
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param bar
         * @param bar.baz
         */
        function quux (foo, bar) {
        }
      `,
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param foo
         */
        function quux (foo, bar) {
        }
      `,
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param type Type
         * @param arg Arg
         */
        export function fn(...[type, arg]: FnArgs): void {
          // ...
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        /**
         * @param c c
         * @param d d
         */
        const inner = (c: number, d: string): void => {
          console.log(c);
          console.log(d);
        };
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
      settings: {
        jsdoc: {
          contexts: [
            'VariableDeclaration',
          ],
        },
      },
    },
    {
      code: `
        const emit = defineEmits<{
          /**
           * Fired when an editable field is submitted.
           * @param index the index of the editable field
           */
          submitField: [index: number];
        }>();
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /** @typedef {string} Foo */
      `,
      ignoreReadme: true,
      settings: {
        jsdoc: {
          contexts: [
            'any',
          ],
        },
      },
    },
    {
      code: `
        const key = 'id';
        /**
         * @param root0
         * @param root0.b
         */
        function quux ({[key]: a, b}) {}
      `,
    },
    {
      code: `
        /**
         * Desc.
         * @param a A
         * @param type Type
         * @param arg Arg
         */
        export function fn(a: string, ...[type, arg]: FnArgs): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        /**
         * Desc.
         * @param opts Opts
         * @param opts.x X
         * @param type Type
         * @param arg Arg
         */
        export function fn({x}: Opts, ...[type, arg]: FnArgs): void {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
        /**
         * Draws a shape.
         * @param canvas The canvas.
         * @param callback Called when done.
         */
        function quux (canvas, {color}, callback) {}
      `,
    },
    {
      code: `
        /**
         * @param a The a.
         * @param c The c.
         */
        function quux (a, {b}, c) {}
      `,
    },
    {
      code: `
        /**
         * Handles it.
         * @param a The a.
         */
        export function quux(this: {count: number}, a: string) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Handles it.
         * @param this The context.
         * @param a The a.
         */
        export function quux(this: {count: number}, a: string) {}
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @param patch
         */
        function quux (id: string, patch: { a?: string }) {
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          disableMissingParamChecks: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} frame The frame.
           */
          function update (/* frame */) {}
      `,
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param {object} renderer The renderer.
           * @param {number} time The time in seconds.
           * @param {object} frame The frame.
           * @param {number} frame.id The ID of the frame.
           * @param {boolean} [force] Whether to update anyway.
           */
          function update (renderer, /* time, frame, */ force) {}
      `,
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          class Clock {
            /**
             * @param {number} time The time in seconds.
             * @param {object} frame The frame.
             */
            update (
              time,
              // frame,
            ) {}
          }
      `,
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          interface Clock {
            /**
             * @param time The time in seconds.
             * @param frame The frame.
             */
            update: <T extends (x: string) => void>(time: number /*, frame?: Frame */) => void;
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          /**
           * @param time The time in seconds.
           */
          declare function update (/* time: number */): (x: string) => void;
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
          interface Clock {
            /**
             * @param time The time in seconds.
             */
            update(/* time: number */);
          }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
      options: [
        {
          allowCommentedOutParams: true,
        },
      ],
    },
    {
      code: `
        /**
         * @param b B
         * @param c C
         * @param d D
         */
        function quux (...[, b, c = 1, ...d]) {}
      `,
    },
    {
      code: `
        /**
         * @param b B
         */
        function quux (...[{a}, b]) {}
      `,
    },
    {
      code: `
          /**
           * Visit nodes.
           *
           * @overload
           * @param {Tree} tree
           *   Tree to traverse.
           * @param {Test} check
           *   Test.
           * @param {Visitor} visitor
           *   Handle each node.
           * @returns {undefined}
           *   Nothing.
           *
           * @overload
           * @param {Tree} tree
           * @param {Visitor} visitor
           * @returns {undefined}
           *
           * @param {Tree} tree
           * @param {Test | Visitor} testOrVisitor
           * @param {Visitor} [maybeVisitor]
           * @returns {undefined}
           */
          function visit (tree, testOrVisitor, maybeVisitor) {}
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
         * @param use
         * @param workerInfo
         */
        const fixture = async ({}, use, workerInfo) => {};
      `,
    },
    {
      code: `
        /**
         * @param fixtures
         * @param use
         * @param workerInfo
         */
        const fixture = async ({}, use, workerInfo) => {};
      `,
    },
    {
      code: `
        /**
         * @param first
         * @param second
         */
        const fixture = ({}, ...[first, second]) => {};
      `,
    },
    {
      code: `
        /**
         * @param root1
         * @param root1.page
         * @param root1.title
         */
        const fixture = ([], {page, title}) => {};
      `,
    },
    {
      code: `
          /**
           * @overload
           * @this {Foo}
           * @param {string} foo
           * @returns {string}
           *
           * @overload
           * @param {number} foo
           * @this {Foo}
           * @param {number} bar
           * @returns {number}
           *
           * @this {Foo}
           * @param {string | number} foo
           * @param {number} [bar]
           * @returns {string | number}
           */
          function quux (foo, bar) {
            return foo;
          }
      `,
      settings: {
        jsdoc: {
          mode: 'typescript',
        },
      },
    },
  ],
});
