<a name="user-content-check-param-names"></a>
<a name="check-param-names"></a>
# <code>check-param-names</code>

* [Fixer](#user-content-check-param-names-fixer)
* [Suggestions](#user-content-check-param-names-suggestions)
* [Destructuring](#user-content-check-param-names-destructuring)
* [Options](#user-content-check-param-names-options)
    * [`allowCommentedOutParams`](#user-content-check-param-names-options-allowcommentedoutparams)
    * [`allowExtraTrailingParamDocs`](#user-content-check-param-names-options-allowextratrailingparamdocs)
    * [`badParamNames`](#user-content-check-param-names-options-badparamnames)
    * [`badParamOrder`](#user-content-check-param-names-options-badparamorder)
    * [`checkDestructured`](#user-content-check-param-names-options-checkdestructured)
    * [`checkRestProperty`](#user-content-check-param-names-options-checkrestproperty)
    * [`checkTypesPattern`](#user-content-check-param-names-options-checktypespattern)
    * [`disableExtraPropertyReporting`](#user-content-check-param-names-options-disableextrapropertyreporting)
    * [`disableMissingParamChecks`](#user-content-check-param-names-options-disablemissingparamchecks)
    * [`disallowedRootTypes`](#user-content-check-param-names-options-disallowedroottypes)
    * [`duplicateParams`](#user-content-check-param-names-options-duplicateparams)
    * [`enableFixer`](#user-content-check-param-names-options-enablefixer)
    * [`extraParams`](#user-content-check-param-names-options-extraparams)
    * [`useDefaultObjectProperties`](#user-content-check-param-names-options-usedefaultobjectproperties)
* [Context and settings](#user-content-check-param-names-context-and-settings)
* [Failing examples](#user-content-check-param-names-failing-examples)
* [Passing examples](#user-content-check-param-names-passing-examples)


Ensures that parameter names in JSDoc are matched by corresponding items in
the function declaration.

<a name="user-content-check-param-names-fixer"></a>
<a name="check-param-names-fixer"></a>
## Fixer

With `enableFixer`, reorders non-nested `@param` definitions whose names match
the function signature but appear in a different order. The whole tag block is
moved, including multiline descriptions and any text after the final tag.
Destructured and nested parameters are reported without an automatic fix.

The fixer also auto-removes `@param` duplicates (based on identical names).
This can be disabled with `duplicateParams`. Duplicate removal does not compare
the rest of the definitions, so the second tag is removed even if it has a
different type or description.

<a name="user-content-check-param-names-suggestions"></a>
<a name="check-param-names-suggestions"></a>
## Suggestions

An `@param` without a corresponding function parameter always offers a
suggestion to remove it. A mismatched `@param` name always offers a suggestion
to rename it to the corresponding function parameter name.

Set `extraParams` to `true` to auto-apply the extra-parameter removal under
`--fix`. Set `badParamNames` to `true` to auto-apply the mismatched-name rename
under `--fix`. Both options default to `false`.

<a name="user-content-check-param-names-destructuring"></a>
<a name="check-param-names-destructuring"></a>
## Destructuring

Note that by default the rule will not report parameters present on the docs
but non-existing on the function signature when an object rest property is part
of that function signature since the seemingly non-existing properties might
actually be a part of the object rest property.

```js
/**
 * @param options
 * @param options.foo
 */
function quux ({foo, ...extra}) {}
```

To require that `extra` be documented--and that any extraneous properties
get reported--e.g., if there had been a `@param options.bar` above--you
can use the `checkRestProperty` option which insists that the rest
property be documented (and that there be no other implicit properties).
Note, however, that JSDoc [does not appear](https://github.com/jsdoc/jsdoc/issues/1773)
to currently support syntax or output to distinguish rest properties from
other properties, so in looking at the docs alone without looking at the
function signature, the disadvantage of enabling this option is that it
may appear that there is an actual property named `extra`.

<a name="user-content-check-param-names-options"></a>
<a name="check-param-names-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-check-param-names-options-allowcommentedoutparams"></a>
<a name="check-param-names-options-allowcommentedoutparams"></a>
### <code>allowCommentedOutParams</code>

If set to `true`, `@param` may document a parameter which is only in a comment
of the function signature, as projects do with unused parameters (e.g.,
`update (/* frame */) {}`). Defaults to `false`.

<a name="user-content-check-param-names-options-allowextratrailingparamdocs"></a>
<a name="check-param-names-options-allowextratrailingparamdocs"></a>
### <code>allowExtraTrailingParamDocs</code>

If set to `true`, this option will allow extra `@param` definitions (e.g.,
representing future expected or virtual params) to be present without needing
their presence within the function signature. Other inconsistencies between
`@param`'s and present function parameters will still be reported.

<a name="user-content-check-param-names-options-badparamnames"></a>
<a name="check-param-names-options-badparamnames"></a>
### <code>badParamNames</code>

Whether to auto-fix a mismatched `@param` name to the corresponding
function parameter name. A suggestion is always offered. Defaults to `false`.

<a name="user-content-check-param-names-options-badparamorder"></a>
<a name="check-param-names-options-badparamorder"></a>
### <code>badParamOrder</code>

Whether to report `@param` definitions whose names match the function
parameters but appear in a different order. Defaults to `true`.

<a name="user-content-check-param-names-options-checkdestructured"></a>
<a name="check-param-names-options-checkdestructured"></a>
### <code>checkDestructured</code>

Whether to check destructured properties. Defaults to `true`.

<a name="user-content-check-param-names-options-checkrestproperty"></a>
<a name="check-param-names-options-checkrestproperty"></a>
### <code>checkRestProperty</code>

If set to `true`, will require that rest properties are documented and
that any extraneous properties (which may have been within the rest property)
are documented. Defaults to `false`.

<a name="user-content-check-param-names-options-checktypespattern"></a>
<a name="check-param-names-options-checktypespattern"></a>
### <code>checkTypesPattern</code>

Defines a regular expression pattern to indicate which types should be
checked for destructured content (and that those not matched should not
be checked).

When one specifies a type, unless it is of a generic type, like `object`
or `array`, it may be considered unnecessary to have that object's
destructured components required, especially where generated docs will
link back to the specified type. For example:

```js
/**
 * @param {SVGRect} bbox - a SVGRect
 */
export const bboxToObj = function ({x, y, width, height}) {
  return {x, y, width, height};
};
```

By default `checkTypesPattern` is set to
`/^(?:[oO]bject|[aA]rray|PlainObject|Generic(?:Object|Array))$/v`,
meaning that destructuring will be required only if the type of the `@param`
(the text between curly brackets) is a match for "Object" or "Array" (with or
without initial caps), "PlainObject", or "GenericObject", "GenericArray" (or
if no type is present). So in the above example, the lack of a match will
mean that no complaint will be given about the undocumented destructured
parameters.

Note that the `/` delimiters are optional, but necessary to add flags.

Defaults to using (only) the `v` flag, so to add your own flags, encapsulate
your expression as a string, but like a literal, e.g., `/^object$/vi`.

You could set this regular expression to a more expansive list, or you
could restrict it such that even types matching those strings would not
need destructuring.

<a name="user-content-check-param-names-options-disableextrapropertyreporting"></a>
<a name="check-param-names-options-disableextrapropertyreporting"></a>
### <code>disableExtraPropertyReporting</code>

Whether to check for extra destructured properties. Defaults to `false`. Change
to `true` if you want to be able to document properties which are not actually
destructured. Keep as `false` if you expect properties to be documented in
their own types. Note that extra properties will always be reported if another
item at the same level is destructured as destructuring will prevent other
access and this option is only intended to permit documenting extra properties
that are available and actually used in the function.

<a name="user-content-check-param-names-options-disablemissingparamchecks"></a>
<a name="check-param-names-options-disablemissingparamchecks"></a>
### <code>disableMissingParamChecks</code>

Whether to avoid checks for missing `@param` definitions. Defaults to `false`. Change to `true` if you want to be able to omit properties.

<a name="user-content-check-param-names-options-disallowedroottypes"></a>
<a name="check-param-names-options-disallowedroottypes"></a>
### <code>disallowedRootTypes</code>

List types to reject on a top-level root with documented properties.
Matching is case-sensitive and ignores surrounding whitespace inside
the braces. For example, ["string"] rejects a string root cfg when
cfg.name is documented. It allows string leaves and does not check
cfg.sub even when cfg.sub.a is documented. The rule alone defaults to an empty list.
JavaScript presets (including `typescript-flavor`) reject `string`,
`boolean`, `number`, `void`, `undefined` and `null`. TypeScript and TSDoc
presets leave this list empty.
Set `disallowedRootTypes` to `[]` to keep only the other checks.
This check requires `checkDestructured` (on by default).

<a name="user-content-check-param-names-options-duplicateparams"></a>
<a name="check-param-names-options-duplicateparams"></a>
### <code>duplicateParams</code>

Whether to report duplicate `@param` definitions. Defaults to `true`.

<a name="user-content-check-param-names-options-enablefixer"></a>
<a name="check-param-names-options-enablefixer"></a>
### <code>enableFixer</code>

Set to `true` to reorder non-nested `@param` definitions to match the
function signature and to auto-remove duplicates (based on identical names).

Note that this option will remove duplicates of the same name even if
the definitions do not match in other ways (e.g., the second param will
be removed even if it has a different type or description).

<a name="user-content-check-param-names-options-extraparams"></a>
<a name="check-param-names-options-extraparams"></a>
### <code>extraParams</code>

Whether to auto-remove an `@param` that has no corresponding function
parameter. A suggestion is always offered. Defaults to `false`.

<a name="user-content-check-param-names-options-usedefaultobjectproperties"></a>
<a name="check-param-names-options-usedefaultobjectproperties"></a>
### <code>useDefaultObjectProperties</code>

Set to `true` if you wish to avoid reporting of child property documentation
where instead of destructuring, a whole plain object is supplied as default
value but you wish its keys to be considered as signalling that the properties
are present and can therefore be documented. Defaults to `false`.


<a name="user-content-check-param-names-context-and-settings"></a>
<a name="check-param-names-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`|
|Options|`allowCommentedOutParams`, `allowExtraTrailingParamDocs`, `badParamNames`, `badParamOrder`, `checkDestructured`, `checkRestProperty`, `checkTypesPattern`, `disableExtraPropertyReporting`, `disableMissingParamChecks`, `disallowedRootTypes`, `duplicateParams`, `enableFixer`, `extraParams`, `useDefaultObjectProperties`|
|Tags|`param`|
|Aliases|`arg`, `argument`|
|Recommended|true|

<a name="user-content-check-param-names-failing-examples"></a>
<a name="check-param-names-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @param { string } cfg
 * @param {number} cfg.id
 */
function render (cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"disallowedRootTypes":["string"]}]
// Message: @param "cfg" with documented properties must not have type "string".

/**
 * @param {boolean} cfg
 * @param {number} cfg.id
 * @param {number} stale.port
 */
function render (cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"disallowedRootTypes":["boolean"]}]
// Message: @param path declaration ("stale.port") root node name ("stale") does not match previous real parameter name ("cfg").

/**
 * @param {boolean} cfg
 * @see related
 * @param {string} cfg.name
 * @param {boolean} cfg.ok
 */
function render (cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"disallowedRootTypes":["boolean","string"]}]
// Message: @param "cfg" with documented properties must not have type "boolean".

/**
 * @param {MyType} cfg
 * @param {string} cfg[].name
 */
function render (cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"disallowedRootTypes":["MyType"]}]
// Message: @param "cfg" with documented properties must not have type "MyType".

export abstract class Repository<T> {
  /**
   * Finds an entity.
   * @param identifier The id.
   */
  abstract findById(id: string): Promise<T>;
}
// Settings: {"jsdoc":{"contexts":["TSEmptyBodyFunctionExpression"]}}
// Message: Expected @param names to be "id". Got "identifier".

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
// Settings: {"jsdoc":{"contexts":["TSEmptyBodyFunctionExpression"]}}
// Message: Expected @param names to be "id". Got "identifier".

declare class Client {
  /**
   * Fetches an entity.
   * @param identifier The id.
   */
  fetch(id: string): Promise<string>;
}
// Settings: {"jsdoc":{"contexts":["TSEmptyBodyFunctionExpression"]}}
// Message: Expected @param names to be "id". Got "identifier".

/**
 * @param opts The options.
 * @param a The a.
 */
function quux (a, {b}) {}
// Message: Expected @param names to be "a, opts". Got "opts, a".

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
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "first, second, third". Got "first, third, second".

/**
 * @param bar number to return
 * @param this desc
 * @returns number returned back to caller
 */
function foo(this: T, bar: number): number {
  console.log(this.name);
  return bar;
}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "this, bar". Got "bar, this".

/**
 * @param foo
 * @param extra
 */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"extraParams":true}]
// Message: @param "extra" does not match an existing function parameter.

/**
 * @param foo
 * @param extra
 */
function quux (foo) {

}
// Message: @param "extra" does not match an existing function parameter.

/**
 * @param {string} bar - A value.
 */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamNames":true}]
// Message: Expected @param names to be "foo". Got "bar".

/**
 * @param {string} bar - A value.
 */
function quux (foo) {

}
// Message: Expected @param names to be "foo". Got "bar".

/**
 * @param foo
 * @param foo.value
 * @param bar
 */
function quux (bar, foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "bar, foo". Got "foo, bar".

/**
 * @param Foo
 */
function quux (foo = 'FOO') {

}
// Message: Expected @param names to be "foo". Got "Foo".

/**
 * @arg Foo
 */
function quux (foo = 'FOO') {

}
// Settings: {"jsdoc":{"tagNamePreference":{"param":"arg"}}}
// Message: Expected @arg names to be "foo". Got "Foo".

/**
 * @param Foo
 */
function quux (foo) {

}
// Message: Expected @param names to be "foo". Got "Foo".

/**
 * @param Foo.Bar
 */
function quux (foo) {

}
// Message: @param path declaration ("Foo.Bar") appears before any real parameter.

/**
 * @param foo
 * @param Foo.Bar
 */
function quux (foo) {

}
// Message: @param path declaration ("Foo.Bar") root node name ("Foo") does not match previous real parameter name ("foo").

/**
 * Assign the project to a list of employees.
 * @param {string} employees[].name - The name of an employee.
 * @param {string} employees[].department - The employee's department.
 */
function assign (employees) {

};
// Message: @param path declaration ("employees[].name") appears before any real parameter.

/**
 * Assign the project to a list of employees.
 * @param {string} employees[].name - The name of an employee.
 * @param {string} employees[].name - The employee's department.
 */
function assign (employees) {

};
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "employees[].name"

/**
 * @param foo
 * @param foo.bar
 * @param bar
 */
function quux (bar, foo) {

}
// Message: Expected @param names to be "bar, foo". Got "foo, bar".

/**
 * @param foo
 * @param bar
 */
function quux (foo) {

}
// Message: @param "bar" does not match an existing function parameter.

/**
 * @param foo
 * @param foo
 */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "foo"

class bar {
    /**
     * @param foo
     * @param foo
     */
    quux (foo) {

    }
}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "foo"

/**
 * @param foo
 * @param foo
 */
function quux (foo, bar) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "foo"

/**
 * @param foo
 * @param foo
 */
function quux (foo, foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "foo"

/**
 * @param cfg
 * @param cfg.foo
 * @param cfg.foo
 */
function quux ({foo}) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "cfg.foo"

/**
 * @param cfg
 * @param cfg.foo
 * @param cfg.foo
 */
function quux ({foo}) {

}
// Message: Duplicate @param "cfg.foo"

/**
 * @param cfg
 * @param cfg.foo
 */
function quux ({foo, bar}) {

}
// Message: Missing @param "cfg.bar"

/**
 * @param cfg
 * @param cfg.foo
 * @param [cfg.foo]
 * @param baz
 */
function quux ({foo}, baz) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "cfg.foo"

/**
 * @param cfg
 * @param cfg.foo
 * @param [cfg.foo="with a default"]
 * @param baz
 */
function quux ({foo, bar}, baz) {

}
// Message: Missing @param "cfg.bar"

/**
 * @param cfg
 * @param cfg.foo
 * @param [cfg.foo="with a default"]
 * @param baz
 */
function quux ({foo}, baz) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "cfg.foo"

/**
 * @param cfg
 * @param [cfg.foo="with a default"]
 * @param baz
 */
function quux ({foo, bar}, baz) {

}
// Message: Missing @param "cfg.bar"

/**
 * @param args
 */
function quux ({a, b}) {

}
// Message: Missing @param "args.a"

/**
 * @param args
 */
function quux ({a, b} = {}) {

}
// Message: Missing @param "args.a"

export class SomeClass {
  /**
   * @param prop
   */
  constructor(private property: string) {}
}
// Message: Expected @param names to be "property". Got "prop".

export class SomeClass {
  /**
   * @param prop
   * @param prop.foo
   */
  constructor(prop: { foo: string, bar: string }) {}
}
// Message: Missing @param "prop.bar"

export class SomeClass {
  /**
   * @param prop
   * @param prop.foo
   * @param prop.bar
   */
  constructor(options: { foo: string, bar: string }) {}
}
// Message: @param "prop" does not match parameter name "options"

export class SomeClass {
  /**
   * @param options
   * @param options.foo
   * @param options.bar
   */
  constructor(options: { foo: string }) {}
}
// Message: @param "options.bar" does not exist on options

/**
 * @param foo
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"param":false}}}
// Message: Unexpected tag `@param`

/**
 * @param {Error} error Exit code
 * @param {number} [code = 1] Exit code
 */
function quux (error, cde = 1) {
};
// Message: Expected @param names to be "error, cde". Got "error, code".

/**
 * @param foo
 */
function quux ([a, b] = []) {

}
// Message: Missing @param "foo."0""

/**
 * @param options
 * @param options.foo
 */
function quux ({foo, ...extra}) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"checkRestProperty":true}]
// Message: Missing @param "options.extra"

/**
 * @param cfg
 * @param cfg.foo
 * @param cfg.bar
 * @param cfg.extra
 */
function quux ({foo, ...extra}) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"checkRestProperty":true}]
// Message: @param "cfg.bar" does not exist on cfg

/**
 * Converts an SVGRect into an object.
 * @param {SVGRect} bbox - a SVGRect
 */
const bboxToObj = function ({x, y, width, height}) {
  return {x, y, width, height};
};
// "jsdoc/check-param-names": ["error"|"warn", {"checkTypesPattern":"SVGRect"}]
// Message: Missing @param "bbox.x"

/**
 * Converts an SVGRect into an object.
 * @param {object} bbox - a SVGRect
 */
const bboxToObj = function ({x, y, width, height}) {
  return {x, y, width, height};
};
// Message: Missing @param "bbox.x"

module.exports = class GraphQL {
  /**
   * @param fetchOptions
   * @param cacheKey
   */
  fetch = ({ url, ...options }, cacheKey) => {
  }
};
// "jsdoc/check-param-names": ["error"|"warn", {"checkRestProperty":true}]
// Message: Missing @param "fetchOptions.url"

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
// Message: Missing @param "options.three"

/**
 *
 */
function quux() {

}
// Settings: {"jsdoc":{"structuredTags":{"see":{"name":false,"required":["name"]}}}}
// Message: Cannot add "name" to `require` with the tag's `name` set to `false`

/**
 * @param root
 * @param foo
 */
function quux ({foo, bar}, baz) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"checkDestructured":false}]
// Message: Expected @param names to be "root, baz". Got "root, foo".

/**
 * Description.
 * @param {Object} options
 * @param {FooBar} foo
 */
function quux ({ foo: { bar } }) {}
// Message: Missing @param "options.foo"

/**
 * Description.
 * @param {Object} options
 * @param options.foo
 */
function quux ({ foo: { bar } }) {}
// Message: Missing @param "options.foo.bar"

/**
 * Description.
 * @param {object} options Options.
 * @param {object} options.foo A description.
 * @param {object} options.foo.bar
 */
function foo({ foo: { bar: { baz } }}) {}
// Message: Missing @param "options.foo.bar.baz"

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
// "jsdoc/check-param-names": ["error"|"warn", {"useDefaultObjectProperties":false}]
// Message: @param "props.prop.a" does not exist on props

/**
 * @param {object} cfg
 * @param {string} cfg.foo
 * @param {string} cfg.bar
 * @param {object} cfg.extra
 */
function quux ({foo}) {

}
// Message: @param "cfg.bar" does not exist on cfg

/**
 * @param {object} cfg
 * @param {string} cfg.foo
 * @param {string} cfg.bar
 * @param {object} cfg.extra
 */
function quux ({foo}) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"disableExtraPropertyReporting":true}]
// Message: @param "cfg.bar" does not exist on cfg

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
// Message: @param "root.cfg.a.bar" does not exist on root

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
// "jsdoc/check-param-names": ["error"|"warn", {"disableExtraPropertyReporting":true}]
// Message: @param "root.cfg.a.bar" does not exist on root

/**
 * @param {object} root
 * @param {object} root.cfg
 * @param {string} root.cfg.foo
 * @param {string} root.cfg.bar
 * @param {object} root.cfg.extra
 */
function quux ({cfg}) {

}
// Message: @param "root.cfg.foo" does not exist on root

/**
 * @param foo
 * @param foo
 *   on another line
 */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Duplicate @param "foo"

/**
 * @param barr This is the description of bar. Oops, we misspelled "bar" as "barr".
 */
declare function foo(bar: number)
// Message: Expected @param names to be "bar". Got "barr".

/**
 * @param foo
 * @param foo.bar
 */
function quux (bar, foo) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":false}]
// Message: Expected @param names to be "bar, foo". Got "foo".

/**
 * @param foo
 */
function quux (bar, baz) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]
// Message: Expected @param names to be "bar, baz". Got "foo".

/**
 * @param bar
 * @param foo
 */
function quux (foo, bar) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]
// Message: Expected @param names to be "foo, bar". Got "bar, foo".

/**
 * @param foo
 * @param bar
 */
function quux (foo) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]
// Message: @param "bar" does not match an existing function parameter.

export interface B {
    /**
     * @param paramA Something something
     */
    methodB(paramB: string): void
};
// Message: Expected @param names to be "paramB". Got "paramA".

interface A {
  /**
   * @param params Values for the placeholders
   */
  getText(key: string, ...params: string[]): string
}
// Message: Expected @param names to be "key, ...params". Got "params".

/**
 * @param arg Arg
 */
export function fn(...[type, arg]: FnArgs): void {
  // ...
}
// Message: Expected @param name to be "type". Got "arg".

interface Foo {
  /** @param wrongNameA ... */
  method(name1: string): void
  /** @param wrongNameB ... */
  arrow: (name2: string) => void
}
// Message: Expected @param names to be "name1". Got "wrongNameA".

/**
 * @param b
 * @param a */
function quux (a, b) {}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "a, b". Got "b, a".

/**
 * @param b
 * @param a Some text
 *   continued here */
function quux (a, b) {}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "a, b". Got "b, a".

/**\r
 * @param b\r
 * @param a */\r
function quux (a, b) {}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "a, b". Got "b, a".

/**
 * @param foo Foo.
 * @param bar Bar. */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"extraParams":true}]
// Message: @param "bar" does not match an existing function parameter.

/** @param b The b
 * @param a The a
 */
function quux (a, b) {}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "a, b". Got "b, a".

/** @param c The c
 * @param a The a
 * @param b The b
 */
function quux (a, b, c) {}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "a, b, c". Got "c, a, b".

/** @param {number} b The b
 *   value.
 * @param {number} a The a.
 */
function quux (a, b) {}
// "jsdoc/check-param-names": ["error"|"warn", {"enableFixer":true}]
// Message: Expected @param names to be "a, b". Got "b, a".

/**
 * @param {number} [count=1] How many.
 */
function quux (total) {}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamNames":true}]
// Message: Expected @param names to be "total". Got "count".

/**
 * @param {string} label The label.
 */
function quux (id, label) {}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamNames":true}]
// Message: Expected @param names to be "id, label". Got "label".

/**
 * @param {object} options Options.
 * @param {boolean} options.verbose Verbose.
 */
function quux (opts) {}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamNames":true}]
// Message: Expected @param names to be "opts". Got "options".

/**
 * @param a A.
 * @param b B.
 * @param b.c C.
 */
function quux (a) {}
// "jsdoc/check-param-names": ["error"|"warn", {"extraParams":true}]
// Message: @param "b" does not match an existing function parameter.

/**
 * @param {object[]} employees The employees.
 * @param {string} employees[].name The name.
 */
function quux (staff) {}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamNames":true}]
// Message: Expected @param names to be "staff". Got "employees".

/**
 * @param {string} a The a.
 * @param {object[]} employees The employees.
 * @param {string} employees[].name The name.
 */
function quux (a) {}
// "jsdoc/check-param-names": ["error"|"warn", {"extraParams":true}]
// Message: @param "employees" does not match an existing function parameter.

/**
 * @param patsh
 */
function quux (id: string, patch: { a?: string }) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]
// Message: Expected @param names to be "id, patch". Got "patsh".

/**
 * @param {object} payload - The payload.
 */
function quux ($$payload) {}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamNames":true}]
// Message: Expected @param names to be "$$payload". Got "payload".

/**
 * @param {number} time The time in seconds.
 * @param {object} frame The frame.
 */
function update (time /*, camera */) {}
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]
// Message: @param "frame" does not match an existing function parameter.

/**
 * @param {object} options The options.
 */
function render ({scale} /* options */) {}
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]
// Message: Missing @param "options.scale"

/**
 * @param {number} time The time in seconds.
 * @param {object} frame The frame.
 */
const update = time => (/* frame */ time);
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]
// Message: @param "frame" does not match an existing function parameter.

/**
 * @param a A
 */
function quux (...[, b]) {}
// Message: Expected @param name to be "b". Got "a".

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
// Settings: {"jsdoc":{"mode":"typescript"}}
// Message: Duplicate @param "foo"

/**
 * @param use
 * @param info
 */
const fixture = async ({}, use, workerInfo) => {};
// Message: Expected @param names to be "use, workerInfo". Got "use, info".
````



<a name="user-content-check-param-names-passing-examples"></a>
<a name="check-param-names-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @param props
 * @param props.'data-id'
 * @param props.'data-id'.value
 */
function quux ({'data-id': {value}}) {}

/**
 * @param props
 * @param props.id
 */
function quux ({id, 'data id': {value}}) {}

/**
 * @param props
 * @param [props.'data id']
 * @param [props.'data id'.value]
 */
function quux ({'data id': {value}}) {}

/**
 * @param {boolean} cfg
 * @param {string} cfg.name
 */
function render (cfg) {}

/**
 * @param {string} title
 * @param {object} cfg
 * @param {string} cfg.name
 */
function render (title, cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"disallowedRootTypes":["string"]}]

