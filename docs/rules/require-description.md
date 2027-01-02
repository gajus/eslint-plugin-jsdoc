<a name="user-content-require-description"></a>
<a name="require-description"></a>
# <code>require-description</code>

* [Options](#user-content-require-description-options)
    * [`checkConstructors`](#user-content-require-description-options-checkconstructors)
    * [`checkGetters`](#user-content-require-description-options-checkgetters)
    * [`checkSetters`](#user-content-require-description-options-checksetters)
    * [`contexts`](#user-content-require-description-options-contexts)
    * [`descriptionStyle`](#user-content-require-description-options-descriptionstyle)
    * [`enableFixer`](#user-content-require-description-options-enablefixer)
    * [`exemptedBy`](#user-content-require-description-options-exemptedby)
    * [`publicOnly`](#user-content-require-description-options-publiconly)
* [Context and settings](#user-content-require-description-context-and-settings)
* [Failing examples](#user-content-require-description-failing-examples)
* [Passing examples](#user-content-require-description-passing-examples)


Requires that all functions (or optionally other structures) with a JSDoc block
have a description.

* All functions must have an implicit description (e.g., text above tags) or
  have the option `descriptionStyle` set to `tag` (requiring `@description`
  (or `@desc` if that is set as your preferred tag name)).
* Every JSDoc block description (or `@description` tag if `descriptionStyle`
  is `"tag"`) must have a non-empty description that explains the purpose of
  the method.

<a name="user-content-require-description-options"></a>
<a name="require-description-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-description-options-checkconstructors"></a>
<a name="require-description-options-checkconstructors"></a>
### <code>checkConstructors</code>

A value indicating whether `constructor`s should be
checked. Defaults to `true`.

<a name="user-content-require-description-options-checkgetters"></a>
<a name="require-description-options-checkgetters"></a>
### <code>checkGetters</code>

A value indicating whether getters should be checked.
Defaults to `true`.

<a name="user-content-require-description-options-checksetters"></a>
<a name="require-description-options-checksetters"></a>
### <code>checkSetters</code>

A value indicating whether setters should be checked.
Defaults to `true`.

<a name="user-content-require-description-options-contexts"></a>
<a name="require-description-options-contexts"></a>
### <code>contexts</code>

Set to an array of strings representing the AST context
where you wish the rule to be applied (e.g., `ClassDeclaration` for ES6
classes).

`context` defaults to `any` and `comment` defaults to no specific comment context.

Overrides the default contexts (`ArrowFunctionExpression`,
`FunctionDeclaration`, `FunctionExpression`). Set to `"any"` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., `@callback` or `@function` (or its aliases `@func` or
`@method`) (including those associated with an `@interface`).

See the ["AST and Selectors"](../advanced.md#ast-and-selectors)
section of our Advanced docs for more on the expected format.

<a name="user-content-require-description-options-descriptionstyle"></a>
<a name="require-description-options-descriptionstyle"></a>
### <code>descriptionStyle</code>

Whether to accept implicit descriptions (`"body"`) or
`@description` tags (`"tag"`) as satisfying the rule. Set to `"any"` to
accept either style. Defaults to `"body"`.

<a name="user-content-require-description-options-enablefixer"></a>
<a name="require-description-options-enablefixer"></a>
### <code>enableFixer</code>

With `descriptionStyle: "tag"`, add the preferred description tag
to existing block text, or add an empty tag for you to fill in. Defaults to `false`.

<a name="user-content-require-description-options-exemptedby"></a>
<a name="require-description-options-exemptedby"></a>
### <code>exemptedBy</code>

Array of tags (e.g., `['type']`) whose presence on the
document block avoids the need for a `@description`. Defaults to an
array with `inheritdoc`. If you set this array, it will overwrite the
default, so be sure to add back `inheritdoc` if you wish its presence
to cause exemption of the rule.

<a name="user-content-require-description-options-publiconly"></a>
<a name="require-description-options-publiconly"></a>
### <code>publicOnly</code>

This option will insist that a missing description is only reported for
functions / class declarations that are exported from the module.
May be a boolean or object. If set to `true`, the defaults below will be
used. If unset, reporting will not be limited to exports.

This object supports the following optional boolean keys (`false` unless
otherwise noted):

- `ancestorsOnly` - Optimization to only check node ancestors to check if node is exported
- `esm` - ESM exports are checked (Defaults to `true`)
- `cjs` - CommonJS exports are checked (Defaults to `true`)
- `window` - Window global exports are checked


<a name="user-content-require-description-context-and-settings"></a>
<a name="require-description-context-and-settings"></a>
## Context and settings

| | |
| -------- | ---------------------- |
| Context  | `ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled |
| Tags     | `description` or JSDoc block |
| Aliases  | `desc` |
| Recommended | false |
| Options  |`checkConstructors`, `checkGetters`, `checkSetters`, `contexts`, `descriptionStyle`, `enableFixer`, `exemptedBy`, `publicOnly`|
| Settings | `ignoreReplacesDocs`, `overrideReplacesDocs`, `augmentsExtendsReplacesDocs`, `implementsReplacesDocs` |

<a name="user-content-require-description-failing-examples"></a>
<a name="require-description-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/** Adds two numbers. */
function add (n) {}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @description declaration.

/**\r
 *\r
 * Adds two numbers.\r
 * Preserves @mentions.\r
 * @param {number} n A number.\r
 */\r
function add (n) {}
// Settings: {"jsdoc":{"tagNamePreference":{"description":"desc"}}}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @desc declaration.

/** @param n */
function add (n) {}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @description declaration.

/** */
function add (n) {}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @description declaration.

/** @desc Existing description. */
function add (n) {}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @description declaration.

/** @overview Existing description. */
function add (n) {}
// Settings: {"jsdoc":{"tagNamePreference":{"overview":"description"}}}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @description declaration.

/** @description */
function add (n) {}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag","enableFixer":true}]
// Message: Missing JSDoc @description description.

/**
 * @param {number} a The a.
 */
export function add (a) {}

class Shape {
  /**
   * @returns {number} The area.
   */
  area () {}
}

/**
 * @param {number} b The b.
 */
function notExported (b) {}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["ExportNamedDeclaration > FunctionDeclaration","MethodDefinition",{"comment":"JsdocBlock:has(JsdocTag[tag=\"callback\"])","context":"any"}]}]
// Message: Missing JSDoc block description.

/**
 * @param {number} a The a.
 */
function add (a) {}

/**
 * @type {number}
 */
const value = 1;

/**
 * @returns {void}
 */
function noop () {}

/**
 */
class Shape {}

/**
 * @callback Listener
 */
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock:has(JsdocTag[tag=\"callback\"])","context":"any"},{"comment":"JsdocBlock:has(JsdocTag[tag=\"param\"])","context":"FunctionDeclaration"},"ClassDeclaration"]}]
// Message: Missing JSDoc block description.

/**
 *
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 *
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"any"}]
// Message: Missing JSDoc block description or @description declaration.

/**
 *
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"body"}]
// Message: Missing JSDoc block description.

/**
 * @desc Not a blank description
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"body"}]
// Message: Remove the @desc tag to leave a plain block description or add additional description text above the @desc line.

/**
 * @description Not a blank description
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"body"}]
// Message: Remove the @description tag to leave a plain block description or add additional description text above the @description line.

/**
 *
 */
class quux {

}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["ClassDeclaration"],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 *
 */
class quux {

}
// Settings: {"jsdoc":{"contexts":["ClassDeclaration"]}}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 *
 */
// "jsdoc/require-description": ["error"|"warn", {"contexts":["any"],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 * @description
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description description.

/**
 *
 */
interface quux {

}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["TSInterfaceDeclaration"],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 *
 */
var quux = class {

};
// "jsdoc/require-description": ["error"|"warn", {"contexts":["ClassExpression"],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 *
 */
var quux = {

};
// "jsdoc/require-description": ["error"|"warn", {"contexts":["ObjectExpression"],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 * @someDesc
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"description":{"message":"Please avoid `{{tagName}}`; use `{{replacement}}` instead","replacement":"someDesc"}}}}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]
// Message: Missing JSDoc @someDesc description.

/**
 * @description
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"description":false}}}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]
// Message: Unexpected tag `@description`

/**
 * @description
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"description":false}}}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"any"}]
// Message: Missing JSDoc block description or @description declaration.

/**
 *
 */
function quux () {
}
// "jsdoc/require-description": ["error"|"warn", {"exemptedBy":["notPresent"]}]
// Message: Missing JSDoc block description.

class TestClass {
  /**
   *
   */
  constructor() { }
}
// Message: Missing JSDoc block description.

class TestClass {
  /**
   *
   */
  constructor() { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkConstructors":true}]
// Message: Missing JSDoc block description.

class TestClass {
  /**
   *
   */
  get Test() { }
}
// Message: Missing JSDoc block description.

class TestClass {
  /**
   *
   */
  get Test() { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkGetters":true}]
// Message: Missing JSDoc block description.

class TestClass {
  /**
   *
   */
  set Test(value) { }
}
// Message: Missing JSDoc block description.

class TestClass {
  /**
   *
   */
  set Test(value) { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkSetters":true}]
// Message: Missing JSDoc block description.

/**
 *
 */
class Foo {
    /**
     *
     */
    constructor() {}

    /**
     *
     */
    bar() {}
}
// "jsdoc/require-description": ["error"|"warn", {"checkConstructors":false,"contexts":["MethodDefinition"]}]
// Message: Missing JSDoc block description.

/**
 * @implements {Bar}
 */
class quux {

}
// Settings: {"jsdoc":{"implementsReplacesDocs":false}}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[rawType=\"Bar\"])","context":"ClassDeclaration"}],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 * Has some
 *   description already.
 * @implements {Bar}
 */
class quux {

}
// Settings: {"jsdoc":{"implementsReplacesDocs":false}}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[rawType=\"Bar\"])","context":"ClassDeclaration"}],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 * @implements {Bar
 *   | Foo}
 */
class quux {

}
// Settings: {"jsdoc":{"implementsReplacesDocs":false}}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTypeUnion > JsdocTypeName[value=\"Bar\"]:nth-child(1))","context":"ClassDeclaration"}],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 * @implements {Bar}
 */
class quux {

}
// Settings: {"jsdoc":{"implementsReplacesDocs":false}}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[tag=\"implements\"])","context":"ClassDeclaration"}],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

/**
 * @implements {Bar}
 */
class quux {

}
// Settings: {"jsdoc":{"implementsReplacesDocs":false}}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[tag=\"implements\"])","context":"any"}],"descriptionStyle":"tag"}]
// Message: Missing JSDoc @description declaration.

app.use(
  /** @type {express.ErrorRequestHandler} */
  (err, req, res, next) => {
    // foo
  }
);
// Message: Missing JSDoc block description.

app.use(
  /** @type {express.ErrorRequestHandler} */
  (
    (err, req, res, next) => {
      // foo
    }
  )
);
// Message: Missing JSDoc block description.

/** @type {TreeViewItemData[]} */
this.treeViewSelection = [];
// "jsdoc/require-description": ["error"|"warn", {"contexts":["AssignmentExpression"]}]
// Message: Missing JSDoc block description.

/**
 * @param foo Foo.
 */
export function quux (foo) {
  return foo;
}
// "jsdoc/require-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc block description.

/**
 * @param foo Foo.
 */
function quux (foo) {
  return foo;
}
module.exports = quux;
// "jsdoc/require-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc block description.

/**
 * @param foo Foo.
 */
function quux (foo) {
  return foo;
}
export {quux};
// "jsdoc/require-description": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc block description.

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
// "jsdoc/require-description": ["error"|"warn", {"contexts":["any"],"publicOnly":{"cjs":false,"esm":true}}]
// Message: Missing JSDoc block description.

module.exports = class Quux {
  /**
   *
   */
  method () {}
};
// "jsdoc/require-description": ["error"|"warn", {"contexts":["MethodDefinition"],"publicOnly":true}]
// Message: Missing JSDoc block description.

/**
 * Exported.
 */
export class Quux {
  /**
   *
   */
  method () {}
}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["MethodDefinition"],"publicOnly":true}]
// Message: Missing JSDoc block description.
````



<a name="user-content-require-description-passing-examples"></a>
<a name="require-description-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 *
 */

/**
 * @description
 * // arbitrary description content
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 * @description
 * quux(); // does something useful
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 * @description <caption>Valid usage</caption>
 * quux(); // does something useful
 *
 * @description <caption>Invalid usage</caption>
 * quux('random unwanted arg'); // results in an error
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 *
 */
class quux {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 *
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["ClassDeclaration"]}]

/**
 * @type {MyCallback}
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"exemptedBy":["type"]}]

/**
 *
 */
interface quux {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

interface quux {
  /**
   * If the thing should be checked.
   */
  checked?: boolean
}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["TSPropertySignature"]}]

/**
 *
 */
var quux = class {

};
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 *
 */
var quux = {

};
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 * Has an implicit description
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"body"}]

/**
 * Has an implicit description
 */
function quux () {

}

/**
 * Has an implicit description
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"any"}]

/**
 * @description Has an explicit description
 */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"any"}]

/**
 *
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"description":false}}}

class TestClass {
  /**
   * Test.
   */
  constructor() { }
}

class TestClass {
  /**
   *
   */
  constructor() { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkConstructors":false}]

class TestClass {
  /**
   * Test.
   */
  get Test() { }
}

class TestClass {
  /**
   *
   */
  get Test() { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkGetters":false}]

class TestClass {
  /**
   * Test.
   */
  set Test(value) { }
}

class TestClass {
  /**
   *
   */
  set Test(value) { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkSetters":false}]

class TestClass {
  /**
   *
   */
  get Test() { }

  /**
   *
   */
  set Test(value) { }
}
// "jsdoc/require-description": ["error"|"warn", {"checkGetters":false,"checkSetters":false,"contexts":["MethodDefinition"]}]

/**
 * Multi
 * line
 */
function quux () {

}

/** Single line */
function quux () {

}

/** @description something */
function quux () {

}
// "jsdoc/require-description": ["error"|"warn", {"descriptionStyle":"tag"}]

/**
 * @implements {Bar}
 */
class quux {

}
// Settings: {"jsdoc":{"implementsReplacesDocs":false}}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=/\\s{4}/]:has(JsdocTag[rawType=\"class\"])","context":"ClassDeclaration"}],"descriptionStyle":"tag"}]

/**
 * Has some
 *   description already.
 */
class quux {

}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[rawType=\"{Bar}\"])","context":"ClassDeclaration"}],"descriptionStyle":"tag"}]

/**
 * Has some
 *   description already.
 */
class quux {

}
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[rawType=\"{Bar}\"])","context":"any"}],"descriptionStyle":"tag"}]

/**
 * Has some
 *   description already.
 */
// "jsdoc/require-description": ["error"|"warn", {"contexts":[{"comment":"JsdocBlock[postDelimiter=\"\"]:has(JsdocTag[rawType=\"{Bar}\"])","context":"any"}],"descriptionStyle":"tag"}]

/**
 * @param foo Foo.
 */
function quux (foo) {
  return foo;
}
// "jsdoc/require-description": ["error"|"warn", {"publicOnly":true}]

/**
 * @param foo Foo.
 */
function quux (foo) {
  return foo;
}
module.exports = quux;
// "jsdoc/require-description": ["error"|"warn", {"publicOnly":{"cjs":false}}]

/**
 * Exported.
 */
export class Quux {
  /**
   *
   */
  #priv () {}
}

/**
 *
 */
class Local {
  /**
   *
   */
  method () {}
}
// "jsdoc/require-description": ["error"|"warn", {"contexts":["any"],"publicOnly":true}]
````

