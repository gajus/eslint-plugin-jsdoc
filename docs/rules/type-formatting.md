<a name="user-content-type-formatting"></a>
<a name="type-formatting"></a>
# <code>type-formatting</code>

Formats JSDoc type values.

Note that this rule should be considered **experimental**. The stringification
might not preserve other aspects of your original formatting and there could be
errors.

Currently offers the following options for formatting types.

<a name="user-content-type-formatting-options"></a>
<a name="type-formatting-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-type-formatting-options-arraybrackets"></a>
<a name="type-formatting-options-arraybrackets"></a>
### <code>arrayBrackets</code>

Determines how array generics are represented. Set to `angle` for the style `Array<type>` or `square` for the style `type[]`. Defaults to "square". Not applied in `closure` mode, which has no `type[]` syntax.

<a name="user-content-type-formatting-options-arrowfunctionpostreturnmarkerspacing"></a>
<a name="type-formatting-options-arrowfunctionpostreturnmarkerspacing"></a>
### <code>arrowFunctionPostReturnMarkerSpacing</code>

The space character (if any) to use after return markers (`=>`). Defaults to " ".

<a name="user-content-type-formatting-options-arrowfunctionprereturnmarkerspacing"></a>
<a name="type-formatting-options-arrowfunctionprereturnmarkerspacing"></a>
### <code>arrowFunctionPreReturnMarkerSpacing</code>

The space character (if any) to use before return markers (`=>`). Defaults to " ".

<a name="user-content-type-formatting-options-enablefixer"></a>
<a name="type-formatting-options-enablefixer"></a>
### <code>enableFixer</code>

Whether to enable the fixer. Defaults to `true`.

<a name="user-content-type-formatting-options-functionorclassparameterspacing"></a>
<a name="type-formatting-options-functionorclassparameterspacing"></a>
### <code>functionOrClassParameterSpacing</code>

The space character (if any) to use between function or class parameters. Defaults to " ".

<a name="user-content-type-formatting-options-functionorclasspostgenericspacing"></a>
<a name="type-formatting-options-functionorclasspostgenericspacing"></a>
### <code>functionOrClassPostGenericSpacing</code>

The space character (if any) to use after a generic expression in a function or class. Defaults to "".

<a name="user-content-type-formatting-options-functionorclasspostreturnmarkerspacing"></a>
<a name="type-formatting-options-functionorclasspostreturnmarkerspacing"></a>
### <code>functionOrClassPostReturnMarkerSpacing</code>

The space character (if any) to use after return markers (`:`). Defaults to "".

<a name="user-content-type-formatting-options-functionorclassprereturnmarkerspacing"></a>
<a name="type-formatting-options-functionorclassprereturnmarkerspacing"></a>
### <code>functionOrClassPreReturnMarkerSpacing</code>

The space character (if any) to use before return markers (`:`). Defaults to "".

<a name="user-content-type-formatting-options-functionorclasstypeparameterspacing"></a>
<a name="type-formatting-options-functionorclasstypeparameterspacing"></a>
### <code>functionOrClassTypeParameterSpacing</code>

The space character (if any) to use between type parameters in a function or class. Defaults to " ".

<a name="user-content-type-formatting-options-genericandtupleelementspacing"></a>
<a name="type-formatting-options-genericandtupleelementspacing"></a>
### <code>genericAndTupleElementSpacing</code>

The space character (if any) to use between elements in generics and tuples. Defaults to " ".

<a name="user-content-type-formatting-options-genericdot"></a>
<a name="type-formatting-options-genericdot"></a>
### <code>genericDot</code>

Boolean value of whether to use a dot before the angled brackets of a generic (e.g., `SomeType.<AnotherType>`). Defaults to `false`.

<a name="user-content-type-formatting-options-ignoremultilinetuples"></a>
<a name="type-formatting-options-ignoremultilinetuples"></a>
### <code>ignoreMultilineTuples</code>

Leave the entire type unchanged when it is a tuple spanning multiple lines. Single-line tuples and tuples inside other types are still formatted. Defaults to `false`.