/**
 * @param {Array<string>} cfg
 * @param {number} cfg.length
 */
function render (cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"disallowedRootTypes":["string"]}]

/**
 * @param {string} cfg
 * @param {number} cfg.length
 */
function render (cfg) {}
// "jsdoc/check-param-names": ["error"|"warn", {"checkDestructured":false,"disallowedRootTypes":["string"]}]

/**
 * Renders the button.
 * @param props The props.
 * @param props.title The title.
 * @param props."aria-label" The label.
 */
function render (props: {title: string; 'aria-label': string}) {}

/**
 * @param bar
 * @param foo
 */
function quux (foo, bar) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamOrder":false,"enableFixer":true}]

/**
 * @param foo
 * @param foo
 */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"duplicateParams":false,"enableFixer":true}]

/**
 *
 */
function quux (foo) {

}

/**
 * @param foo
 */
function quux (foo) {

}

/**
 * @param foo
 * @param bar
 */
function quux (foo, bar) {

}

/**
 * @param foo
 * @param bar
 */
function quux (foo, bar, baz) {

}

/**
 * @param foo
 * @param foo.foo
 * @param bar
 */
function quux (foo, bar) {

}

/**
 * @param args
 */
function quux (...args) {

}

/**
 * @param foo
 * @param foo.a
 * @param foo.b
 */
