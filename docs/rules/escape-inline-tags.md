<a name="user-content-escape-inline-tags"></a>
<a name="escape-inline-tags"></a>
# <code>escape-inline-tags</code>

Reports use of JSDoc tags in non-tag positions (in the default "typescript" mode).

Note that while the JSDoc standard refers to inline tags as those being surrounded
by curly brackets, such as those in the form `{@link https://example.com}`, for the
purposes of this rule, we are referring to inline tags as a simple reference to
tags such as `@param` outside of the normal location of a tag and which may need to
be wrapped in `{}` to be proper inline JSDoc or need to be escaped with `\` or
wrapped with ` to be normal text. E.g.

```js
/** Supports shorthands such as `@yearly` to simplify setup. */
```

<a name="user-content-escape-inline-tags-options"></a>
<a name="escape-inline-tags-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-escape-inline-tags-options-allowedinlinetags"></a>
<a name="escape-inline-tags-options-allowedinlinetags"></a>
### <code>allowedInlineTags</code>

A listing of tags you wish to allow unescaped. Defaults to an empty array.

<a name="user-content-escape-inline-tags-options-enablefixer"></a>
<a name="escape-inline-tags-options-enablefixer"></a>
### <code>enableFixer</code>

Whether to enable the fixer. Defaults to `false`.

<a name="user-content-escape-inline-tags-options-fixtype"></a>
<a name="escape-inline-tags-options-fixtype"></a>
### <code>fixType</code>

How to escape the inline tag.

May be "backticks" to enclose tags in backticks (treating as code segments), or
"backslash" to escape tags with a backslash, i.e., `\@`

Defaults to "backslash".


|||
|---|---|
|Context|everywhere|
|Tags|``|
|Recommended|true (unless `mode` is changed away from "typescript")|
|Settings|`mode`|
|Options|`allowedInlineTags`, `enableFixer`, `fixType`|

<a name="user-content-escape-inline-tags-failing-examples"></a>
<a name="escape-inline-tags-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * Use the @Component decorator.
 * ```ts
 * @Component({selector: 'app'})
 * ```
 */
function quux () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@Component}, \@Component, or `@Component`?

/**
 * Use @thing, not `a
 * @thing` span.
 */
function quux () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true,"fixType":"backticks"}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@thing}, \@thing, or `@thing`?

/**
 * @remarks
 * ```ts
 * @Component({selector: 'app'})
 * ```
 * Use @outside the fence.
 */
function quux () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@outside}, \@outside, or `@outside`?

/**\r
 * Supports @yearly and\r
 * more.\r
 */\r
function quux () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * @file Use @outside before `npm init @eslint/config`.
 */
// Message: Unexpected inline JSDoc tag. Did you mean to use {@outside}, \@outside, or `@outside`?

/**
 * @file Run `npm init @eslint/config` with @outside.
 */
// Message: Unexpected inline JSDoc tag. Did you mean to use {@outside}, \@outside, or `@outside`?

/**
 * @file Run `npm init @eslint/config without a closing backtick.
 */
// Message: Unexpected inline JSDoc tag. Did you mean to use {@eslint}, \@eslint, or `@eslint`?

/**
 * @file Literal \`npm init @eslint/config` text.
 */
// Message: Unexpected inline JSDoc tag. Did you mean to use {@eslint}, \@eslint, or `@eslint`?

/**
 *
 * Whether to include a @yearly, @monthly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * Some text
 * Whether to include a @yearly, @monthly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * Whether to include a @yearly, @yearly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * Whether to include a @yearly,
 * or @yearly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * Whether to include a @yearly, @monthly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"allowedInlineTags":["monthly"],"enableFixer":true,"fixType":"backticks"}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * Some description @sth
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@sth}, \@sth, or `@sth`?

/**
 * Some description @sth
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":false}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@sth}, \@sth, or `@sth`?

/**
 * @param includeNonStandard Whether to include a @yearly, @monthly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * Some description @scope and {@link @scope/pkg#Member}
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@scope}, \@scope, or `@scope`?

/**
 * Some description {@example @scope/pkg}
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@scope}, \@scope, or `@scope`?

/**
 * Some description {@link @scope/pkg#Member
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@scope}, \@scope, or `@scope`?

/**
 * Some description {@ @scope/pkg}
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@scope}, \@scope, or `@scope`?

/**
 * @param includeNonStandard Whether to include a @yearly, @monthly etc text labels in the generated expression.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"allowedInlineTags":["monthly"],"enableFixer":true,"fixType":"backticks"}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@yearly}, \@yearly, or `@yearly`?

/**
 * @param aName @sth
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@sth}, \@sth, or `@sth`?

/**
 * @param aName @sth
 *   and @another
 * @param anotherName @yetAnother
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@sth}, \@sth, or `@sth`?

/**
 * @param aName @sth
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":false}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@sth}, \@sth, or `@sth`?

/**
 * @param cmd The command, e.g. `npm i @angular/core`.
 *   See @angular for the rest.
 */
