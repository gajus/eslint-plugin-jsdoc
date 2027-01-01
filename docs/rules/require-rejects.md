<a name="user-content-require-rejects"></a>
<a name="require-rejects"></a>
# <code>require-rejects</code>

Requires a (non-standard) `@rejects` tag be added for detectable `Promise`
rejections.

<a name="user-content-require-rejects-options"></a>
<a name="require-rejects-options"></a>
## Options

A single options object has the following properties.

<a name="user-content-require-rejects-options-contexts"></a>
<a name="require-rejects-options-contexts"></a>
### <code>contexts</code>

Set this to an array of strings representing the AST context
(or objects with optional `context` and `comment` properties) where you wish
the rule to be applied.

`context` defaults to `any` and `comment` defaults to no specific comment context.

Overrides the default contexts (`ArrowFunctionExpression`, `FunctionDeclaration`,
`FunctionExpression`).

<a name="user-content-require-rejects-options-exemptedby"></a>
<a name="require-rejects-options-exemptedby"></a>
### <code>exemptedBy</code>

Array of tags (e.g., `['type']`) whose presence on the
document block avoids the need for a `@rejects`. Defaults to an array
with `inheritdoc`. If you set this array, it will overwrite the default,
so be sure to add back `inheritdoc` if you wish its presence to cause
exemption of the rule.

A block with `@abstract`, `@virtual` or `@type` is always exempt,
whatever this option holds. Getters and setters are not checked.


|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`rejects`|
|Recommended|false|
|Settings||
|Options|`contexts`, `exemptedBy`|

<a name="user-content-require-rejects-failing-examples"></a>
<a name="require-rejects-failing-examples"></a>
## Failing examples

The following patterns are considered problems:

````ts
/**
 *
 */
