<a name="user-content-require-returns-description"></a>
<a name="require-returns-description"></a>
# <code>require-returns-description</code>

* [Options](#user-content-require-returns-description-options)
    * [`contexts`](#user-content-require-returns-description-options-contexts)
    * [`publicOnly`](#user-content-require-returns-description-options-publiconly)
* [Context and settings](#user-content-require-returns-description-context-and-settings)
* [Failing examples](#user-content-require-returns-description-failing-examples)
* [Passing examples](#user-content-require-returns-description-passing-examples)


Requires that the `@returns` tag has a `description` value. The error
will not be reported if the return value is `void` or `undefined`
(or a union of these) or if it is `Promise<void>` or `Promise<undefined>`.

<a name="user-content-require-returns-description-options"></a>
<a name="require-returns-description-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-returns-description-options-contexts"></a>
<a name="require-returns-description-options-contexts"></a>
### <code>contexts</code>

Set this to an array of strings representing the AST context (or an object with
optional `context` and `comment` properties) where you wish the rule to be applied.

`context` defaults to `any` and `comment` defaults to no specific comment context.

Overrides the default contexts (`ArrowFunctionExpression`, `FunctionDeclaration`,
`FunctionExpression`). Set to `"any"` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., `@callback` or `@function` (or its aliases `@func` or
`@method`) (including those associated with an `@interface`).

See the ["AST and Selectors"](../advanced.md#ast-and-selectors)
section of our Advanced docs for more on the expected format.

<a name="user-content-require-returns-description-options-publiconly"></a>
<a name="require-returns-description-options-publiconly"></a>
### <code>publicOnly</code>

This option will insist that missing `@returns` descriptions are only reported
for functions that are exported from the module.
May be a boolean or object. If set to `true`, the defaults below will be
used. If unset, reporting will not be limited to exports.

This object supports the following optional boolean keys (`false` unless
otherwise noted):

- `ancestorsOnly` - Optimization to only check node ancestors to check if node is exported
- `esm` - ESM exports are checked (Defaults to `true`)
- `cjs` - CommonJS exports are checked (Defaults to `true`)
- `window` - Window global exports are checked


<a name="user-content-require-returns-description-context-and-settings"></a>
<a name="require-returns-description-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`returns`|
|Aliases|`return`|
|Recommended|true|
|Options|`contexts`, `publicOnly`|

<a name="user-content-require-returns-description-failing-examples"></a>
<a name="require-returns-description-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @returns
 */
function quux (foo) {

}
// Message: Missing JSDoc @returns description.

/**
 * @returns {string}
 */
function quux (foo) {

}
// Message: Missing JSDoc @returns description.

/**
 * @returns {Promise.<string>}
 */
function quux () {

}
// Message: Missing JSDoc @returns description.

/**
 * @returns {string|undefined}
 */
function quux () {

}
// Message: Missing JSDoc @returns description.

/**
 * @returns {() => void}
 */
function quux () {

}
// Message: Missing JSDoc @returns description.

/**
 * @returns {string}
 */
function quux (foo) {

}
// "jsdoc/require-returns-description": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @returns description.

/**
 * @function
 * @returns {string}
 */
// "jsdoc/require-returns-description": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @returns description.

/**
 * @callback
 * @returns {string}
 */
// "jsdoc/require-returns-description": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @returns description.

/**
 * @return
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"returns":"return"}}}
// Message: Missing JSDoc @return description.

/**
 * @returns
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"returns":false}}}
// Message: Unexpected tag `@returns`

/**
 * Desc.
 * @returns {number}
 */
export function quux (foo) {
  return foo;
}
// "jsdoc/require-returns-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @returns description.

/**
 * Desc.
 * @returns {number}
 */
function quux (foo) {
  return foo;
}
module.exports = quux;
// "jsdoc/require-returns-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @returns description.

/**
 * Desc.
 * @returns {number}
 */
function quux (foo) {
  return foo;
}
export {quux};
// "jsdoc/require-returns-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @returns description.

/**
 * @callback SomeCallback
 * @param {string} value
 * @returns {string}
 */

/**
 *
 */
export class ExportedClass {
  /**
   * @param {string} value
   * @returns {string}
   */
  method(value) {
    return value;
  }
}

/**
 * @param {string} value
 * @returns {string}
 */
export function exportedFunction(value) {
  return value;
}
// "jsdoc/require-returns-description": ["error"|"warn", {"contexts":["any"],"publicOnly":{"cjs":false,"esm":true}}]
// Message: Missing JSDoc @returns description.
````



<a name="user-content-require-returns-description-passing-examples"></a>
<a name="require-returns-description-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @returns {@link SomeType}
 */
function quux () {

}

/**
 *
 */
function quux () {

}

/**
 * @returns Foo.
 */
function quux () {

}

/**
 * @returns Foo.
 */
function quux () {

}
// "jsdoc/require-returns-description": ["error"|"warn", {"contexts":["any"]}]

/**
 * @returns {undefined}
 */
function quux () {

}

/**
 * @returns {void}
 */
function quux () {

}

/**
 * @returns {Promise<void>}
 */
function quux () {

}

/**
 * @returns {Promise<undefined>}
 */
function quux () {

}

/**
 * @returns {Promise.<void>}
 */
function quux () {

}

/**
 * @returns {Promise.<undefined>}
 */
function quux () {

}

/**
 * @returns {Promise< void >}
 */
function quux () {

}

/**
 * @returns {void|undefined}
 */
function quux () {

}

/**
 * @returns {Promise<void|undefined>}
 */
function quux () {

}

/**
 * @function
 * @returns
 */

/**
 * @callback
 * @returns
 */

/**
 * Desc.
 * @returns {number}
 */
function quux (foo) {
  return foo;
}
// "jsdoc/require-returns-description": ["error"|"warn", {"publicOnly":true}]

/**
 * Desc.
 * @returns {number}
 */
function quux (foo) {
  return foo;
}
module.exports = quux;
// "jsdoc/require-returns-description": ["error"|"warn", {"publicOnly":{"cjs":false}}]
````

