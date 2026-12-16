<a name="user-content-require-tags"></a>
<a name="require-tags"></a>
# <code>require-tags</code>

Requires tags be present, optionally for specific contexts.

<a name="user-content-require-tags-options"></a>
<a name="require-tags-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-tags-options-tags"></a>
<a name="require-tags-options-tags"></a>
### <code>tags</code>

May be an array of either strings or objects with
a string `tag` property and `context` string property.


|||
|---|---|
|Context|everywhere|
|Tags|(Any)|
|Recommended|false|
|Settings||
|Options|`tags`|

<a name="user-content-require-tags-failing-examples"></a>
<a name="require-tags-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * Desc.
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":["since","version"]}]
// Message: Missing required tag "since"

/**
 *
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":["see"]}]
// Message: Missing required tag "see"

/**
 *
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":[{"context":"FunctionDeclaration","tag":"see"}]}]
// Message: Missing required tag "see"

/**
 * @type {SomeType}
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":[{"context":"FunctionDeclaration","tag":"see"}]}]
// Message: Missing required tag "see"

/**
 * @type {SomeType}
 */
function quux () {}
// Message: Rule `require-tags` is missing a `tags` option.

/**
 * Desc.
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":["memberof!"]}]
// Message: Missing required tag "memberof!"

/**
 * Desc.
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":["vue.prop"]}]
// Message: Missing required tag "vue.prop"
````



<a name="user-content-require-tags-passing-examples"></a>
<a name="require-tags-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @see
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":["see"]}]

/**
 *
 */
class Quux {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":[{"context":"FunctionDeclaration","tag":"see"}]}]

/**
 * @memberof! Foo
 */
function quux () {}
// "jsdoc/require-tags": ["error"|"warn", {"tags":["memberof!"]}]
````