function quux ({a, b}) {

}

/**
 * @param foo
 * @param foo.a
 * @param foo.b
 */
function quux ({"a": A, b}) {

}

/**
 * @param foo
 * @param foo."a"
 * @param foo.b
 */
function quux ({a: A, b}) {

}

/**
 * @param foo
 * @param foo."a-b"
 * @param foo.b
 */
function quux ({"a-b": A, b}) {

}

/**
 * @param foo
 * @param foo.bar
 * @param foo.baz
 * @param bar
 */
function quux (foo, bar) {

}

/**
 * Assign the project to a list of employees.
 * @param {object[]} employees - The employees who are responsible for the project.
 * @param {string} employees[].name - The name of an employee.
 * @param {string} employees[].department - The employee's department.
 */
function assign (employees) {

};

export class SomeClass {
  /**
   * @param property
   */
  constructor(private property: string) {}
}

export class SomeClass {
  /**
   * @param options
   * @param options.foo
   * @param options.bar
   */
  constructor(options: { foo: string, bar: string }) {}
}

export class SomeClass {
  /**
   * @param options
   * @param options.foo
   * @param options.bar
   */
  constructor({ foo, bar }: { foo: string, bar: string }) {}
}

export class SomeClass {
  /**
   * @param options
   * @param options.foo
   * @param options.bar
   */
  constructor({ foo, bar }: { foo: string, bar: string }) {}
}

