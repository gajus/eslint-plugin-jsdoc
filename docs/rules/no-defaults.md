<a name="user-content-no-defaults"></a>
<a name="no-defaults"></a>
# <code>no-defaults</code>

* [Fixer](#user-content-no-defaults-fixer)
* [Options](#user-content-no-defaults-options)
    * [`contexts`](#user-content-no-defaults-options-contexts)
    * [`noOptionalParamNames`](#user-content-no-defaults-options-nooptionalparamnames)
* [Context and settings](#user-content-no-defaults-context-and-settings)
* [Failing examples](#user-content-no-defaults-failing-examples)
* [Passing examples](#user-content-no-defaults-passing-examples)


This rule reports defaults being used on the relevant portion of `@param`
or `@default`. It also optionally reports the presence of the
square-bracketed optional arguments at all.

The rule is intended to prevent the indication of defaults on tags where
this would be redundant with ES6 default parameters (or for `@default`,
where it would be redundant with the context to which the `@default`
tag is attached).

Unless your `@default` is on a function, you will need to set `contexts`
to an appropriate context, including, if you wish, "any".

`@default` (and `@defaultvalue`) on a getter or setter is not reported, as
an accessor has no initializer which the tag could repeat; there it
documents the default value of the property.

<a name="user-content-no-defaults-fixer"></a>
<a name="no-defaults-fixer"></a>
## Fixer

Strips the default value. If an `@default` or `@defaultvalue` tag contains
text after a blank line, the rule reports it without a fix to avoid
removing documentation.

<a name="user-content-no-defaults-options"></a>
<a name="no-defaults-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-no-defaults-options-contexts"></a>
<a name="no-defaults-options-contexts"></a>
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

<a name="user-content-no-defaults-options-nooptionalparamnames"></a>
<a name="no-defaults-options-nooptionalparamnames"></a>
### <code>noOptionalParamNames</code>

Set this to `true` to report the presence of optional parameters. May be
used if the project is insisting on optionality being indicated by
the presence of ES6 default parameters (bearing in mind that such
"defaults" are only applied when the supplied value is missing or
`undefined` but not for `null` or other "falsey" values).


<a name="user-content-no-defaults-context-and-settings"></a>
<a name="no-defaults-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`param`, `default`|
|Aliases|`arg`, `argument`, `defaultvalue`|
|Recommended|true|
|Options|`contexts`, `noOptionalParamNames`|

<a name="user-content-no-defaults-failing-examples"></a>
<a name="no-defaults-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @param {number} [foo="7"]
 */
function quux (foo) {

}
// Message: Defaults are not permitted on @param.

class Test {
    /**
     * @param {number} [foo="7"]
     */
    quux (foo) {

    }
}
// Message: Defaults are not permitted on @param.

/**
 * @param {number} [foo="7"]
 */
function quux (foo) {

}
// "jsdoc/no-defaults": ["error"|"warn", {"noOptionalParamNames":true}]
// Message: Optional param names are not permitted on @param.

/**
 * @arg {number} [foo="7"]
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"param":"arg"}}}
// Message: Defaults are not permitted on @arg.

/**
 * @param {number} [foo="7"]
 */
function quux (foo) {

}
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]
// Message: Defaults are not permitted on @param.

/**
 * @function
 * @param {number} [foo="7"]
 */
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]
// Message: Defaults are not permitted on @param.

/**
 * @callback
 * @param {number} [foo="7"]
 */
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]
// Message: Defaults are not permitted on @param.

/**
 * @default 0
 *
 * Rendering is disabled when the value is zero.
 */
function render () {}
// Message: Default values are not permitted on @default.

/**
 * @defaultvalue
 *   3
 *
 * Only network errors are retried.
 * @returns {number} The retry count.
 */
function retries () { return 3; }
// Message: Default values are not permitted on @defaultvalue.

/**
 * @default {
 *   retries: 3
 * }
 */
function request () {}
// Message: Default values are not permitted on @default.

/**
 * @defaultvalue
 *   3
 *
 * @returns {number} The retry count.
 */
function retries () { return 3; }
// Message: Default values are not permitted on @defaultvalue.

/**
 * @default
 *   true */
function enabled () { return true; }
// Message: Default values are not permitted on @default.

/**
 * @default {}
 */
const a = {};
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]
// Message: Default values are not permitted on @default.

/**
 * @defaultvalue {}
 */
const a = {};
// Settings: {"jsdoc":{"tagNamePreference":{"default":"defaultvalue"}}}
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]
// Message: Default values are not permitted on @defaultvalue.

class Filter {
  /**
   * @param {number} [value=1]
   */
  set level (value = 1) {
    this._level = value;
  }
}
// Message: Defaults are not permitted on @param.

/**
 * Creates the store.
 * @param {{
 *   a: string,
 *   b: number
 * }} [opts={}] The options.
 */
function create (opts = {}) {}
// Message: Defaults are not permitted on @param.

/**
 * Creates the store.
 * @param {{
 *   a: string,
 *   b: number
 * }} [opts={}] The options.
 */
function create (opts = {}) {}
// "jsdoc/no-defaults": ["error"|"warn", {"noOptionalParamNames":true}]
// Message: Optional param names are not permitted on @param.
````



<a name="user-content-no-defaults-passing-examples"></a>
<a name="no-defaults-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @param foo
 */
function quux (foo) {

}

/**
 * @param {number} foo
 */
function quux (foo) {

}

/**
 * @param foo
 */
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]

/**
 * @function
 * @param {number} foo
 */

/**
 * @callback
 * @param {number} foo
 */

/**
 * @param {number} foo
 */
function quux (foo) {

}
// "jsdoc/no-defaults": ["error"|"warn", {"noOptionalParamNames":true}]

/**
 * @defaultvalue
 *
 * @returns {number} The retry count.
 */
function retries () { return 3; }

/**
 * @default
 */
const a = {};
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["any"]}]

class Filter {
  /**
   * The blend mode of the filter.
   * @default "normal"
   */
  get blendMode () {
    return this._blendMode;
  }

  /**
   * Whether to repeat edge pixels.
   * @default false
   */
  set repeatEdgePixels (value) {
    this._repeat = value;
  }
}

const view = {
  /**
   * The zoom level.
   * @defaultvalue 1
   */
  get zoom () {
    return this._zoom;
  },
};

class Filter {
  /**
   * The blend mode of the filter.
   * @default "normal"
   */
  get blendMode () {
    return this._blendMode;
  }
}
// "jsdoc/no-defaults": ["error"|"warn", {"contexts":["MethodDefinition"]}]
````