<a name="user-content-type-formatting-options-keyvaluepostcolonspacing"></a>
<a name="type-formatting-options-keyvaluepostcolonspacing"></a>
### <code>keyValuePostColonSpacing</code>

The amount of spacing (if any) after the colon of a key-value or object-field pair. Defaults to " ".

<a name="user-content-type-formatting-options-keyvaluepostkeyspacing"></a>
<a name="type-formatting-options-keyvaluepostkeyspacing"></a>
### <code>keyValuePostKeySpacing</code>

The amount of spacing (if any) immediately after keys in a key-value or object-field pair. Defaults to "".

<a name="user-content-type-formatting-options-keyvaluepostoptionalspacing"></a>
<a name="type-formatting-options-keyvaluepostoptionalspacing"></a>
### <code>keyValuePostOptionalSpacing</code>

The amount of spacing (if any) after the optional operator (`?`) in a key-value or object-field pair. Defaults to "".

<a name="user-content-type-formatting-options-keyvaluepostvariadicspacing"></a>
<a name="type-formatting-options-keyvaluepostvariadicspacing"></a>
### <code>keyValuePostVariadicSpacing</code>

The amount of spacing (if any) after a variadic operator (`...`) in a key-value pair. Defaults to "".

<a name="user-content-type-formatting-options-methodquotes"></a>
<a name="type-formatting-options-methodquotes"></a>
### <code>methodQuotes</code>

The style of quotation mark for surrounding method names when quoted. Defaults to `double`

<a name="user-content-type-formatting-options-objectfieldindent"></a>
<a name="type-formatting-options-objectfieldindent"></a>
### <code>objectFieldIndent</code>

A string indicating the whitespace to be added on each line preceding an
object property-value field. Defaults to the empty string.

<a name="user-content-type-formatting-options-objectfieldquote"></a>
<a name="type-formatting-options-objectfieldquote"></a>
### <code>objectFieldQuote</code>

Whether and how object field properties should be quoted (e.g., `{"a": string}`).
Set to `single`, `double`, or `null`. Defaults to `null` (no quotes unless
required due to special characters within the field). Digits will be kept as is,
regardless of setting (they can either represent a digit or a string digit).

<a name="user-content-type-formatting-options-objectfieldseparator"></a>
<a name="type-formatting-options-objectfieldseparator"></a>
### <code>objectFieldSeparator</code>

For object properties, specify whether a "semicolon", "comma", "linebreak",
"semicolon-and-linebreak", or "comma-and-linebreak" should be used after
each object property-value pair.

Defaults to `"comma"`.

<a name="user-content-type-formatting-options-objectfieldseparatoroptionallinebreak"></a>
<a name="type-formatting-options-objectfieldseparatoroptionallinebreak"></a>
### <code>objectFieldSeparatorOptionalLinebreak</code>

Whether `objectFieldSeparator` set to `"semicolon-and-linebreak"` or
`"comma-and-linebreak"` should be allowed to optionally drop the linebreak.

Defaults to `true`.

<a name="user-content-type-formatting-options-objectfieldseparatortrailingpunctuation"></a>
<a name="type-formatting-options-objectfieldseparatortrailingpunctuation"></a>
### <code>objectFieldSeparatorTrailingPunctuation</code>

If `separatorForSingleObjectField` is not in effect (i.e., if it is `false`
or there are multiple property-value object fields present), this property
will determine whether to add punctuation corresponding to the
`objectFieldSeparator` (e.g., a semicolon) to the final object field.
Defaults to `false`.

<a name="user-content-type-formatting-options-objecttypebracketspacing"></a>
<a name="type-formatting-options-objecttypebracketspacing"></a>
### <code>objectTypeBracketSpacing</code>

The space character (if any) to add after an object's initial curly bracket and before its ending curly bracket

<a name="user-content-type-formatting-options-parameterdefaultvaluespacing"></a>
<a name="type-formatting-options-parameterdefaultvaluespacing"></a>
### <code>parameterDefaultValueSpacing</code>