/**
 * @param {Error} error Exit code
 * @param {number} [code = 1] Exit code
 */
function quux (error, code = 1) {
};

/**
 * @param foo
 * @param bar
 */
function quux (foo) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"allowExtraTrailingParamDocs":true}]

/**
 * @param cfg
 * @param cfg.foo
 * @param baz
 */
function quux ({foo}, baz) {

}

/**
 * @param cfg
 * @param cfg.foo
 * @param cfg2
 */
function quux ({foo}, cfg2) {

}

/**
 * @param cfg
 * @param cfg.foo
 * @param baz
 * @param baz.cfg
 */
function quux ({foo}, {cfg}) {

}

/**
 * @param options
 * @param options.foo
 */
function quux ({foo, ...extra}) {
}

/**
 * @param foo
 * @param bar
 */
function quux (foo, bar, ...extra) {

}

/**
 * Converts an SVGRect into an object.
 * @param {SVGRect} bbox - a SVGRect
 */
const bboxToObj = function ({x, y, width, height}) {
  return {x, y, width, height};
};

/**
* Converts an SVGRect into an object.
* @param {object} bbox - a SVGRect
*/
const bboxToObj = function ({x, y, width, height}) {
  return {x, y, width, height};
};
// "jsdoc/check-param-names": ["error"|"warn", {"checkTypesPattern":"SVGRect"}]