function run (cmd) {}
// Message: Unexpected inline JSDoc tag. Did you mean to use {@angular}, \@angular, or `@angular`?

/**
 * @param cmd The command, e.g. `npm i @angular/core`.
 *   See @angular for the rest.
 */
function run (cmd) {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@angular}, \@angular, or `@angular`?

/**
 * @returns The {@link @types/node#Buffer} value,
 *   as typed by @types.
 */
function read () {}
// Message: Unexpected inline JSDoc tag. Did you mean to use {@types}, \@types, or `@types`?

/**
 * Options:
 *   - `strict`: fail fast
 *     on the first error.
 *
 * Mark private APIs with @internal.
 * @param {string} mode The mode.
 */
function run (mode) {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@internal}, \@internal, or `@internal`?

/**
 * Use @foo carefully:
 *
 *	if (a) {
 *	  b();
 *	}
 */
function run () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@foo}, \@foo, or `@foo`?

/** Use @foo here. */
function quux () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@foo}, \@foo, or `@foo`?

/**
 * Use @foo here. */
function quux () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@foo}, \@foo, or `@foo`?

/**
 * Supports @link and @linkcode in the text.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true,"fixType":"backticks"}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@link}, \@link, or `@link`?

/**
 * Supports @link and @linkcode in the text.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"allowedInlineTags":["linkcode"],"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@link}, \@link, or `@link`?

/**
 * @param text Supports @link and @linkcode in the text.
 */
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]
// Message: Unexpected inline JSDoc tag. Did you mean to use {@link}, \@link, or `@link`?
````



<a name="user-content-escape-inline-tags-passing-examples"></a>
<a name="escape-inline-tags-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * Registers a component.
 * @remarks
 * ```ts
 * @Component({selector: 'app'})
 * class App {}
 * ```
 */
export function register () {}
// "jsdoc/escape-inline-tags": ["error"|"warn", {"enableFixer":true}]

/**
 * @description
 * ```ts
 * @Component({selector: 'app'})
 * ```
 */
export function register () {}

/**
 * @file Main CLI that is run via the `npm init @eslint/config` command.
 */

/**
 * @param value Run ``npm `init` @eslint/config``.
 */

/**
 * A description with an escaped \@tag.
 */

/**
 * A description with a markdown `@tag`.
 */

/**
 * A description with a non@tag.
 */

/**
 * @param {SomeType} aName A description with an escaped \@tag.
 */

/**
 * @param {SomeType} aName A description with a markdown `@tag`.
 */

/**
 * @param {SomeType} aName A description with a non@tag.
 */

/**
 * {@link https://example.com}
 */

/**
 * A description with a {@link https://example.com}
 */

/**
 * Use this CodeMirror {@link @codemirror/state#StateField} reference.
 */

/**
 * @someTag {@link https://example.com}
 */

/**
 * @param {SomeType} aName {@link https://example.com}
 */

/**
 * @param {SomeType} aName {@inheritDoc @scope-name/pkg-name#Member}
 */

/**
 * @param {SomeType} aName A description with a {@link https://example.com}.
 */

/**
 * A description with a multi-line inline tag {@link
 * @scope/pkg#Member} reference.
 */

/**
 * @example
 * Here are some unescaped tags: @yearly, @monthly
 */

/**
 * Whether to include a @yearly, @monthly etc text labels in the generated expression.
 */
// Settings: {"jsdoc":{"mode":"jsdoc"}}
````