The space character (if any) to use between the equal signs of a default value. Defaults to " ".

<a name="user-content-type-formatting-options-postmethodnamespacing"></a>
<a name="type-formatting-options-postmethodnamespacing"></a>
### <code>postMethodNameSpacing</code>

The space character (if any) to add after a method name. Defaults to "".

<a name="user-content-type-formatting-options-postnewspacing"></a>
<a name="type-formatting-options-postnewspacing"></a>
### <code>postNewSpacing</code>

The space character (if any) to add after "new" in a constructor. Defaults to " ".

<a name="user-content-type-formatting-options-separatorforsingleobjectfield"></a>
<a name="type-formatting-options-separatorforsingleobjectfield"></a>
### <code>separatorForSingleObjectField</code>

Whether to apply the `objectFieldSeparator` (e.g., a semicolon) when there
is only one property-value object field present. Defaults to `false`.

<a name="user-content-type-formatting-options-stringquotes"></a>
<a name="type-formatting-options-stringquotes"></a>
### <code>stringQuotes</code>

How string literals should be quoted (e.g., `"abc"`). Set to `single`
or `double`. Defaults to 'double'.

<a name="user-content-type-formatting-options-trailingpunctuationmultilineonly"></a>
<a name="type-formatting-options-trailingpunctuationmultilineonly"></a>
### <code>trailingPunctuationMultilineOnly</code>

If `objectFieldSeparatorTrailingPunctuation` is set, this will determine whether the trailing punctuation is only added when the type is multiline

<a name="user-content-type-formatting-options-typebracketspacing"></a>
<a name="type-formatting-options-typebracketspacing"></a>
### <code>typeBracketSpacing</code>

A string of spaces that will be added immediately after the type's initial
curly bracket and immediately before its ending curly bracket. Defaults
to the empty string.

<a name="user-content-type-formatting-options-unionspacing"></a>
<a name="type-formatting-options-unionspacing"></a>
### <code>unionSpacing</code>

Determines the spacing to add to unions (`|`). Defaults to a single space (`" "`).


|||
|---|---|
|Context|everywhere|
|Tags|`param`, `property`, `returns`, `this`, `throws`, `type`, `typedef`, `yields`|
|Recommended|false|
|Settings|`mode`|
|Options|`arrayBrackets`, `arrowFunctionPostReturnMarkerSpacing`, `arrowFunctionPreReturnMarkerSpacing`, `enableFixer`, `functionOrClassParameterSpacing`, `functionOrClassPostGenericSpacing`, `functionOrClassPostReturnMarkerSpacing`, `functionOrClassPreReturnMarkerSpacing`, `functionOrClassTypeParameterSpacing`, `genericAndTupleElementSpacing`, `genericDot`, `ignoreMultilineTuples`, `keyValuePostColonSpacing`, `keyValuePostKeySpacing`, `keyValuePostOptionalSpacing`, `keyValuePostVariadicSpacing`, `methodQuotes`, `objectFieldIndent`, `objectFieldQuote`, `objectFieldSeparator`, `objectFieldSeparatorOptionalLinebreak`, `objectFieldSeparatorTrailingPunctuation`, `objectTypeBracketSpacing`, `parameterDefaultValueSpacing`, `postMethodNameSpacing`, `postNewSpacing`, `separatorForSingleObjectField`, `stringQuotes`, `trailingPunctuationMultilineOnly`, `typeBracketSpacing`, `unionSpacing`|

<a name="user-content-type-formatting-failing-examples"></a>
<a name="type-formatting-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @param {[string,number]} pair
 *   Continued description.
 */
// "jsdoc/type-formatting": ["error"|"warn", {"ignoreMultilineTuples":true}]
// Message: There was an error with type formatting

/**
 * @type {Array<[
 *   number,
 *   string
 * ]>}
 */
// "jsdoc/type-formatting": ["error"|"warn", {"ignoreMultilineTuples":true}]
// Message: Array bracket style should be square

/**
 * @typedef {[
 *   [A, B],
 *   [C, D],
 * ]} Pairs
 */
