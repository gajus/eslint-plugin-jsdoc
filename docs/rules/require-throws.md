<a name="user-content-require-throws"></a>
<a name="require-throws"></a>
# <code>require-throws</code>

* [Options](#user-content-require-throws-options)
    * [`checkLocalCalls`](#user-content-require-throws-options-checklocalcalls)
    * [`contexts`](#user-content-require-throws-options-contexts)
    * [`exemptedBy`](#user-content-require-throws-options-exemptedby)
    * [`publicOnly`](#user-content-require-throws-options-publiconly)
* [Context and settings](#user-content-require-throws-context-and-settings)
* [Failing examples](#user-content-require-throws-failing-examples)
* [Passing examples](#user-content-require-throws-passing-examples)


Requires that throw statements are documented.

See
[this discussion](https://stackoverflow.com/questions/50071115/typescript-promise-rejection-type)
on why TypeScript doesn't offer such a feature.

Note that since throw statements within async functions end up as rejected
`Promise`'s, they are not considered as throw statements for the purposes of
this rule. See the `require-rejects` rule for a non-standard way to document
`Promise` rejections.

<a name="user-content-require-throws-options"></a>
<a name="require-throws-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-throws-options-checklocalcalls"></a>
<a name="require-throws-options-checklocalcalls"></a>
### <code>checkLocalCalls</code>

Also report a missing `@throws` when a function directly calls a
function declared in the same file whose JSDoc block has `@throws` (or
`@exception`) with a type other than `never`, unless the call is in a
`try` block having a `catch`. Calls of async, generator, imported and
member functions are not checked. Defaults to `false`.

<a name="user-content-require-throws-options-contexts"></a>
<a name="require-throws-options-contexts"></a>
### <code>contexts</code>

Set this to an array of strings representing the AST context
(or objects with optional `context` and `comment` properties) where you wish
the rule to be applied.

`context` defaults to `any` and `comment` defaults to no specific comment context.

Overrides the default contexts (`ArrowFunctionExpression`, `FunctionDeclaration`,
`FunctionExpression`). Set to `"any"` if you want
the rule to apply to any JSDoc block throughout your files (as is necessary
for finding function blocks not attached to a function declaration or
expression, i.e., `@callback` or `@function` (or its aliases `@func` or
`@method`) (including those associated with an `@interface`).

<a name="user-content-require-throws-options-exemptedby"></a>
<a name="require-throws-options-exemptedby"></a>
### <code>exemptedBy</code>

Array of tags (e.g., `['type']`) whose presence on the
document block avoids the need for a `@throws`. Defaults to an array
with `inheritdoc`. If you set this array, it will overwrite the default,
so be sure to add back `inheritdoc` if you wish its presence to cause
exemption of the rule.

<a name="user-content-require-throws-options-publiconly"></a>
<a name="require-throws-options-publiconly"></a>
### <code>publicOnly</code>

This option will insist that a missing `@throws` is only reported for
functions that are exported from the module (a `@throws` declared as
`never` on a function which does throw is still reported).
May be a boolean or object. If set to `true`, the defaults below will be
used. If unset, reporting will not be limited to exports.

This object supports the following optional boolean keys (`false` unless
otherwise noted):

- `ancestorsOnly` - Optimization to only check node ancestors to check if node is exported
- `esm` - ESM exports are checked (Defaults to `true`)
- `cjs` - CommonJS exports are checked (Defaults to `true`)
- `window` - Window global exports are checked


<a name="user-content-require-throws-context-and-settings"></a>
<a name="require-throws-context-and-settings"></a>
## Context and settings

| | |
| -------- | --- |
| Context  | `ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled |
| Tags     | `throws` |
| Aliases  | `exception` |
|Recommended|false|
| Options  |`checkLocalCalls`, `contexts`, `exemptedBy`, `publicOnly`|
| Settings | `ignoreReplacesDocs`, `overrideReplacesDocs`, `augmentsExtendsReplacesDocs`, `implementsReplacesDocs` |

<a name="user-content-require-throws-failing-examples"></a>
<a name="require-throws-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
export class Foo {
  /**
   *
   */
  accessor handle = () => {
    throw new Error('err')
  }
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @throws declaration.

/**
 * @throws {never}
 */
function quux () {
  throw new Error('err')
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: JSDoc @throws declaration set to "never" but throw value found.

/**
 *
 */
export function quux () {
  throw new Error('err')
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @throws declaration.

export class Foo {
  /**
   *
   */
  handle = () => {
    throw new Error('err')
  }
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @throws declaration.

export default class {
  /**
   *
   */
  handle = function () {
    throw new Error('err')
  }
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux () {
  throw new Error('err')
}
module.exports = quux;
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux () {
  throw new Error('err')
}
export { quux };
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  throw new Error('err')
}
// Message: Missing JSDoc @throws declaration.

class Quux {
  /**
   *
   */
  constructor (foo) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
const quux = function (foo) {
  throw new Error('err')
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
const quux = (foo) => {
  throw new Error('err')
}
// Message: Missing JSDoc @throws declaration.

/**
 * Checks the value.
 */
export function check (key) {
  throw new Error(key);
}

/**
 * Checks the value later.
 */
const checkLater = (key) => {
  throw new Error(key);
};

class Store {
  /**
   * Checks the stored value.
   */
  checkStored (key) {
    throw new Error(key);
  }
}
// "jsdoc/require-throws": ["error"|"warn", {"contexts":["any"]}]
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  while(true) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  do {
    throw new Error('err')
  } while(true)
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  for(var i = 0; i <= 10; i++) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  for(num in [1,2,3]) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  for(const num of [1,2,3]) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  for(const index in [1,2,3]) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  with(foo) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  if (true) {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  if (false) {
    // do nothing
  } else {
    throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  try {
    throw new Error('err')
  } catch(e) {
    throw new Error(e.message)
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  try {
    // do nothing
  } finally {
    throw new Error(e.message)
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  try {
    throw new Error('err')
  } finally {
    cleanup()
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux (foo) {
  const a = 'b'
  switch(a) {
    case 'b':
      throw new Error('err')
  }
}
// Message: Missing JSDoc @throws declaration.

/**
 * @throws
 */
function quux () {

}
// Settings: {"jsdoc":{"tagNamePreference":{"throws":false}}}
// Message: Unexpected tag `@throws`

/**
 *
 */
const directThrowAfterArrow = (b) => {
  const a = () => {};
  if (b) {
    throw new Error('oops')
  }
  return a;
};
// Message: Missing JSDoc @throws declaration.

/**
 * @throws {never}
 */
function quux (foo) {
  throw new Error('err')
}
// Message: JSDoc @throws declaration set to "never" but throw value found.

/**
 *
 */
function quux () {
  (() => {
    throw new Error('err');
  })();
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function quux () {
  (function () {
    throw new Error('err');
  })();
}
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function a () {
  b();
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]
// Message: Missing JSDoc @throws declaration.

/**
 * @exception {Error} Always.
 */
const b = () => {
  throw new Error();
};
/**
 *
 */
function a () {
  return c(b());
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function a () {
  try {
    c();
  } catch {
    b();
  }
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]
// Message: Missing JSDoc @throws declaration.

/**
 *
 */
function a () {
  try {
    b();
  } finally {
    c();
  }
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]
// Message: Missing JSDoc @throws declaration.

/**
 * @throws {Error} Always.
 */
function b (value: string): void;
function b () {}
/**
 *
 */
function a () {
  b();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]
// Message: Missing JSDoc @throws declaration.
````



<a name="user-content-require-throws-passing-examples"></a>
<a name="require-throws-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
export class Foo {
  /**
   *
   */
  #handle = () => {
    throw new Error('err')
  }
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]

/**
 *
 */
function quux () {
  throw new Error('err')
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]

/**
 * @throws {Error} err
 */
export function quux () {
  throw new Error('err')
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":true}]

/**
 *
 */
function quux () {
  throw new Error('err')
}
// "jsdoc/require-throws": ["error"|"warn", {"publicOnly":{"ancestorsOnly":true}}]

/**
 * @throws An error.
 */
function quux () {
  throw new Error('err')
}

/**
 *
 */
function quux (foo) {
  try {
    throw new Error('err')
  } catch(e) {}
}

/**
 *
 */
function quux (foo) {
  try {
    throw new Error('err')
  } catch(e) {
  } finally {
    cleanup()
  }
}

/**
 * @throws {object}
 */
function quux (foo) {
  throw new Error('err')
}

/**
 * @inheritdoc
 */
function quux (foo) {
  throw new Error('err')
}

/**
 * @abstract
 */
function quux (foo) {
  throw new Error('err')
}

/**
 *
 */
function quux (foo) {
}

/**
 * @type {MyCallback}
 */
function quux () {
  throw new Error('err')
}
// "jsdoc/require-throws": ["error"|"warn", {"exemptedBy":["type"]}]

/**
 *
 */
const itself = (n) => n;

/**
 * Not tracking on nested function
 */
const nested = () => () => {throw new Error('oops');};

/**
 */
async function foo() {
  throw Error("bar");
}

/**
 * @throws {never}
 */
function quux (foo) {
}

/**
 *
 */
function quux () {
  (async () => {
    throw new Error('err');
  })();
}

/**
 *
 */
function quux () {
  (function * () {
    throw new Error('err');
  })();
}

/**
 *
 */
function quux () {
  (() => {
    return 1;
  })();
}

/**
 * Fails.
 * @exception {Error} Always.
 */
function fail () {
  throw new Error('no');
}

/**
 *
 */
function a () {
  b();
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}

/**
 *
 */
function a () {
  try {
    b();
  } catch {}
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  b();
}
/**
 * @throws {never}
 */
function b () {
  
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  b();
}
/**
 *
 */
function b () {}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  b();
}
function b () {}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  return () => {
    b();
  };
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  e();
  c.d();
  new b();
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  b();
}
/**
 * @throws {Error} Always.
 */
async function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
async function a () {
  b();
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a (b) {
  b();
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 *
 */
function a () {
  b();
}
/**
 * @throws {Error} Always.
 */
let b = () => {};
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]

/**
 * @throws {Error} When b does.
 */
function a () {
  b();
}
/**
 * @throws {Error} Always.
 */
function b () {
  throw new Error();
}
// "jsdoc/require-throws": ["error"|"warn", {"checkLocalCalls":true}]
````