class CSS {
  /**
   * Set one or more CSS properties for the set of matched elements.
   *
   * @param {Object} propertyObject - An object of property-value pairs to set.
   */
  setCssObject(propertyObject: {[key: string]: string | number}): void {
  }
}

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

export class Thing {
  foo: any;

  /**
   * @param {} C
   */
  constructor(C: { new (): any }) {
    this.foo = new C();
  }
}

/**
 * @param foo
 * @param root
 */
function quux (foo, {bar}) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"checkDestructured":false}]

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

/**
 * Description.
 * @param {Object} options Options.
 * @param {FooBar} options.foo foo description.
 */
function quux ({ foo: { bar }}) {}

/**
 * Description.
 * @param {FooBar} options
 * @param {Object} options.foo
 */
function quux ({ foo: { bar } }) {}
// "jsdoc/check-param-names": ["error"|"warn", {"checkTypesPattern":"FooBar"}]

/**
 * Description.
 * @param {Object} options
 * @param {FooBar} options.foo
 * @param {FooBar} options.baz
 */
function quux ({ foo: { bar }, baz: { cfg } }) {}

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
// "jsdoc/check-param-names": ["error"|"warn", {"useDefaultObjectProperties":true}]

/**
 * @param {object} root
 * @param {object} root.cfg
 * @param {string} root.cfg.foo
 * @param {string} root.cfg.bar
 * @param {object} root.cfg.extra
 */
