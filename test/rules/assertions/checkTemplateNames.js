import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * @template T
         * @template {keyof T} K
         * @param {string} x
         * @returns {void}
         */
        function quux (x) {}
      `,
      errors: [
        {
          line: 4,
          message: '@template K not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        type Pairs<X, Y> = [X, Y | undefined];
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export type Pairs<X, Y> = [X, Y | undefined];
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @typedef {[X, Y | undefined]} Pairs
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export type Pairs = [number, undefined];
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @typedef {[undefined]} Pairs
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
        /**
         * @template D, U, V
         */
        export type Extras<D, U> = [D, U | undefined];
      `,
      errors: [
        {
          line: 3,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D, U, V
         * @typedef {[D, U | undefined]} Extras
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template V not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @typedef Pairs
         * @property {V} foo
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        interface GenericIdentityFn<Type> {
          (arg: Type): Type;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export interface GenericIdentityFn<Type> {
          (arg: Type): Type;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export default interface GenericIdentityFn<Type> {
          (arg: Type): Type;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        function identity<Type>(arg: Type): Type {
          return arg;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export function identity<Type>(arg: Type): Type {
          return arg;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template T
         * @template K
         * @typedef {T["K"]} ValueOfK
         */
      `,
      errors: [
        {
          line: 4,
          message: '@template K not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export default function identity<Type>(arg: Type): Type {
          return arg;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        class GenericNumber<NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export class GenericNumber<NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export default class GenericNumber<NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export default class <NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @callback
         * @returns {[X, Y | undefined]}
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @function
         * @returns {[X, Y | undefined]}
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @function
         * @param {[X, Y | undefined]} someParam
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template D not in use',
        },
        {
          line: 4,
          message: '@template V not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Unexpected tag `@template`',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            template: false,
          },
        },
      },
    },
    {
      code: `
        /**
         * @template [T = string]
         * @template [U = number]
         * @typedef {[T]} Single
         */
      `,
      errors: [
        {
          line: 4,
          message: '@template U not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @template U
         * @this {T}
         * @returns {void}
         */
        function quux () {}
      `,
      errors: [
        {
          line: 4,
          message: '@template U not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @arg {string} a
         * @return {string}
         */
        function quux (a) {}
      `,
      errors: [
        {
          line: 3,
          message: '@template T not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @typedef {object} Pair
         * @prop {string} first
         */
      `,
      errors: [
        {
          line: 3,
          message: '@template T not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @throws {T}
         */
        function quux () {}
      `,
      errors: [
        {
          line: 3,
          message: '@template T not in use',
        },
      ],
      settings: {
        jsdoc: {
          tagNamePreference: {
            throws: false,
          },
        },
      },
    },
    // The type can't be parsed, but `Unused` is not written in it
    {
      code: `
        /**
         * @template Options
         * @template Unused
         * @typedef {{create(options: Options, targets: readonly string[] | undefined): void}} Entry
         */
      `,
      errors: [
        {
          line: 4,
          message: '@template Unused not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @template U
         */
        class Box {
          constructor () {
            // {U}
            /* @type {U} */
            /** @type {T[]} */
            this.items = [];
          }
        }
      `,
      errors: [
        {
          line: 4,
          message: '@template U not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @template U
         */
        function createStack () {
          // {U}
          /* @type {U} */
          /** @type {T[]} */
          const items = [];

          return items;
        }
      `,
      errors: [
        {
          line: 4,
          message: '@template U not in use',
        },
      ],
    },
    {
      code: `
        /**
         * @template T
         * @template U
         */
        function createQueue () {
          /** @typedef {T[]} Items */

          return /** @satisfies {Items} */ ([]);
        }
      `,
      errors: [
        {
          line: 4,
          message: '@template U not in use',
        },
      ],
    },
  ],
  valid: [
    {
      code: `
        /**
         * @template D
         * @template V
         */
        export type Pairs<D, V> = [D, V | undefined];
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @typedef {[D, V | undefined]} Pairs
         */
      `,
    },
    {
      code: `
        /**
         * @template D, U, V
         */
        export type Extras<D, U, V> = [D, U, V | undefined];
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D, U, V
         * @typedef {[D, U, V | undefined]} Extras
         */
      `,
    },
    {
      code: `
        /**
         * @template X
         * @typedef {[D, U, V | undefined]} Extras
         * @typedef {[D, U, V | undefined]} Extras
         */
      `,
    },
    {
      code: `
        /**
         * @typedef Foo
         * @prop {string} bar
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         * @template {keyof T} K
         * @typedef {T[K]} ValueOf
         */
      `,
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @typedef Pairs
         * @property {D} foo
         * @property {V} bar
         */
      `,
    },
    {
      code: `
        /**
         * @template Type
         */
        interface GenericIdentityFn<Type> {
          (arg: Type): Type;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template Type
         */
        export interface GenericIdentityFn<Type> {
          (arg: Type): Type;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template Type
         */
        export default interface GenericIdentityFn<Type> {
          (arg: Type): Type;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template Type
         */
        function identity<Type>(arg: Type): Type {
          return arg;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template Type
         */
        export function identity<Type>(arg: Type): Type {
          return arg;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template Type
         */
        export default function identity<Type>(arg: Type): Type {
          return arg;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template NumType
         */
        class GenericNumber<NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template NumType
         */
        export class GenericNumber<NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template NumType
         */
        export default class GenericNumber<NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template NumType
         */
        export default class <NumType> {
          zeroValue: NumType;
          add: (x: NumType, y: NumType) => NumType;
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * Uses the provided callback to group the given array into the keys of a map.
         * Based on the array grouping proposal: https://github.com/tc39/proposal-array-grouping/
         *
         * @template T
         * @param {T[]} array
         * @param {(value: T, index: number) => string} callbackFn
         * @returns {Map<string, T[]>}
         */
        export function mapGroupBy(array, callbackFn) {
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @callback
         * @returns {[D, V | undefined]}
         */
      `,
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @function
         * @returns {[D, V | undefined]}
         */
      `,
    },
    {
      code: `
        /**
         * @template D
         * @template V
         * @function
         * @param {[D, V | undefined]} someParam
         */
      `,
    },
    {
      code: `
        /**
         * @template {string} U
         */
        export class User {
          /**
           * @type {U}
           */
          name;
        }
      `,
      languageOptions: {
        ecmaVersion: 2_022,
      },
    },
    {
      code: `
        /**
         * @template {string} U
         */
        export class User {
          /**
           * @param {U} name
           */
          constructor(name) {
            this.name = name;
          }
          methodToIgnore() {}
        }
      `,
    },
    {
      code: `
        /**
         * @template [ChannelDataType=undefined]
         * @param {string} messageType - A key used for sending and receiving messages.
         * @returns {MessageChannel<ChannelDataType>} A channel that can create messages of its
         * own type.
         */
        export function createMessageChannel(messageType) {
          // Note: It should also infer the type if the new channel is returned
          // directly rather than returned as a typed variable.

          /** @type {MessageChannel<ChannelDataType>} */
          const messageChannel = new MessageChannel(messageType);

          return messageChannel;
        }
      `,
    },
    {
      code: `
        /**
         * @template [T = "json"]
         * @template {string} [ U = string ] - A key
         * @typedef {(this: T, key: U) => void} SimpleCallback
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         * @augments {Set<T>}
         */
        export class MySet extends Set {}
      `,
    },
    {
      code: `
        /**
         * @template U
         * @extends {Set<U>}
         */
        export class MySet extends Set {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @implements {Iterable<T>}
         */
        export class MyIterable {}
      `,
    },
    {
      code: `
        /**
         * @template {Record<string, unknown>} T
         * @template {keyof T} K
         * @param {K} key
         * @returns {void}
         */
        function quux (key) {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @template [U=T[]]
         * @param {U} x
         * @returns {void}
         */
        function quux (x) {}
      `,
    },
    {
      code: `
        /**
         * @template {B} A
         * @template B
         * @typedef {A} AssertExtends
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         * @param {{bar: string, [Symbol.dispose](): T}} Single
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @template {HTMLElement} T
         * @this {T}
         * @param {Event} evt
         * @returns {void}
         */
        function onClick (evt) {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @throws {T}
         * @returns {void}
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @yields {T}
         */
        function * quux () {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @callback Listener
         * @this {T}
         * @param {Event} evt
         * @returns {void}
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        class Foo {
          /**
           * @this {Foo<T>}
           * @returns {void}
           */
          bar () {}
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         * @arg {T} a
         */
        function quux (a) {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @argument {T} a
         */
        function quux (a) {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @return {T}
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @exception {T}
         */
        function quux () {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @yield {T}
         */
        function * quux () {}
      `,
    },
    {
      code: `
        /**
         * @template T
         * @typedef {object} Pair
         * @prop {T} first
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         * @callback Mapper
         * @arg {T} value
         * @return {T}
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        class Foo {
          /**
           * @arg {T} a
           */
          bar (a) {}
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         * @param {T} a
         */
        function quux (a) {}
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
         * @template T
         * @arg {T} a
         */
        function quux (a) {}
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            arg: {
              message: 'Use `@param` for parameters.',
              replacement: 'param',
            },
          },
        },
      },
    },
    {
      code: `
        /**
         * @template T
         * @param {T} a
         * @throws {Error}
         */
        function quux (a) {}
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            throws: false,
          },
        },
      },
    },
    {
      code: `
        /**
         * @template T
         * @param {T} a
         * @throws {Error}
         */
        function quux (a) {}
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            throws: {
              message: 'Do not document thrown errors.',
            },
          },
        },
      },
    },
    {
      code: `
        /**
         * @template T
         * @param {string} a
         * @returns {T}
         */
        function quux (a) {}
      `,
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
         * @template T
         * @param {T} a
         * @returns {string}
         */
        function quux (a) {}
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            returns: false,
          },
        },
      },
    },
    {
      code: `
        /**
         * @template T
         * @this {Window}
         * @param {T} a
         */
        function quux (a) {}
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            this: false,
          },
        },
      },
    },
    {
      code: `
        /**
         * @template T
         * @param {T} a
         * @yields {string}
         */
        function * quux (a) {}
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            yields: false,
          },
        },
      },
    },
    {
      code: `
        /**
         * @template T
         * @typedef {T[]} List
         * @property {number} length
         */
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            property: false,
          },
        },
      },
    },
    // Types which the parser does not support
    {
      code: `
        /**
         * @template Options
         * @typedef {{create(options: Options, targets: readonly string[] | undefined): void}} Entry
         */
      `,
    },
    {
      code: `
        /**
         * @template T
         * @param {{get value(): T}} box
         */
        function quux (box) {}
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        class Box {
          constructor () {
            /** @type {T[]} */
            this.items = [];
          }
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        export class Box {
          first () {
            return /** @type {T} */ (this.items[0]);
          }
        }
      `,
    },
    {
      code: `
        /**
         * @template [T=void]
         */
        export function deferred () {
          /** @type {(value: T) => void} */
          let resolve;

          /** @type {Promise<T>} */
          const promise = new Promise((res) => {
            resolve = res;
          });

          return {promise, resolve};
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        function createSet () {
          return new Set(/** @type {T[]} */ ([]));
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        function createQueue () {
          /** @typedef {{next: Entry | null, value: T}} Entry */

          /** @type {Entry | null} */
          const head = null;

          return head;
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        function createQueue () {
          /**
           * @typedef {object} Entry
           * @property {T} value
           */

          /** @type {Entry[]} */
          const entries = [];

          return entries;
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        function createOptions () {
          return /** @satisfies {Options<T>} */ ({
            items: [],
          });
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        export class Box {
          getOptions () {
            /** @typedef {T[]} Items */

            return /** @type {Items} */ ([]);
          }
        }
      `,
    },
    {
      code: `
        /**
         * @template T
         */
        export class Box {
          getOptions () {
            return /** @satisfies {Options<T>} */ ({
              items: [],
            });
          }
        }
      `,
    },
  ],
});
