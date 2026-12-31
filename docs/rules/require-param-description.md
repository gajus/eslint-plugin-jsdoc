<a name="user-content-require-param-description"></a>
<a name="require-param-description"></a>
# <code>require-param-description</code>

* [Options](#user-content-require-param-description-options)
    * [`contexts`](#user-content-require-param-description-options-contexts)
    * [`defaultDestructuredRootDescription`](#user-content-require-param-description-options-defaultdestructuredrootdescription)
    * [`publicOnly`](#user-content-require-param-description-options-publiconly)
    * [`setDefaultDestructuredRootDescription`](#user-content-require-param-description-options-setdefaultdestructuredrootdescription)
* [Context and settings](#user-content-require-param-description-context-and-settings)
* [Failing examples](#user-content-require-param-description-failing-examples)
* [Passing examples](#user-content-require-param-description-passing-examples)


Requires that each `@param` tag has a `description` value.

Will exempt destructured roots and their children if
`settings.exemptDestructuredRootsFromChecks` is set to `true` (e.g.,
`@param {object} props` will be exempted from requiring a description given
`function someFunc ({child1, child2})`).

<a name="user-content-require-param-description-options"></a>
<a name="require-param-description-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-param-description-options-contexts"></a>
<a name="require-param-description-options-contexts"></a>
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

<a name="user-content-require-param-description-options-defaultdestructuredrootdescription"></a>
<a name="require-param-description-options-defaultdestructuredrootdescription"></a>
### <code>defaultDestructuredRootDescription</code>

The description string to set by default for destructured roots. Defaults to
"The root object".

<a name="user-content-require-param-description-options-publiconly"></a>
<a name="require-param-description-options-publiconly"></a>
### <code>publicOnly</code>

This option will insist that missing `@param` descriptions are only reported
for functions that are exported from the module.
May be a boolean or object. If set to `true`, the defaults below will be
used. If unset, reporting will not be limited to exports.

This object supports the following optional boolean keys (`false` unless
otherwise noted):

- `ancestorsOnly` - Optimization to only check node ancestors to check if node is exported
- `esm` - ESM exports are checked (Defaults to `true`)
- `cjs` - CommonJS exports are checked (Defaults to `true`)
- `window` - Window global exports are checked

<a name="user-content-require-param-description-options-setdefaultdestructuredrootdescription"></a>
<a name="require-param-description-options-setdefaultdestructuredrootdescription"></a>
### <code>setDefaultDestructuredRootDescription</code>

Whether to set a default destructured root description. For example, you may
wish to avoid manually having to set the description for a `@param`
corresponding to a destructured root object as it should always be the same
type of object. Uses `defaultDestructuredRootDescription` for the description
string. Defaults to `false`.


<a name="user-content-require-param-description-context-and-settings"></a>
<a name="require-param-description-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`param`|
|Aliases|`arg`, `argument`|
|Recommended|true|
|Options|`contexts`, `defaultDestructuredRootDescription`, `publicOnly`, `setDefaultDestructuredRootDescription`|
|Settings|`exemptDestructuredRootsFromChecks`|

<a name="user-content-require-param-description-failing-examples"></a>
<a name="require-param-description-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @param {object} root0
 * @param {string} root0.a The a.
 */
function quux (this: Window, {a}: {a: string}) {}
// "jsdoc/require-param-description": ["error"|"warn", {"setDefaultDestructuredRootDescription":true}]
// Message: Missing root description for @param.

/**
 * @param foo
 */
function quux (foo) {

}
// Message: Missing JSDoc @param "foo" description.

/**
 * @param foo
 */
function quux (foo) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @param "foo" description.

/**
 * @function
 * @param foo
 */
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @param "foo" description.

/**
 * @callback
 * @param foo
 */
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @param "foo" description.

/**
 * @arg foo
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"param":"arg"}}}
// Message: Missing JSDoc @arg "foo" description.

/**
 * @param foo
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"param":false}}}
// Message: Unexpected tag `@param`

/**
 * @param foo
 */
function quux (foo) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock:has(JsdocTag:not([name=props]))","context":"FunctionDeclaration"}]}]
// Message: Missing JSDoc @param "foo" description.

/**
 * @param {number} foo Foo description
 * @param {object} root
 * @param {boolean} baz Baz description
 */
function quux (foo, {bar}, baz) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"setDefaultDestructuredRootDescription":true}]
// Message: Missing root description for @param.

/**
 * @param {object} options The options
 * @param {number} options.age
 */
function quux ({age}) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"setDefaultDestructuredRootDescription":true}]
// Message: Missing JSDoc @param "options.age" description.

/**
 * @param {{
 *   bar: string
 * }} root
 */
function quux ({bar}) {}
// "jsdoc/require-param-description": ["error"|"warn", {"setDefaultDestructuredRootDescription":true}]
// Message: Missing root description for @param.

/**
 * @param {number} foo Foo description
 * @param {object} root
 * @param {boolean} baz Baz description
 */
function quux (foo, {bar}, baz) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"defaultDestructuredRootDescription":"Root description","setDefaultDestructuredRootDescription":true}]
// Message: Missing root description for @param.

/**
 * @param {number} foo Foo description
 * @param {object} root
 * @param {boolean} baz Baz description
 */
function quux (foo, {bar}, baz) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"setDefaultDestructuredRootDescription":false}]
// Message: Missing JSDoc @param "root" description.