function quux ({cfg}) {

}
// "jsdoc/check-param-names": ["error"|"warn", {"disableExtraPropertyReporting":true}]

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

/**
 * @param root
 * @param root."0" Ignored
 * @param root."1" Our "b"
 */
const foo = ([, b]) => b;

/**
 * @param arg1 This is the description for arg1.
 */
function foo(this: void, arg1: number): void;

declare global {
  /**
   * @param arg1 This is the number for foo.
   */
  function foo(this: void, arg1: number): void;
}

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

/**
 * @param this desc
 * @param bar number to return
 * @returns number returned back to caller
 */
function foo(this: T, bar: number): number {
  console.log(this.name);
  return bar;
}

/**
 * @param bar number to return
 * @param this desc
 * @returns number returned back to caller
 */
function foo(this: T, bar: number): number {
  console.log(this.name);
  return bar;
}
// "jsdoc/check-param-names": ["error"|"warn", {"badParamOrder":false}]

/**
 * Documentation
 */
function quux (foo, bar) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]

/**
 * @param bar
 * @param bar.baz
 */
function quux (foo, bar) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]

/**
 * @param foo
 */
function quux (foo, bar) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]

/**
 * @param type Type
 * @param arg Arg
 */
export function fn(...[type, arg]: FnArgs): void {
  // ...
}

