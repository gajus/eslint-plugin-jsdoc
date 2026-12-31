<a name="user-content-require-param-name"></a>
<a name="require-param-name"></a>
# <code>require-param-name</code>

* [Fixer](#user-content-require-param-name-fixer)
* [Options](#user-content-require-param-name-options)
    * [`contexts`](#user-content-require-param-name-options-contexts)
* [Context and settings](#user-content-require-param-name-context-and-settings)
* [Failing examples](#user-content-require-param-name-failing-examples)
* [Passing examples](#user-content-require-param-name-passing-examples)


Requires that all `@param` tags have names.

> The `@param` tag requires you to specify the name of the parameter you are documenting. You can also include the parameter's type, enclosed in curly brackets, and a description of the parameter.
>
> [JSDoc](https://jsdoc.app/tags-param.html#overview)

<a name="user-content-require-param-name-fixer"></a>
<a name="require-param-name-fixer"></a>
## Fixer

Adds the missing name when the `@param` tags can be matched to the function's
parameters by position: there are as many `@param` tags as parameters and each
parameter is a plain identifier (with or without a default value). Destructured
and rest parameters are reported without a fix.

<a name="user-content-require-param-name-options"></a>
<a name="require-param-name-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-param-name-options-contexts"></a>
<a name="require-param-name-options-contexts"></a>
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


<a name="user-content-require-param-name-context-and-settings"></a>
<a name="require-param-name-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`param`|
|Aliases|`arg`, `argument`|
|Recommended|true|
|Options|`contexts`|

<a name="user-content-require-param-name-failing-examples"></a>
<a name="require-param-name-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @param
 */
function quux (foo) {

}
// Message: There must be an identifier after @param type.

/**
 * @param {string}
 */
function quux (foo) {

}
// Message: There must be an identifier after @param tag.

/**
 * @param {string}
 */
function quux (foo) {

}
// "jsdoc/require-param-name": ["error"|"warn", {"contexts":["any"]}]
// Message: There must be an identifier after @param tag.

/**
 * @function
 * @param {string}
 */
// "jsdoc/require-param-name": ["error"|"warn", {"contexts":["any"]}]
// Message: There must be an identifier after @param tag.

/**
 * @callback
 * @param {string}
 */
// "jsdoc/require-param-name": ["error"|"warn", {"contexts":["any"]}]
// Message: There must be an identifier after @param tag.

/**
 * @param foo
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"param":false}}}
// Message: Unexpected tag `@param`

/**
 * @param {string} foo
 * @param {number}
 */
function quux (foo, bar = 1) {

}
// Message: There must be an identifier after @param tag.

/** @param {string} */
const quux = (foo) => {};
// Message: There must be an identifier after @param tag.

/**
 * @param {string}
 */
function quux (foo, bar) {

}
// Message: There must be an identifier after @param tag.

/**
 * @param {object}
 */
function quux ({foo}) {

}
// Message: There must be an identifier after @param tag.

/**
 * @param {string}
 */
function quux (...foo) {

}
// Message: There must be an identifier after @param tag.

/**
 * @param {string} [url The URL.
 */
function load (url) {}
// Message: There must be an identifier after @param tag.

/**
 * @param {string} [url=] The URL.
 */
function load (url) {}
// Message: There must be an identifier after @param tag.

/**
 * @param {{
 *   a: string
 * }}
 */
function quux (opts) {}
// Message: There must be an identifier after @param tag.

/**
 * @param {number}
 */
function quux (...[, b]) {}
// Message: There must be an identifier after @param tag.
````



<a name="user-content-require-param-name-passing-examples"></a>
<a name="require-param-name-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @param foo
 */
function quux (foo) {

}

/**
 * @param foo
 */
function quux (foo) {

}
// "jsdoc/require-param-name": ["error"|"warn", {"contexts":["any"]}]

/**
 * @param {string} foo
 */
function quux (foo) {

}

/**
 * @function
 * @param
 */

/**
 * @callback
 * @param
 */

/**
 * @param {Function} [processor=data => data] A function to run
 */
function processData(processor) {
  return processor(data)
}

/** Example with multi-line param type.
*
* @param {function(
*   number
* )} cb Callback.
*/
function example(cb) {
  cb(42);
}
````