/**
 * Desc.
 * @param foo
 */
export function quux (foo) {
  return foo;
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

/**
 * Desc.
 * @param foo
 */
function quux (foo) {
  return foo;
}
module.exports = quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

/**
 * Desc.
 * @param foo
 */
function quux (foo) {
  return foo;
}
export {quux};
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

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
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":["any"],"publicOnly":{"cjs":false,"esm":true}}]
// Message: Missing JSDoc @param "value" description.

/**
 * Desc.
 * @param foo
 */
export declare function quux (foo: string): void;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

/**
 * Desc.
 * @param foo
 */
export function quux (foo: string): void;
export function quux (foo: any) {}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

export namespace NS {
  /**
   * Desc.
   * @param foo
   */
  export function quux (foo: string) {}
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

declare module 'x' {
  /**
   * Desc.
   * @param foo
   */
  export function quux (foo: string): void;
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

export declare namespace NS {
  /**
   * @param foo
   */
  function quux (foo: string): void;
  namespace Inner {
    /**
     * @param bar
     */
    function quux2 (bar: string): void;
  }
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

namespace Quux {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export {Quux};
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

namespace Quux {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export {Quux as Q};
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

namespace Quux {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export = Quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

/**
 * @param foo
 */
function quux (foo: string) {}
export = quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

class Quux {
  /**
   * @param foo
   */
  quux (foo: string) {}
}
export = Quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

declare namespace Quux {
  /**
   * @param foo
   */
  function quux (foo: string): void;
}
export = Quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

declare namespace Quux {
  namespace Inner {
    /**
     * @param foo
     */
    function quux (foo: string): void;
  }
}
export default Quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

declare module 'quux' {
  namespace Inner {
    /**
     * @param foo
     */
    function quux (foo: string): void;
  }
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

namespace Quux {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export default Quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

namespace Quux.Corge {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export {Quux};
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @param "foo" description.

/**
 * @param {number} b
 */
function quux (...[, b]) {}
// Message: Missing JSDoc @param "b" description.
````



<a name="user-content-require-param-description-passing-examples"></a>
<a name="require-param-description-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @param {object} root0
 * @param {string} root0.a The a.
 */
function quux (this: Window, {a}: {a: string}) {}
// Settings: {"jsdoc":{"exemptDestructuredRootsFromChecks":true}}

/**
 * @param {Window} this The window.
 * @param {object} root0
 * @param {string} root0.a The a.
 */
function quux (this: Window, {a}: {a: string}) {}
// Settings: {"jsdoc":{"exemptDestructuredRootsFromChecks":true}}

declare namespace Quux {
  /**
   * @param foo
   */
  function quux (foo: string): void;
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

/**
 * @param foo
 */
function quux (foo: string) {}
export = other;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

/**
 *
 */
function quux (foo) {

}

/**
 * @param foo Foo.
 */
function quux (foo) {

}

/**
 * @param foo Foo.
 */
function quux (foo) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":["any"]}]

/**
 * @function
 * @param foo
 */

/**
 * @callback
 * @param foo
 */

/**
 * @param props
 */
function quux (props) {

}
// "jsdoc/require-param-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock:has(JsdocTag:not([name=props]))","context":"FunctionDeclaration"}]}]

/**
 * @param {number} foo Foo description
 * @param {object} root
 * @param {boolean} baz Baz description
 */
function quux (foo, {bar}, baz) {

}
// Settings: {"jsdoc":{"exemptDestructuredRootsFromChecks":true}}

/**
 * @param {number} foo Foo description
 * @param {object} root
 * @param {object} root.bar
 */
function quux (foo, {bar: {baz}}) {

}
// Settings: {"jsdoc":{"exemptDestructuredRootsFromChecks":true}}

/**
 * Desc.
 * @param foo
 */
function quux (foo) {
  return foo;
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

/**
 * Desc.
 * @param foo
 */
function quux (foo) {
  return foo;
}
module.exports = quux;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":{"cjs":false}}]

namespace NS {
  /**
   * Desc.
   * @param foo
   */
  export function quux (foo: string) {}
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

export namespace NS {
  /**
   * Desc.
   * @param foo
   */
  function quux (foo: string): void;
  function quux (foo: any) {}
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

export namespace NS {
  declare namespace Inner {
    /**
     * @param foo
     */
    function quux (foo: string): void;
  }
}
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

namespace Quux {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export {Quux} from './quux';
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

namespace Quux {
  /**
   * @param foo
   */
  export function quux (foo: string) {}
}
export {Corge};
export default 5;
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]

namespace Quux {
  namespace Corge {
    /**
     * @param foo
     */
    export function quux (foo: string) {}
  }
}
export {Quux};
// "jsdoc/require-param-description": ["error"|"warn", {"publicOnly":true}]
````

