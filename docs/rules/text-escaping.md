<a name="user-content-text-escaping"></a>
<a name="text-escaping"></a>
# <code>text-escaping</code>

* [Fixer](#user-content-text-escaping-fixer)
* [Options](#user-content-text-escaping-options)
    * [`escapeHTML`](#user-content-text-escaping-options-escapehtml)
    * [`escapeMarkdown`](#user-content-text-escaping-options-escapemarkdown)
* [Context and settings](#user-content-text-escaping-context-and-settings)
* [Failing examples](#user-content-text-escaping-failing-examples)
* [Passing examples](#user-content-text-escaping-passing-examples)


This rule can auto-escape certain characters that are input within block and
tag descriptions.

This rule may be desirable if your text is known not to contain HTML or
Markdown and you therefore do not wish for it to be accidentally interpreted
as such by the likes of Visual Studio Code or if you wish to view it escaped
within it or your documentation.

`@example` tag content will not be checked.

<a name="user-content-text-escaping-fixer"></a>
<a name="text-escaping-fixer"></a>
## Fixer

Auto-escapes certain HTML or Markdown characters that are input within block and
tag descriptions.

<a name="user-content-text-escaping-options"></a>
<a name="text-escaping-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-text-escaping-options-escapehtml"></a>
<a name="text-escaping-options-escapehtml"></a>
### <code>escapeHTML</code>

This option escapes all `<` and `&` characters (except those followed by
whitespace which are treated as literals by Visual Studio Code, and those in
Markdown code spans or fenced code, which are shown as is). Defaults to
`false`.

<a name="user-content-text-escaping-options-escapemarkdown"></a>
<a name="text-escaping-options-escapemarkdown"></a>
### <code>escapeMarkdown</code>

This option escapes the first backtick (`` ` ``) in a paired sequence.
Defaults to `false`.


<a name="user-content-text-escaping-context-and-settings"></a>
<a name="text-escaping-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|everywhere|
|Tags|``|
|Recommended|false|
|Settings||
|Options|`escapeHTML`, `escapeMarkdown`|

<a name="user-content-text-escaping-failing-examples"></a>
<a name="text-escaping-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * Some things to escape: <a> and &gt; and `test`
 */
// Message: You must include either `escapeHTML` or `escapeMarkdown`

/**
 * Some things to escape: <a> and &gt; and &#xabc; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or &

/**
 * Some things to escape: <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]
// Message: You have unescaped Markdown backtick sequences

/**
 * Some things to escape:
 * <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or &

/**
 * Some things to escape:
 * <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]
// Message: You have unescaped Markdown backtick sequences

/**
 * @param {SomeType} aName Some things to escape: <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or & in a tag

/**
 * @param {SomeType} aName Some things to escape: <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]
// Message: You have unescaped Markdown backtick sequences in a tag

/**
 * @param {SomeType} aName Some things to escape:
 * <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or & in a tag

/**
 * @param {SomeType} aName Some things to escape:
 * <a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]
// Message: You have unescaped Markdown backtick sequences in a tag

/**
 * Uses <b> and `x<y`.
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or &

/**
 * ```js
 * a<b
 * ```
 * Then <b>.
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or &

/**
 * Text with <b>bold</b> */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or &

/** @param x a <b> value */
function quux (x) {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
// Message: You have unescaped HTML characters < or & in a tag

/**
 * Some text to escape: `test` */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]
// Message: You have unescaped Markdown backtick sequences
````



<a name="user-content-text-escaping-passing-examples"></a>
<a name="text-escaping-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * Some things to escape: &lt;a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * Some things to escape: <a> and &gt; and \`test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]

/**
 * Some things to escape: < and &
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * Some things to escape: `
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]

/**
 * @param {SomeType} aName Some things to escape: &lt;a> and &gt; and `test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * @param {SomeType} aName Some things to escape: <a> and &gt; and \`test`
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]

/**
 * @param {SomeType} aName Some things to escape: < and &
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * @param {SomeType} aName Some things to escape: `
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]

/**
 * Nothing
 * to escape
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * @example
 * ```
 * Some things to escape: <a> and &gt; and &#xabc; and `test`
 * ```
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * @example
 * ```
 * Some things to escape: <a> and &gt; and &#xabc; and `test`
 * ```
 */
// "jsdoc/text-escaping": ["error"|"warn", {"escapeMarkdown":true}]

/**
 * Returns a `Map<string, number>` of counts.
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * True when `a&&b` holds.
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * Gets the element type.
 *
 * ```ts
 * type Example = ElementType<string[]>;
 * ```
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * Desc.
 * @returns {Map<string, number>} A `Map<string, number>` of counts.
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]

/**
 * Desc.
 * @remarks
 * ```ts
 * const m: Map<string, number> = count();
 * ```
 */
function quux () {}
// "jsdoc/text-escaping": ["error"|"warn", {"escapeHTML":true}]
````