/**
 * @param c c
 * @param d d
 */
const inner = (c: number, d: string): void => {
  console.log(c);
  console.log(d);
};
// Settings: {"jsdoc":{"contexts":["VariableDeclaration"]}}

const emit = defineEmits<{
  /**
   * Fired when an editable field is submitted.
   * @param index the index of the editable field
   */
  submitField: [index: number];
}>();

const key = 'id';
/**
 * @param root0
 * @param root0.b
 */
function quux ({[key]: a, b}) {}

/**
 * Desc.
 * @param a A
 * @param type Type
 * @param arg Arg
 */
export function fn(a: string, ...[type, arg]: FnArgs): void {}

/**
 * Desc.
 * @param opts Opts
 * @param opts.x X
 * @param type Type
 * @param arg Arg
 */
export function fn({x}: Opts, ...[type, arg]: FnArgs): void {}

/**
 * Draws a shape.
 * @param canvas The canvas.
 * @param callback Called when done.
 */
function quux (canvas, {color}, callback) {}

/**
 * @param a The a.
 * @param c The c.
 */
function quux (a, {b}, c) {}

/**
 * Handles it.
 * @param a The a.
 */
export function quux(this: {count: number}, a: string) {}

/**
 * Handles it.
 * @param this The context.
 * @param a The a.
 */