// Message: There was an error with type formatting

/**
 * @type {{"it's": string}}
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldQuote":"single"}]
// Message: Inconsistent object field quotes single

/**
 * @type {{'say "hi"'(): void}}
 */
// "jsdoc/type-formatting": ["error"|"warn", {"methodQuotes":"double"}]
// Message: Method quoting style should be "double"

/**
 * @param {{a: string; b: number; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon"}]
// Message: Inconsistent semicolon separator usage

/**
 * @param {{a: string; b: number; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon","objectFieldSeparatorTrailingPunctuation":true}]
// Message: Inconsistent semicolon separator usage

/** @type {{[K in 'a' | 'b']: number}} */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparatorTrailingPunctuation":true}]
// Message: Inconsistent double string quotes usage

/**
 * @type {{a: {[K in keyof T]: T[K];}, b: string}}
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparatorTrailingPunctuation":true,"separatorForSingleObjectField":true}]
// Message: Inconsistent comma separator usage

/**
 * @param {{a: string; b: number; c: boolean,}} cfg
 */
// Settings: {"jsdoc":{"mode":"permissive"}}
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon"}]
// Message: Inconsistent semicolon separator usage

/**
 * @param {{a: string; b: number; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"enableFixer":false,"objectFieldSeparator":"semicolon"}]
// Message: Inconsistent semicolon separator usage

/**
 * @param {{a: string, b: number; c: boolean;}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma"}]
// Message: Inconsistent comma separator usage

/**
 * @param {{a: string, b: number; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**
 * @param {{
 *   a: string,
 *   b: number;
 *   c: boolean,
 * }} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**
 * @param {'abc'} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"stringQuotes":"double"}]
// Message: Inconsistent double string quotes usage

/**
 * @param {"it's"} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"stringQuotes":"single"}]
// Message: Inconsistent single string quotes usage

/**
 * @param {'say "hi" \' \\'} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"stringQuotes":"double"}]
// Message: Inconsistent double string quotes usage

/**
 * @param {Array<string>} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"square"}]
// Message: Array bracket style should be square

/**
 * @param {SomeType<string>} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericDot":true}]
// Message: Dot usage should be true

/**
 * @param {{a: string}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldQuote":"double"}]
// Message: Inconsistent object field quotes double

/**
 * @param {{"a": string}} cfg
 */
// Message: Inconsistent object field quotes null

/**
 * @param {{a: string}} cfg A long
 *   description
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon","separatorForSingleObjectField":true}]
// Message: Inconsistent semicolon separator usage

/** @param {{a: string, b: number; c: boolean,}} cfg */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**
 * @param {{a: string, b: number; c: boolean,}} cfg */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/** @param {{a: string, b: number; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**
 * @param {{
 *   a: string,
 *   b: number
 * }} cfg A long
 *   description
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon-and-linebreak"}]
// Message: Inconsistent semicolon-and-linebreak separator usage

/**
 * @param {{
 *   a: string,
 *   b: number
 * }} cfg A long
 *   description
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon-and-linebreak","objectFieldSeparatorTrailingPunctuation":true}]
// Message: Inconsistent semicolon-and-linebreak separator usage

/**
 * @param {ab | cd} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"unionSpacing":""}]
// Message: Inconsistent "" union spacing usage

/**
 * Due to jsdoc-type-pratt-parser not consuming whitespace, the exact
 *   error will not be reported.
 * @param {ab|cd} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"unionSpacing":" "}]
// Message: There was an error with type formatting

/**
 * Due to jsdoc-type-pratt-parser representing the separator at the
 *   object level, the exact error will not be reported.
 * @param {{a: string, b: number; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma"}]
// Message: There was an error with type formatting

/**
 * @type {string}
 */
// "jsdoc/type-formatting": ["error"|"warn", {"typeBracketSpacing":" "}]
// Message: Must have initial and final " " spacing

/**
 * @type { string }
 */
