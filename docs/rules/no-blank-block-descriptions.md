<a name="user-content-no-blank-block-descriptions"></a>
<a name="no-blank-block-descriptions"></a>
### <code>no-blank-block-descriptions</code>



If tags are present, this rule will prevent empty lines in the
block description.

If no tags are present, this rule will prevent extra empty lines
in the block description.

<a name="user-content-fixer"></a>
<a name="fixer"></a>
## Fixer

Strips empty lines in block descriptions.

<a name="user-content-context-and-settings"></a>
<a name="context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|everywhere|
|Tags|(Block description)|
|Recommended|false|
|Settings||
|Options||

<a name="user-content-failing-examples"></a>
<a name="failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**\r
 *\r
 * Desc line one.\r
 * Desc line two.\r
 */\r
function quux () {}
// Message: There should be no extra blank lines in block descriptions not followed by tags.

/**
 *
 * @param {number} x
 */
function functionWithClearName(x) {}
// Message: There should be no blank lines in block descriptions followed by tags.

/**
 *
 *
 */
function functionWithClearName() {}
// Message: There should be no extra blank lines in block descriptions not followed by tags.

/**
 *
 * Some text
 * @param {number} x
 */
function functionWithClearName(x) {}
// Message: There should be no blank lines in block descriptions followed by tags.

/**

 * Some text
 * More text
 * @param {number} x
 */
function functionWithClearName(x) {}
// Message: There should be no blank lines in block descriptions followed by tags.

/**
 *
 * Seniority levels that participate in distribution, in display
 * order. `custom` is never a real distribution key. Every test shown in this
 * modal can recruit each of these levels, so all three are always editable.
 */
const SENIORITY_ORDER = ['senior', 'middle', 'specialist'];
// Message: There should be no extra blank lines in block descriptions not followed by tags.
````



<a name="user-content-passing-examples"></a>
<a name="passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/** @typedef {{
 *   host: string,
 *   port: number
 * }} Config
 */

/** @type {{
 *   host: string,
 *   port: number
 * }} The config */
const config = {};

/** @returns {{
 *   host: string
 * }}
 *
 * @see foo
 */
function quux () {}

/**
 * Non-empty description
 * @param {number} x
 */
function functionWithClearName(x) {}

/**
 * @param {number} x
 */
function functionWithClearName(x) {}

/**
 *
 */
function functionWithClearName() {}

/**
 */
function functionWithClearName() {}

/** */
function functionWithClearName() {}

/** Some desc. */
function functionWithClearName() {}

/** @someTag */
function functionWithClearName() {}

/** Some desc.
 *
 * @param {number} x
 */
function functionWithClearName(x) {}

/** Some desc.
 *
 * More desc.
 */
function functionWithClearName() {}
````

