<a name="user-content-implements-on-classes"></a>
<a name="implements-on-classes"></a>
# <code>implements-on-classes</code>

* [Fixer](#user-content-implements-on-classes-fixer)
* [Options](#user-content-implements-on-classes-options)
    * [`contexts`](#user-content-implements-on-classes-options-contexts)
    * [`fix`](#user-content-implements-on-classes-options-fix)
* [Context and settings](#user-content-implements-on-classes-context-and-settings)
* [Failing examples](#user-content-implements-on-classes-failing-examples)
* [Passing examples](#user-content-implements-on-classes-passing-examples)


Reports an issue with any non-constructor function using `@implements`.

Constructor functions, whether marked with `@class`, `@constructs`, or being
an ES6 class constructor, will not be flagged.

To indicate that a function follows another function's signature, one might
instead use `@type` to indicate the `@function` or `@callback` to which the
function is adhering.

<a name="user-content-implements-on-classes-fixer"></a>
<a name="implements-on-classes-fixer"></a>
## Fixer

With the `fix` option set to `"remove"`, the `@implements` tag is removed; set to
`"type"`, `@implements {Type}` becomes `@type {Type}` (unless the block already has
a `@type` tag or the tag has no type). Without the option, the rule only reports.

<a name="user-content-implements-on-classes-options"></a>
<a name="implements-on-classes-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-implements-on-classes-options-contexts"></a>
<a name="implements-on-classes-options-contexts"></a>
### <code>contexts</code>

Set this to an array of strings representing the AST context (or an object with
`context` and `comment` properties) where you wish the rule to be applied.

`context` defaults to `any` and `comment` defaults to no specific comment context.

Overrides the default contexts (`ArrowFunctionExpression`, `FunctionDeclaration`,
`FunctionExpression`). Set to `"any"` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., `@callback` or `@function` (or its aliases `@func` or
`@method`) (including those associated with an `@interface`).

See the ["AST and Selectors"](../advanced.md#ast-and-selectors)
section of our Advanced docs for more on the expected format.

<a name="user-content-implements-on-classes-options-fix"></a>
<a name="implements-on-classes-options-fix"></a>
### <code>fix</code>

Set to `"remove"` to have the fixer remove the `@implements` tag, or to
`"type"` to have it change `@implements {Type}` to `@type {Type}` (not done
when the block already has a `@type` tag or the tag has no type). Not set by
default, so the rule only reports.


<a name="user-content-implements-on-classes-context-and-settings"></a>
<a name="implements-on-classes-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`implements` (prevented)|
|Recommended|true|
|Options|`contexts`, `fix`|

<a name="user-content-implements-on-classes-failing-examples"></a>
<a name="implements-on-classes-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @implements {SomeClass}
 */
function quux () {

}
// Message: @implements used on a non-constructor function

/**
 * @implements {SomeClass}
 */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]
// Message: @implements used on a non-constructor function

/**
 * @implements {SomeClass}
 */
export function quux () {
}

/**
 * @implements {SomeClass}
 */
export default function quuxDefault () {
}

class Foo {
  /**
   * @implements {SomeClass}
   */
  quuxField = () => {
  };
}
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]
// Message: @implements used on a non-constructor function

/**
 * @function
 * @implements {SomeClass}
 */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]
// Message: @implements used on a non-constructor function

/**
 * @callback
 * @implements {SomeClass}
 */
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]
// Message: @implements used on a non-constructor function

/**
 * @implements {SomeClass}
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"implements":false}}}
// Message: Unexpected tag `@implements`

class Foo {
    /**
     * @implements {SomeClass}
     */
    constructor() {}

    /**
     * @implements {SomeClass}
     */
    bar() {}
}
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["MethodDefinition"]}]
// Message: @implements used on a non-constructor function

class Foo {
    /**
     * @implements {SomeClass}
     */
    constructor() {}

    /**
     * @implements {SomeClass}
     */
    bar() {}
}
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]
// Message: @implements used on a non-constructor function

/**
 * Desc.
 * @implements {SomeClass}
 */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"remove"}]
// Message: @implements used on a non-constructor function

/**
 * @implements {SomeClass}
 */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"remove"}]
// Message: @implements used on a non-constructor function

/** @implements {SomeClass} */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"remove"}]
// Message: @implements used on a non-constructor function

/** @implements {SomeClass} Implements it
 * and more text.
 * @param a The a.
 */
function quux (a) {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"remove"}]
// Message: @implements used on a non-constructor function

/**
 * Desc.
 * @implements {SomeClass}
 */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"type"}]
// Message: @implements used on a non-constructor function

/**
 * @type {SomeType}
 * @implements {SomeClass}
 */
const quux = function () {

};
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"type"}]
// Message: @implements used on a non-constructor function

/**
 * Desc.
 * @implements {SomeClass} */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"fix":"remove"}]
// Message: @implements used on a non-constructor function
````



<a name="user-content-implements-on-classes-passing-examples"></a>
<a name="implements-on-classes-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @implements {SomeClass}
 * @class
 */
function quux () {

}

/**
 * @implements {SomeClass}
 * @class
 */
function quux () {

}
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]

/**
 * @implements {SomeClass}
 */
// "jsdoc/implements-on-classes": ["error"|"warn", {"contexts":["any"]}]

/**
 * @implements {SomeClass}
 * @constructor
 */
function quux () {

}

/**
 *
 */
class quux {
  /**
   * @implements {SomeClass}
   */
  constructor () {

  }
}

/**
 *
 */
const quux = class {
  /**
   * @implements {SomeClass}
   */
  constructor () {

  }
}

/**
 *
 */
function quux () {

}

/**
 *
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"implements":false}}}

/**
 * @function
 * @implements {SomeClass}
 */

/**
 * @callback
 * @implements {SomeClass}
 */
````