async function quux () {
  function make () {
    function run () {
      throw new Error('abc');
    }
    return run;
  }
  return make;
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  throw new Error('abc');
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
const quux = async () => {
  throw new Error('abc');
};
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
const quux = async function () {
  throw new Error('abc');
};
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Loads the value.
 */
export async function load (key) {
  throw new Error(key);
}

/**
 * Loads the value later.
 */
const loadLater = async (key) => {
  throw new Error(key);
};
// "jsdoc/require-rejects": ["error"|"warn", {"contexts":["any"]}]
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  try {
    await sthAsync();
  } catch (err) {
    if (cond) {
      throw err;
    }
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
function quux () {
  return new Promise((resolve, reject) => {
    reject(new Error('abc'));
  });
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  if (cond) {
    throw new Error('abc');
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  function inner () {
    if (cond) {
      throw new Error('abc');
    }
  }
  inner();
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  return Promise.reject(new Error('abc'));
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
function quux () {
  if (cond) {
    return Promise.reject(new Error('abc'));
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  for (let i = 0; i < 10; i++) {
    if (i > 5) {
      throw new Error('abc');
    }
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  while (cond) {
    throw new Error('abc');
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  switch (val) {
    case 1:
      throw new Error('abc');
    case 2:
      break;
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  const arr = [1, 2, 3];
  for (const item of arr) {
    if (item > 2) {
      throw new Error('abc');
    }
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  const obj = {a: 1, b: 2};
  for (const key in obj) {
    if (key === 'a') {
      throw new Error('abc');
    }
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  do {
    throw new Error('abc');
  } while (cond);
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  label: {
    throw new Error('abc');
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux () {
  try {
    doSomething();
  } finally {
    throw new Error('cleanup failed');
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Loads it.
 */
async function quux (conn) {
  try {
    throw new Error('not ready');
  } finally {
    conn.release();
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Loads it.
 */
function quux (conn) {
  try {
    return Promise.reject(new Error('x'));
  } finally {
    conn.release();
  }
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Reads a file.
 */
function quux (path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, (err, text) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(text);
    });
  });
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Waits for the event, but not forever.
 */
const quux = (emitter) => new Promise((res, rej) => {
  const timer = setTimeout(() => rej(new Error('timeout')), 1000);
  emitter.once('done', () => {
    clearTimeout(timer);
    res();
  });
});
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Waits, and then fails.
 */
function quux () {
  return new Promise(function (this: void, resolve, reject) {
    setTimeout(() => reject(new Error('abc')), 1000);
  });
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Waits until the socket is open.
 */
async function quux (socket) {
  await new Promise((resolve, reject) => {
    socket.once('open', resolve);
    socket.once('error', (err) => {
      reject(err);
    });
  });
  socket.ping();
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 * Reads a file.
 */
async function quux (path) {
  const text = await new Promise((resolve, reject) => {
    fs.readFile(path, (err, data) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(data);
    });
  });
  return JSON.parse(text);
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
const quux = async () => await Promise.reject(new Error('abc'));
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
const quux = (response) => {
  return response.ok ? response : Promise.reject(response);
};
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
const quux = (response) => response.status >= 400 ?
  Promise.reject(response) :
  response;
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
function quux (cached) {
  return cached || Promise.reject(new Error('abc'));
}
// Message: Promise-rejecting function requires `@rejects` tag

/**
 *
 */
async function quux (err) {
  await (err ? Promise.reject(err) : save());
}
// Message: Promise-rejecting function requires `@rejects` tag
````



<a name="user-content-require-rejects-passing-examples"></a>
<a name="require-rejects-passing-examples"></a>
## Passing examples

The following patterns are not considered problems:

````ts
/**
 * Makes a function which makes a function which rejects.
 */
function quux () {
  function make () {
    async function run () {
      throw new Error('abc');
    }
    return run;
  }
  return make;
}

/**
 * @rejects {Error}
 */
async function quux () {
  throw new Error('abc');
}

/**
 * @abstract
 */
async function quux () {
  throw new Error('abc');
}

/**
 *
 */
function quux () {
  return 42;
}

/**
 *
 */
async function quux () {
  return await sthAsync();
}

/**
 *
 */
async function quux () {
  if (cond) {
    return;
  }
}

/**
 *
 */
async function quux () {
  const obj = new SomeClass();
}

/**
 *
 */
function quux () {
  const p = new Promise(someVariable);
}

/**
 *
 */
function quux () {
  return new Promise(someVariable);
}

/**
 *
 */
async function quux () {
  someFunction();
}

/**
 *
 */
async function quux () {
  try {
    doSomething();
  } catch (err) {
    console.error(err);
  }
}

/**
 *
 */
async function quux () {
  try {
    throw new Error('wholly caught');
  } catch (err) {
    console.error(err);
  }
}

/**
 *
 */
async function quux () {
  if (cond) {
    doSomething();
  } else {
    doOtherThing();
  }
}

/**
 * @callback MyCallback
 */
// "jsdoc/require-rejects": ["error"|"warn", {"contexts":["any"]}]

/**
 *
 */
async function quux () {
  throw new Error('abc');
}
// Settings: {"jsdoc":{"tagNamePreference":{"rejects":false}}}

/** @param bar Something. */
export function foo(bar: string): void {
  throw new Error(`some error: ${bar}`);
}

/**
 * Returns a function that saves data.
 * @returns {() => Promise<void>} The save function.
 */
export function createSaver() {
  /**
   * Saves data.
   * @rejects {Error} When saving fails.
   */
  async function save() {
    await Promise.resolve();
    throw new Error('failed');
  }

  return save;
}

/**
 * Returns a function that saves data.
 * @returns {() => Promise<void>} The save function.
 */
export function createSaver() {
  /**
   * Saves data.
   * @rejects {Error} When saving fails.
   */
  async function save() {
    try {
      await Promise.resolve();
      throw new Error('failed');
    } finally {
      console.log('done');
    }
  }

  return save;
}

/**
 * @rejects {Error}
 */
function quux () {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error('abc')), 1000);
  });
}

/**
 * The rejection is not the one of the returned promise.
 */
function quux () {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
      return Promise.reject(new Error('abc'));
    }, 1000);
  });
}

/**
 * The callback has a `reject` of its own.
 */
function quux () {
  return new Promise((resolve, reject) => {
    ask((accept, reject) => {
      reject('no');
      resolve();
    });
  });
}

/**
 * The inner promise has a `reject` of its own.
 */
function quux () {
  return new Promise((resolve, reject) => {
    retry(() => {
      return new Promise((resolve, reject) => {
        reject(new Error('abc'));
      });
    }, resolve);
  });
}

/**
 * The `this` parameter is not an argument, so `resolve` is still the first.
 */
function quux () {
  return new Promise(function (this: void, resolve, reject) {
    setTimeout(() => resolve(), 1000);
  });
}

/**
 * The awaited rejection is caught.
 */
async function quux () {
  try {
    await Promise.reject(new Error('abc'));
  } catch (err) {
    console.error(err);
  }
}

/**
 * Only the function it returns rejects.
 */
function quux () {
  async function run () {
    await Promise.reject(new Error('abc'));
  }
  return run;
}

/**
 * The promise is stored, and its rejection is handled later.
 */
async function quux () {
  const promise = new Promise((resolve, reject) => {
    reject(new Error('abc'));
  });
  let result;
  try {
    result = await promise;
  } catch (err) {
    result = null;
  }
  return result;
}

/**
 * @rejects {Response}
 */
const quux = (response) => {
  return response.ok ? response : Promise.reject(response);
};

/**
 * Nothing here rejects.
 */
async function quux (id) {
  return id ? await load(id) : cached || Promise.resolve();
}

/** @satisfies {MyCallback} */
export const quux = async () => {
  throw new Error('err');
};
````