// "jsdoc/type-formatting": ["error"|"warn", {"typeBracketSpacing":""}]
// Message: Must have no initial spacing

/**
 * @param {{a: string, b: number}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon-and-linebreak","objectFieldSeparatorOptionalLinebreak":true}]
// Message: Inconsistent semicolon-and-linebreak separator usage

/**
 * @param {{
 *   a: string,
 *   b: number
 * }} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon-and-linebreak","objectFieldSeparatorOptionalLinebreak":true}]
// Message: Inconsistent semicolon-and-linebreak separator usage

/**
 * @param {SomeType<T, U>} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericAndTupleElementSpacing":""}]
// Message: Element spacing should be ""

/**
 * @param {[string, number]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericAndTupleElementSpacing":""}]
// Message: Element spacing should be ""

/**
 * @param {<T, U extends V = string, W = string>(x: T) => U} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"parameterDefaultValueSpacing":""}]
// Message: Default value spacing should be ""

/**
 * @param {{a: 3}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostColonSpacing":""}]
// Message: Post colon spacing should be ""

/**
 * @param {{a: 3}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostKeySpacing":" "}]
// Message: Post key spacing should be " "

/**
 * @param {{a?: 3}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostOptionalSpacing":" "}]
// Message: Post optional (`?`) spacing should be " "

/**
 * @param {[a: 3]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostColonSpacing":""}]
// Message: Post colon spacing should be ""

/**
 * @param {[a: 3]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostKeySpacing":" "}]
// Message: Post key spacing should be " "

/**
 * @param {[a?: 3]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostOptionalSpacing":" "}]
// Message: Post optional (`?`) spacing should be " "

/**
 * @param {() => void} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"arrowFunctionPostReturnMarkerSpacing":""}]
// Message: Post-return-marker spacing should be ""

/**
 * @param {() => void} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"arrowFunctionPreReturnMarkerSpacing":""}]
// Message: Pre-return-marker spacing should be ""

/**
 * @param {{hello(): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"postMethodNameSpacing":" "}]
// Message: Post-method-name spacing should be " "

/**
 * @param {{new (): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"postNewSpacing":""}]
// Message: Post-`new` spacing should be ""

/**
 * @param {function(): void} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassPreReturnMarkerSpacing":" "}]
// Message: Pre-return-marker spacing should be " "

/**
 * @param {{new (): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassPostReturnMarkerSpacing":""}]
// Message: Post-return-marker spacing should be ""

/**
 * @param {{method(a: string, b: number): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassParameterSpacing":""}]
// Message: Parameter spacing should be ""

/**
 * @param {{method<T>(a: T, b: number): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassPostGenericSpacing":" "}]
// Message: Post-generic spacing should be " "

/**
 * @param {{method<T, U>(a: T, b: U): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassTypeParameterSpacing":""}]
// Message: Type parameter spacing should be ""

/**
 * @param {{'some-method'(a: string, b: number): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"methodQuotes":"double"}]
// Message: Method quoting style should be "double"

/**
 * @param {[a: string, ...b: number]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostVariadicSpacing":" "}]
// Message: Post variadic (`...`) spacing should be " "

/**
 * @param {{a: string}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectTypeBracketSpacing":" "}]
// Message: There was an error with type formatting

/**
 * @typedef {{ a: boolean, b: string, c: number, }} Example
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma-and-linebreak","objectFieldSeparatorTrailingPunctuation":true,"objectTypeBracketSpacing":" ","trailingPunctuationMultilineOnly":true}]
// Message: There was an error with type formatting

/**
 * @typedef {{
 * a: boolean,
 * b: string,
 * c: number
 * }} Example
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma-and-linebreak","objectFieldSeparatorTrailingPunctuation":true,"objectTypeBracketSpacing":" ","trailingPunctuationMultilineOnly":true}]
// Message: Inconsistent comma-and-linebreak separator usage

/**
 * @param {{a: string; b: {bar: string; [Symbol.dispose](): void}; c: boolean,}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon"}]
// Message: Inconsistent semicolon separator usage

/**
 * @param {{a: string; b: {bar: string; [Symbol.dispose](): void}; c: boolean,}} cfg
 */