export function quux(this: {count: number}, a: string) {}

/**
 * @param patch
 */
function quux (id: string, patch: { a?: string }) {
}
// "jsdoc/check-param-names": ["error"|"warn", {"disableMissingParamChecks":true}]

/**
 * @param {object} frame The frame.
 */
function update (/* frame */) {}
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]

/**
 * @param {object} renderer The renderer.
 * @param {number} time The time in seconds.
 * @param {object} frame The frame.
 * @param {number} frame.id The ID of the frame.
 * @param {boolean} [force] Whether to update anyway.
 */
function update (renderer, /* time, frame, */ force) {}
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]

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
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]

interface Clock {
  /**
   * @param time The time in seconds.
   * @param frame The frame.
   */
  update: <T extends (x: string) => void>(time: number /*, frame?: Frame */) => void;
}
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]

/**
 * @param time The time in seconds.
 */
declare function update (/* time: number */): (x: string) => void;
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]

interface Clock {
  /**
   * @param time The time in seconds.
   */
  update(/* time: number */);
}
// "jsdoc/check-param-names": ["error"|"warn", {"allowCommentedOutParams":true}]

/**
 * @param b B
 * @param c C
 * @param d D
 */
function quux (...[, b, c = 1, ...d]) {}

/**
 * @param b B
 */
function quux (...[{a}, b]) {}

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
// Settings: {"jsdoc":{"mode":"typescript"}}

/**
 * @param use
 * @param workerInfo
 */
const fixture = async ({}, use, workerInfo) => {};

/**
 * @param fixtures
 * @param use
 * @param workerInfo
 */
const fixture = async ({}, use, workerInfo) => {};

/**
 * @param first
 * @param second
 */
const fixture = ({}, ...[first, second]) => {};

/**
 * @param root1
 * @param root1.page
 * @param root1.title
 */
const fixture = ([], {page, title}) => {};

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
// Settings: {"jsdoc":{"mode":"typescript"}}
````

