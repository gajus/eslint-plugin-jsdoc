<a name="user-content-no-types"></a>
<a name="no-types"></a>
# <code>no-types</code>

* [Fixer](#user-content-no-types-fixer)
* [Options](#user-content-no-types-options)
    * [`contexts`](#user-content-no-types-options-contexts)
* [Context and settings](#user-content-no-types-context-and-settings)
* [Failing examples](#user-content-no-types-failing-examples)
* [Passing examples](#user-content-no-types-passing-examples)


This rule reports types being used on `@param` or `@returns`.

The rule is intended to prevent the indication of types on tags where
the type information would be redundant with TypeScript.

When `contexts` are supplied, will also strip `@property` when on a
`ClassDeclaration`.

<a name="user-content-no-types-fixer"></a>
<a name="no-types-fixer"></a>
## Fixer

Strips any types that are found.

<a name="user-content-no-types-options"></a>
<a name="no-types-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-no-types-options-contexts"></a>
<a name="no-types-options-contexts"></a>
### <code>contexts</code>

Set this to an array of strings representing the AST context (or an object with
optional `context` and `comment` properties) where you wish the rule to be applied.

`context` defaults to `any` and `comment` defaults to no specific comment context.

Overrides the default contexts (`ArrowFunctionExpression`, `FunctionDeclaration`,
`FunctionExpression`, `TSDeclareFunction`, `TSMethodSignature`,
`ClassDeclaration`). Set to `"any"` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., `@callback` or `@function` (or its aliases `@func` or
`@method`) (including those associated with an `@interface`).

See the ["AST and Selectors"](../advanced.md#ast-and-selectors)
section of our Advanced docs for more on the expected format.


<a name="user-content-no-types-context-and-settings"></a>
<a name="no-types-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`param`, `returns`|
|Aliases|`arg`, `argument`, `return`|
|Recommended|false|
|Options|`contexts`|

<a name="user-content-no-types-failing-examples"></a>
<a name="no-types-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @param {{
 *   host: string,
 *
 *   port: number
 * }} config The config
 * @param name The name
 */
function quux (config, name) {}
// Message: Types are not permitted on @param.

/**
 * @returns {{
 *   host: string,
 *
 *   port: number
 * }}
 */
function quux () {}
// Message: Types are not permitted on @returns.

/**
 * @param {number} foo
 */
function quux (foo) {

}
// Message: Types are not permitted on @param.

class quux {
  /**
   * @param {number} foo
   */
  bar (foo) {

  }
}
// Message: Types are not permitted on @param.

/**
 * @param {number} foo
 */
function quux (foo) {

}
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

class quux {
  /**
   * @param {number} foo
   */
  quux (foo) {

  }
}
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * @param {number} foo
 */
export function quux (foo) {
}

/**
 * @param {number} bar
 */
export default function quuxDefault (bar) {
}

const obj = {
  /**
   * @param {number} baz
   */
  quuxMethod (baz) {
  },
};
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * @function
 * @param {number} foo
 */
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * @callback
 * @param {number} foo
 */
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * @returns {number}
 */
function quux () {

}
// Message: Types are not permitted on @returns.

/**
 * Beep
 * Boop
 *
 * @returns {number}
 */
function quux () {

}
// Message: Types are not permitted on @returns.

export interface B {
  /**
   * @param {string} paramA
   */
  methodB(paramB: string): void
}
// Message: Types are not permitted on @param.

/**
 * @param {string} a
 */
declare function quux (a: string): void;
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * @class
 * @property {object} x
 */
class Example {
  x: number;
}
// Message: Types are not permitted on @property in the supplied context.

/**
 * Returns a Promise...
 *
 * @param {number} ms - The number of ...
 */
const sleep = (ms: number): Promise<unknown> => {};
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * Returns a Promise...
 *
 * @param {number} ms - The number of ...
 */
export const sleep = (ms: number): Promise<unknown> => {};
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]
// Message: Types are not permitted on @param.

/**
 * Desc.
 * @param {{a: string,
 *   b: number}} obj The obj
 */
function quux (obj) {}
// Message: Types are not permitted on @param.

/**
 * @param {string}
 *   foo The foo
 */
function quux (foo) {}
// Message: Types are not permitted on @param.

/**
 * @param {{
 *   a: string
 * }} opts The options.
 */
function quux (opts) {}
// Message: Types are not permitted on @param.

/**
 * @returns {{a: string,
 *   b: number}} The result
 */
function quux () {}
// Message: Types are not permitted on @returns.

/**
 * @param {string}
 *   foo The foo */
function quux (foo) {}
// Message: Types are not permitted on @param.

/**
 * @param {string}foo The foo
 */
function quux (foo) {}
// Message: Types are not permitted on @param.

/**
 * @param {string}[foo] The foo
 */
function quux (foo) {}
// Message: Types are not permitted on @param.

/**
 * @returns {string}The result
 */
function quux () {}
// Message: Types are not permitted on @returns.

/**
 * @property {string}foo The foo
 */
class Quux {}
// Message: Types are not permitted on @property in the supplied context.
````



<a name="user-content-no-types-passing-examples"></a>
<a name="no-types-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @returns {@link SomeType}
 */
function quux () {

}

/**
 * @returns {@linkcode SomeType.prop} of the instance
 */
function quux () {

}

/**
 * @param foo
 */
function quux (foo) {

}

/**
 * @param foo
 */
// "jsdoc/no-types": ["error"|"warn", {"contexts":["any"]}]

/**
 * @function
 * @param {number} foo
 */

/**
 * @callback
 * @param {number} foo
 */

/*** Oops that's too many asterisks by accident **/
function a () {}
````