// Settings: {"jsdoc":{"mode":"permissive"}}
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon"}]
// Message: Inconsistent semicolon separator usage

/**
 * @param {{a: string,
 *   b: number}} obj The obj
 */
function quux (obj) {}
// Message: Inconsistent comma separator usage

/**
 * @param {Array<string>}
 *   foo The foo description
 */
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {Array<string>}
 *   foo The foo */
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {Array<() => void>} foo The foo
 */
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {Array<keyof Foo>} foo The foo
 */
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {Array<?Foo>} foo The foo
 */
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {Array<A extends B ? C : D>} foo The foo
 */
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {{a: string, b: number}} cfg The configuration
 */
function quux (cfg) {}
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**
 * @returns {{a: string, b: number}} The result
 */
function quux () {}
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/** @param {{a: string, b: number}} cfg The configuration */
function quux (cfg) {}
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**
 * @param {readonly string[][]} names The names.
 */
function quux (names) {}
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"angle"}]
// Message: Array bracket style should be angle

/** @type {{
 *   a: string;
 * }} */
let x;
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma"}]
// Message: Inconsistent comma separator usage

/** @type {{\r
 *   a: string;\r
 * }} */\r
let x;
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma"}]
// Message: Inconsistent comma separator usage

/** @param {{a: string, b: number}} cfg */\r
function quux (cfg) {}
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"linebreak"}]
// Message: Inconsistent linebreak separator usage

/**\r
 * @param {Array<string>}\r
 *   foo The foo */\r
function quux (foo) {}
// Message: Array bracket style should be square

/**
 * @param {{a: {}}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparatorTrailingPunctuation":true}]
// Message: Inconsistent comma separator usage

/**
 * @param
 * {Array<string>} cfg The items
 */
// Message: Array bracket style should be square

/**
 * @returns
 *   {Array<string>}
 */
// Message: Array bracket style should be square

/**
 * @type {typeof Array<string[]>[]}
 */
// Settings: {"jsdoc":{"mode":"typescript"}}
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"angle"}]
// Message: Array bracket style should be angle
````



<a name="user-content-type-formatting-passing-examples"></a>
<a name="type-formatting-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/** @type {{[K in keyof T]: T[K]}} */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparatorTrailingPunctuation":true,"separatorForSingleObjectField":true}]

/** @type {{[K in keyof T]: T[K];}} */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon","objectFieldSeparatorTrailingPunctuation":true}]

/**
 * @typedef {[
 *   [A, B],
 *   [C, D],
 * ]} Pairs
 */
// "jsdoc/type-formatting": ["error"|"warn", {"ignoreMultilineTuples":true}]

/**
 * @param {[
 *   x: number,
 *   y: number,
 * ]} point
 */
// "jsdoc/type-formatting": ["error"|"warn", {"ignoreMultilineTuples":true}]

/**
 * @param {{a: string; b: number; c: boolean}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"semicolon"}]

/**
 * @param {"abc"} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"stringQuotes":"double"}]

/**
 * @param {string[]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"square"}]

/**
 * @param {SomeType.<string>} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericDot":true}]

/**
 * @param {A<} badParam
 */

/**
 * @param {{"a bc": string}} quotedKeyParam
 */

/**
 * @param {{55: string}} quotedKeyParam
 */

/**
 * @param {{"a-b-c": string}} quotedKeyParam
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldQuote":null}]

/**
 * @param {{55: string}} quotedKeyParam
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldQuote":"double"}]

/**
 * @param {ab | cd} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"unionSpacing":" "}]

/**
 * @param {ab|cd} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"unionSpacing":""}]

/**
 * @param cfg
 */

