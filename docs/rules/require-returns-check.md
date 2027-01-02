<a name="user-content-require-returns-check"></a>
<a name="require-returns-check"></a>
# <code>require-returns-check</code>

* [Options](#user-content-require-returns-check-options)
    * [`exemptAsync`](#user-content-require-returns-check-options-exemptasync)
    * [`exemptGenerators`](#user-content-require-returns-check-options-exemptgenerators)
    * [`noNativeTypes`](#user-content-require-returns-check-options-nonativetypes)
    * [`reportMissingReturnForUndefinedTypes`](#user-content-require-returns-check-options-reportmissingreturnforundefinedtypes)
* [Context and settings](#user-content-require-returns-check-context-and-settings)
* [Failing examples](#user-content-require-returns-check-failing-examples)
* [Passing examples](#user-content-require-returns-check-passing-examples)


Requires a return statement (or non-`undefined` Promise resolve value)
be present in a
function body if a `@returns` tag (without a `void` or `undefined` type)
is specified in the function's JSDoc comment block.

Will also report `@returns {void}` and `@returns {undefined}` if `exemptAsync`
is set to `false` and a non-`undefined` value is returned or a resolved value
is found. Also reports if `@returns {never}` is discovered with a return value.

Will report if native types are specified for `@returns` on an async function.

Will also report if multiple `@returns` tags are present.

If a `@returns` type references a typedef in the same source document and that
typedef may be `void` or `undefined`, the rule treats the return type as
allowing an absent return value unless `reportMissingReturnForUndefinedTypes`
is set to `true`.

<a name="user-content-require-returns-check-options"></a>
<a name="require-returns-check-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-returns-check-options-exemptasync"></a>
<a name="require-returns-check-options-exemptasync"></a>
### <code>exemptAsync</code>

By default, functions which return a `Promise` that are not
detected as resolving with a non-`undefined` value and `async` functions
(even ones that do not explicitly return a value, as these are returning a
`Promise` implicitly) will be exempted from reporting by this rule.
If you wish to insist that only `Promise`'s which resolve to
non-`undefined` values or `async` functions with explicit `return`'s will
be exempted from reporting (i.e., that `async` functions can be reported
if they lack an explicit (non-`undefined`) `return` when a `@returns` is
present), you can set `exemptAsync` to `false` on the options object.

<a name="user-content-require-returns-check-options-exemptgenerators"></a>
<a name="require-returns-check-options-exemptgenerators"></a>
### <code>exemptGenerators</code>

Because a generator might be labeled as having a
`IterableIterator` `@returns` value (along with an iterator type
corresponding to the type of any `yield` statements), projects might wish to
leverage `@returns` in generators even without a `return` statement. This
option is therefore `true` by default in `typescript` mode (in "jsdoc" mode,
one might be more likely to take advantage of `@yields`). Set it to `false`
if you wish for a missing `return` to be flagged regardless.

<a name="user-content-require-returns-check-options-nonativetypes"></a>
<a name="require-returns-check-options-nonativetypes"></a>
### <code>noNativeTypes</code>

Whether to check that async functions do not
indicate they return non-native types. Defaults to `true`.

<a name="user-content-require-returns-check-options-reportmissingreturnforundefinedtypes"></a>
<a name="require-returns-check-options-reportmissingreturnforundefinedtypes"></a>
### <code>reportMissingReturnForUndefinedTypes</code>

If `true` and no return or
resolve value is found, this setting will even insist that reporting occur
with `void` or `undefined` (including as an indicated `Promise` type).
Unlike `require-returns`, with this option in the rule, one can
*discourage* the labeling of `undefined` types. Defaults to `false`.


<a name="user-content-require-returns-check-context-and-settings"></a>
<a name="require-returns-check-context-and-settings"></a>
## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`|
|Tags|`returns`|
|Aliases|`return`|
|Options|`exemptAsync`, `exemptGenerators`, `noNativeTypes`, `reportMissingReturnForUndefinedTypes`|
|Recommended|true|

<a name="user-content-require-returns-check-failing-examples"></a>
<a name="require-returns-check-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 * @returns {Array<string | (number | undefined)>} The matching values.
 */
function lookup(found) {
  if (found) {
    return ['found'];
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns
 */
function quux (foo) {

}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @return
 */
function quux (foo) {

}
// Settings: {"jsdoc":{"tagNamePreference":{"returns":"return"}}}
// Message: JSDoc @return declaration present but return expression not available in function.

/**
 * @returns
 */
const quux = () => {}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {undefined} Foo.
 * @returns {String} Foo.
 */
function quux () {

  return foo;
}
// Message: Found more than one @returns declaration.

const language = {
  /**
   * @param {string} name
   * @returns {string}
   */
  get name() {
    this._name = name;
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

class Foo {
  /**
   * @returns {string}
   */
  bar () {
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"returns":false}}}
// Message: Unexpected tag `@returns`

/**
 * @returns {string}
 */
function f () {
  function g() {
    return 'foo'
  }

  () => {
    return 5
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {Promise<void>}
 */
async function quux() {}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {IterableIterator<any>}
 */
function * quux() {}
// Settings: {"jsdoc":{"mode":"jsdoc"}}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {IterableIterator<any>}
 */
function * quux() {}
// Settings: {"jsdoc":{"mode":"typescript"}}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptGenerators":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {Promise<void>}
 */
function quux() {
  return new Promise((resolve, reject) => {})
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {Promise<void>}
 */
function quux() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    });
  })
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {Promise<void>}
 */
const quux = () => new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve();
  });
});
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * Description.
 * @returns {SomeType}
 */
async function foo() {
  return new Promise(resolve => resolve());
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * Description.
 * @returns {void}
 */
async function foo() {
  return new Promise(resolve => resolve());
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false,"reportMissingReturnForUndefinedTypes":true}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns { void } Foo.
 */
function quux () {}
// "jsdoc/require-returns-check": ["error"|"warn", {"reportMissingReturnForUndefinedTypes":true}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {never} Foo.
 */
function quux () {
  return undefined;
}
// Message: JSDoc @returns declaration set with "never" but return expression is present in function.

/**
 * @returns {never}
 */
function quux (foo) {
  return foo;
}
// Message: JSDoc @returns declaration set with "never" but return expression is present in function.

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns The file contents as buffer.
 */
export function readFixture(path: string): void;
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns The file contents as buffer.
 */
export function readFixture(path: string);
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {SomeType}
 */
function quux (path) {
  if (true) {
    return;
  }
  return 15;
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns The file contents as buffer.
 */
export function readFixture(path: string): void {
  return;
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {true}
 */
function quux () {
  if (true) {
    return true;
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {true}
 */
function quux () {
  if (true) {
  } else {
    return;
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {true}
 */
function quux (someVar) {
  switch (someVar) {
  case 1:
    return true;
  case 2:
    return;
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {boolean}
 */
const quux = (someVar) => {
  if (someVar) {
    return true;
  }
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {true}
 */
function quux () {
  try {
    return true;
  } catch (error) {
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {true}
 */
function quux () {
  try {
    return true;
  } catch (error) {
    return true;
  } finally {
    return;
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {true}
 */
function quux () {
  if (true) {
    throw new Error('abc');
  }

  throw new Error('def');
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {SomeType} Baz.
 */
function foo() {
    switch (true) {
        default:
            switch (false) {
                default: return;
            }
            return "baz";
    }
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {number}
 */
function foo() {
  let n = 1;
  while (n > 0.5) {
    n = Math.random();
    if (n < 0.2) {
      return n;
    }
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {number}
 */
async function quux (foo) {

}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: Function is async or otherwise returns a Promise but the return type is a native type.

/**
 * @typedef {{ ok: boolean }} MaybeResult
 */

/**
 * @returns {MaybeResult} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return;
  }
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @typedef {{ ok: boolean }} MaybeResult
 */

/**
 * @returns {MaybeResult|string} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return;
  }
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @typedef {{ ok: boolean }} MaybeResult
 */

/**
 * @returns {Array<MaybeResult|void>} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return;
  }
};
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a': {
    log(kind);
    break;
  }
  default:
    return 'other';
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    if (log(kind)) {
      break;
    }

    return 'a';
  default:
    return 'other';
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    if (log(kind)) {
      return 'a';
    } else {
      break;
    }

  default:
    return 'other';
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    try {
      break;
    } catch {
      log(kind);
    }

  default:
    return 'other';
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    try {
      log(kind);
    } catch {
      break;
    }

  default:
    return 'other';
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    return 'a';
  default:
    log(kind);
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * Logs.
 * @return {number} One.
 */
function log () {
  console.log(1);
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * The callback has a `resolve` of its own.
 * @returns {Promise<number>}
 */
function quux () {
  return new Promise((resolve) => {
    ask(function (this: Foo, resolve) {
      resolve(5);
    });
  });
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string} The version.
 */
function quux () {
  try {
    return readVersion();
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @returns {string} The version.
 */
function quux () {
  if (version) {
    return version;
  }

  process.emitWarning('No version');
}
// Message: JSDoc @returns declaration present but return expression not available in function.

/**
 * @overload
 * @param {string} foo
 * @returns {string}
 *
 * @param {string} foo
 * @returns {string}
 * @returns {number}
 */
function quux (foo) {
  return foo;
}
// Settings: {"jsdoc":{"mode":"typescript"}}
// Message: Found more than one @returns declaration.

/**
 * @overload
 * @param {string} foo
 * @returns {string}
 *
 * @param {string} foo
 * @returns {string}
 */
function quux (foo) {}
// Settings: {"jsdoc":{"mode":"typescript"}}
// Message: JSDoc @returns declaration present but return expression not available in function.
````



<a name="user-content-require-returns-check-passing-examples"></a>
<a name="require-returns-check-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * @returns Foo.
 */
function quux () {

  return foo;
}

/**
 * @returns {string} Foo.
 */
function quux () {

  return foo;
}

/**
 *
 */
function quux () {
}

/**
 * @returns {SomeType} Foo.
 */
const quux = () => foo;

/**
 * @returns {undefined} Foo.
 */
function quux () {}

/**
 * @returns { void } Foo.
 */
function quux () {}

/**
 * @returns {Promise<void>}
 */
async function quux() {}

/**
 * @returns {Promise<void>}
 */
const quux = async function () {}

/**
 * @returns {Promise<void>}
 */
const quux = async () => {}

/**
 * @param ms time in millis
 * @returns {Promise<void>}
 */
export const sleep = (ms: number) =>
  new Promise<void>((res) => setTimeout(res, ms));

/**
 * @returns Foo.
 * @abstract
 */
function quux () {
  throw new Error('must be implemented by subclass!');
}

/**
 * @returns Foo.
 * @virtual
 */
function quux () {
  throw new Error('must be implemented by subclass!');
}

/**
 * @returns Foo.
 * @constructor
 */
function quux () {
}

/**
 * @interface
 */
class Foo {
  /**
   * @returns {string}
   */
  bar () {
  }
}

/**
 * @record
 */
class Foo {
  /**
   * @returns {string}
   */
  bar () {
  }
}
// Settings: {"jsdoc":{"mode":"closure"}}

/**
 * @returns {undefined} Foo.
 */
function quux () {
}

/**
 * @returns {void} Foo.
 */
function quux () {
}

/**
 * @returns {void} Foo.
 */
function quux () {
  return undefined;
}

/**
 * @returns {never} Foo.
 */
function quux () {
}

/**
 * @returns {void} Foo.
 */
function quux () {
  return;
}

/**
 *
 */
function quux () {
  return undefined;
}

/**
 *
 */
function quux () {
  return;
}

/**
 * @returns {true}
 */
function quux () {
  try {
    return true;
  } catch (err) {
  }
  return true;
}

/**
 * @returns {true}
 */
function quux () {
  try {
  } finally {
    return true;
  }
  return true;
}

/**
 * @returns {true}
 */
function quux () {
  try {
    something();
  } catch (err) {
    return true;
  }
  return true;
}

/**
 * @returns {true}
 */
function quux () {
  switch (true) {
  case 'abc':
    return true;
  }
  return true;
}

/**
 * @returns {true}
 */
function quux () {
  for (const i of abc) {
    return true;
  }
  return true;
}

/**
 * @returns {true}
 */
function quux () {
  for (const a in b) {
    return true;
  }
}

/**
 * @returns {true}
 */
function quux () {
  for (const a of b) {
    return true;
  }
}

/**
 * @returns {true}
 */
function quux () {
  loop: for (const a of b) {
    return true;
  }
}

/**
 * @returns {true}
 */
function quux () {
  for (let i=0; i<n; i+=1) {
    return true;
  }
}

/**
 * @returns {true}
 */
function quux () {
  while(true) {
    return true
  }
}

/**
 * @returns {true}
 */
function quux () {
  do {
    return true
  }
  while(true)
}

/**
 * @returns {true}
 */
function quux () {
  if (true) {
    return true;
  }
  return true;
}

/**
 * @returns {true}
 */
function quux () {
  var a = {};
  with (a) {
    return true;
  }
}

/**
 * @returns {true}
 */
function quux () {
  if (true) {
    return true;
  } else {
    return true;
  }
  return true;
}

/**
 * @returns {Promise<number>}
 */
async function quux() {
  return 5;
}

/**
 * @returns {Promise<number>}
 */
async function quux() {
  return 5;
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]

/**
 * @returns {Promise<void>}
 */
function quux() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(true);
    });
  })
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]

/**
 * Description.
 * @returns {void}
 */
async function foo() {
  return new Promise(resolve => resolve());
}
// "jsdoc/require-returns-check": ["error"|"warn", {"reportMissingReturnForUndefinedTypes":true}]

/**
 * @returns { void } Foo.
 */
function quux () {
  return undefined;
}
// "jsdoc/require-returns-check": ["error"|"warn", {"reportMissingReturnForUndefinedTypes":true}]

/**
 * @returns { string } Foo.
 */
function quux () {
  return 'abc';
}
// "jsdoc/require-returns-check": ["error"|"warn", {"reportMissingReturnForUndefinedTypes":true}]

/**
 * @returns {IterableIterator<any>}
 */
function * quux() {}
// Settings: {"jsdoc":{"mode":"typescript"}}

/**
 * @returns {IterableIterator<any>}
 */
function * quux() {}
// Settings: {"jsdoc":{"mode":"jsdoc"}}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptGenerators":true}]

/**
 * @param {unknown} val
 * @returns { asserts val is number }
 */
function assertNumber(val) {
  assert(typeof val === 'number');
}

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns The file contents as buffer.
 */
export function readFixture(path: string): Promise<Buffer>;

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns {SomeType} The file contents as buffer.
 */
export function readFixture(path: string): Promise<Buffer>;

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns The file contents as buffer.
 */
export function readFixture(path: string): Promise<Buffer> {
  return new Promise(() => {});
}

/**
 * Reads a test fixture.
 *
 * @param path The path to resolve relative to the fixture base. It will be normalized for the
 * operating system.
 *
 * @returns {void} The file contents as buffer.
 */
export function readFixture(path: string);

/**
 * @returns {SomeType}
 */
function quux (path) {
  if (true) {
    return 5;
  }
  return 15;
};

/**
 * @returns {SomeType} Foo.
 */
const quux = () => new Promise((resolve) => {
  resolve(3);
});

/**
 * @returns {SomeType} Foo.
 */
const quux = function () {
  return new Promise((resolve) => {
    resolve(3);
  });
};

/**
 * @returns {true}
 */
function quux () {
  if (true) {
    return true;
  }

  throw new Error('Fail');
}

/**
 * @returns Baz.
 */
function foo() {
    switch (true) {
        default:
            switch (false) {
                default: break;
            }
            return "baz";
    }
};

/**
 * Return a V1 style query identifier.
 *
 * @param {string} id - The query identifier.
 * @returns {string} V1 style query identifier.
 */
function v1QueryId(id) {
    switch (id) {
        case 'addq':
        case 'aliq':
        case 'locq':
            return id.substring(3);
        case 'lost':
            return id.substring(4);
        default:
            return id;
    }
}

/**
 * Parses the required header fields for the given SIP message.
 *
 * @param {string} logPrefix - The log prefix.
 * @param {string} sipMessage - The SIP message.
 * @param {string[]} headers - The header fields to be parsed.
 * @returns {object} Object with parsed header fields.
 */
function parseSipHeaders(logPrefix, sipMessage, headers) {
    try {
        return esappSip.parseHeaders(sipMessage, headers);
    } catch (err) {
        logger.error(logPrefix, 'Failed to parse');
        return {};
    }
}

/**
 * @returns {true}
 */
function quux () {
  try {
  } catch (error) {
  } finally {
    return true;
  }
}

/** Returns true.
 *
 * @returns {boolean} true
 */
function getTrue() {
  try {
    return true;
  } finally {
    console.log('returning...');
  }
}

/**
 * Maybe return a boolean.
 * @returns {boolean|void} true, or undefined.
 */
function maybeTrue() {
  if (Math.random() > 0.5) {
    return true;
  }
}

/**
 * @returns {string | (number | undefined)} The matching value, if found.
 */
function lookup(found) {
  if (found) {
    return 'found';
  }
}

/**
 * @typedef {string | (number | undefined)} T
 */

/**
 * @returns {T}
 */
function lookup(found) {
  if (found) {
    return 'found';
  }
}

/**
 * @param {string} name
 *
 * @typedef {void | { loadTime: number; runTime: number; totalTime: number }} PerfResult
 * @returns {PerfResult} Perf result
 */
const perfCase = name => {
  const loadStartTime = performance.now();

  let syncFn;

  try {
    syncFn = require(`./${name}.cjs`);
  } catch {
    return;
  }

  const loadTime = performance.now() - loadStartTime;

  let i = RUN_TIMES;

  const runStartTime = performance.now();

  while (i-- > 0) {
    syncFn(__filename);
  }

  const runTime = performance.now() - runStartTime;

  return {
    loadTime,
    runTime,
    totalTime: runTime + loadTime,
  };
};

/**
 * @typedef {void | { ok: boolean }} MaybeResult
 */

/**
 * @returns {MaybeResult} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};

/**
 * @typedef {void | { ok: boolean }} MaybeResult
 */

/**
 * @returns {MaybeResult} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};
// Settings: {"jsdoc":{"mode":"permissive"}}

/**
 * @returns {MaybeResult} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};

/**
 * @typedef {void | { ok: boolean }} MaybeResult
 */

/**
 * @typedef {undefined | { ok: boolean }} MaybeResult
 */

/**
 * @returns {MaybeResult|string} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};

/**
 * @typedef {{ ok: boolean }} MaybeResult
 */

/**
 * @returns {MaybeResult|void} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};

/**
 * @typedef {{ ok: boolean }} MaybeResult
 */

/**
 * @returns {(MaybeResult|void)} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};

/**
 * @typedef {{ ok: boolean }} MaybeResult
 */

/**
 * @returns {(MaybeResult|undefined)} Result.
 */
const maybeResult = () => {
  if (Math.random() > 0.5) {
    return { ok: true };
  }
};

/**
 * @param {AST} astNode
 * @returns {AST}
 */
const getTSFunctionComment = function (astNode) {
  switch (greatGrandparent.type) {
  case 'VariableDeclarator':
    if (greatGreatGrandparent.type === 'VariableDeclaration') {
      return greatGreatGrandparent;
    }

  default:
    return astNode;
  }
};

const f =
  /**
   * Description.
   *
   * @returns Result.
   */
  () => {
    return function () {};
  };

/**
 * Description.
 *
 * @returns Result.
 */
export function f(): string {
  return "";

  interface I {}
}

/**
 * @param {boolean} bar A fun variable.
 * @returns {*} Anything at all!
 */
function foo( bar ) {
  if ( bar ) {
    return functionWithUnknownReturnType();
  }
}

/**
 * @returns Baz.
 */
function foo() {
    switch (true) {
        default:
            switch (false) {
                default: return;
            }
            return "baz";
    }
};

/**
 * @returns
 */
const quux = (someVar) => {
  if (someVar) {
    return true;
  }
};

/**
 * @returns {number}
 */
function foo() {
  while (true) {
    const n = Math.random();
    if (n < 0.5) {
      return n;
    }
  }
}

/**
 * @returns {number}
 */
function foo() {
  while (1) {
    const n = Math.random();
    if (n < 0.5) {
      return n;
    }
  }
}

/**
 * @returns {number}
 */
function foo() {
  do {
    const n = Math.random();
    if (n < 0.5) {
      return n;
    }
  } while (1);
}

/**
 * @returns {number}
 */
function foo() {
  for (;;) {
    const n = Math.random();
    if (n < 0.5) {
      return n;
    }
  }
}

/**
 * @returns {number}
 */
function foo() {
  for (let i = 1; true; i++) {
    const n = Math.random() * i;
    if (n > 5) {
      return n;
    }
  }
}

/**
 * Maybe return undefined.
 * @returns {{bar: string, [Symbol.dispose](): void}|void} true, or undefined.
 */
function maybeTrue() {
  if (Math.random() > 0.5) {
    return true;
  }
}

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a': {
    return 'a';
  }
  default: {
    return 'other';
  }
  }
}

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    for (const item of kind) {
      break;
    }

    return 'a';
  default:
    return 'other';
  }
}

/**
 * @returns {string}
 */
function quux (kind) {
  switch (kind) {
  case 'a':
    try {
      log(kind);
    } finally {
      log(kind);
    }

  default:
    return 'other';
  }
}

/**
 * @returns {Promise<number>}
 */
function quux () {
  return new Promise(function (this: void, resolve) {
    resolve(5);
  });
}
// "jsdoc/require-returns-check": ["error"|"warn", {"exemptAsync":false}]

/**
 * @returns {string} The version.
 */
function quux () {
  try {
    return readVersion();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

/**
 * @returns {string} The version.
 */
function quux () {
  if (version) {
    return version;
  }

  console.error('No version');
  process.exit(1);
}

/**
 * @overload
 * @param {string} foo
 * @returns {string}
 *
 * @overload
 * @param {number} foo
 * @returns {number}
 *
 * @param {string | number} foo
 * @returns {string | number}
 */
function quux (foo) {
  return foo;
}
// Settings: {"jsdoc":{"mode":"typescript"}}

/**
 * @overload
 * @param {string} foo
 * @returns {string}
 *
 * @overload
 * @param {number} foo
 * @returns {number}
 */
function quux (foo) {
  return foo;
}
// Settings: {"jsdoc":{"mode":"typescript"}}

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