/**
 * @param {{a: string; b: number}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon-and-linebreak","objectFieldSeparatorOptionalLinebreak":true}]

/**
 * @param {{
 *   a: string;
 *   b: number
 * }} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldIndent":"  ","objectFieldSeparator":"semicolon-and-linebreak","objectFieldSeparatorOptionalLinebreak":true}]

/**
 * @param {SomeType<T,U>} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericAndTupleElementSpacing":""}]

/**
 * @param {SomeType<T, U>} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericAndTupleElementSpacing":" "}]

/**
 * @param {[string,number]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"genericAndTupleElementSpacing":""}]

/**
 * @param {<T, U extends V=string, W=string>(x: T) => U} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"parameterDefaultValueSpacing":""}]

/**
 * @param {{a:3}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostColonSpacing":""}]

/**
 * @param {{a : 3}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostKeySpacing":" "}]

/**
 * @param {{a? : 3}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostOptionalSpacing":" "}]

/**
 * @param {[a:3]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostColonSpacing":""}]

/**
 * @param {[a : 3]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostKeySpacing":" "}]

/**
 * @param {[a? : 3]} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"keyValuePostOptionalSpacing":" "}]

/**
 * @param {() =>void} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"arrowFunctionPostReturnMarkerSpacing":""}]

/**
 * @param {()=> void} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"arrowFunctionPreReturnMarkerSpacing":""}]

/**
 * @param {{hello (): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"postMethodNameSpacing":" "}]

/**
 * @param {{new(): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"postNewSpacing":""}]

/**
 * @param {{new (): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"postNewSpacing":" "}]

/**
 * @param {function() : void} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassPreReturnMarkerSpacing":" "}]

/**
 * @param {{new ():void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassPostReturnMarkerSpacing":""}]

/**
 * @param {{method(a: string,b: number): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassParameterSpacing":""}]

/**
 * @param {{method<T> (a: T, b: number): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassPostGenericSpacing":" "}]

/**
 * @param {{method<T,U>(a: T, b: U): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"functionOrClassTypeParameterSpacing":""}]

/**
 * @param {{"some-method"(a: string, b: number): void}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"methodQuotes":"double"}]

/**
 * @param {{a: string}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectTypeBracketSpacing":""}]

/**
 * @typedef {{ a: boolean, b: string, c: number }} Example
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma-and-linebreak","objectFieldSeparatorTrailingPunctuation":true,"objectTypeBracketSpacing":" ","trailingPunctuationMultilineOnly":true}]

/**
 * @typedef {{
 * a: boolean,
 * b: string,
 * c: number,
 * }} Example
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma-and-linebreak","objectFieldSeparatorTrailingPunctuation":true,"objectTypeBracketSpacing":" ","trailingPunctuationMultilineOnly":true}]

/**
 * @template {string} K
 * @typedef {K extends keyof AllCodeGenerationSchemas ? AllCodeGenerationSchemas[K] : EXPECTED_ANY} CodeGenValue
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparator":"comma-and-linebreak","objectFieldSeparatorTrailingPunctuation":true,"objectTypeBracketSpacing":" ","trailingPunctuationMultilineOnly":true}]

/**
 * @param {Array<string>} foo The foo
 */
function quux (foo) {}
// Settings: {"jsdoc":{"mode":"closure"}}

/**
 * @param {readonly string[]} names The names.
 */
function quux (names) {}
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"angle"}]

/**
 * @param {{}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectFieldSeparatorTrailingPunctuation":true}]

/**
 * @param {{}} cfg
 */
// "jsdoc/type-formatting": ["error"|"warn", {"objectTypeBracketSpacing":" "}]

/**
 * @type {typeof someValue[]}
 */
// Settings: {"jsdoc":{"mode":"typescript"}}
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"angle"}]

/**
 * @type {typeof Array<string>}
 */
// Settings: {"jsdoc":{"mode":"typescript"}}

/**
 * @type {typeof someValue[][]}
 */
// Settings: {"jsdoc":{"mode":"typescript"}}
// "jsdoc/type-formatting": ["error"|"warn", {"arrayBrackets":"angle"}]

/**
 * @type {typeof Array<string>[]}
 */
// Settings: {"jsdoc":{"mode":"typescript"}}
````

