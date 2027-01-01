import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          throw new Error('abc');
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        const quux = async () => {
          throw new Error('abc');
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        const quux = async function () {
          throw new Error('abc');
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
        {
          line: 9,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function quux () {
          return new Promise((resolve, reject) => {
            reject(new Error('abc'));
          });
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          if (cond) {
            throw new Error('abc');
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          return Promise.reject(new Error('abc'));
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function quux () {
          if (cond) {
            return Promise.reject(new Error('abc'));
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          while (cond) {
            throw new Error('abc');
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          do {
            throw new Error('abc');
          } while (cond);
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          label: {
            throw new Error('abc');
          }
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         * Waits, and then fails.
         */
        function quux () {
          return new Promise(function (this: void, resolve, reject) {
            setTimeout(() => reject(new Error('abc')), 1000);
          });
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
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
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        const quux = async () => await Promise.reject(new Error('abc'));
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        const quux = (response) => {
          return response.ok ? response : Promise.reject(response);
        };
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        const quux = (response) => response.status >= 400 ?
          Promise.reject(response) :
          response;
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        function quux (cached) {
          return cached || Promise.reject(new Error('abc'));
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux (err) {
          await (err ? Promise.reject(err) : save());
        }
      `,
      errors: [
        {
          line: 2,
          message: 'Promise-rejecting function requires `@rejects` tag',
        },
      ],
    },
  ],
  valid: [
    {
      code: `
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
      `,
    },
    {
      code: `
        /**
         * @rejects {Error}
         */
        async function quux () {
          throw new Error('abc');
        }
      `,
    },
    {
      code: `
        /**
         * @abstract
         */
        async function quux () {
          throw new Error('abc');
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        function quux () {
          return 42;
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          return await sthAsync();
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          if (cond) {
            return;
          }
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          const obj = new SomeClass();
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        function quux () {
          const p = new Promise(someVariable);
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        function quux () {
          return new Promise(someVariable);
        }
      `,
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          someFunction();
        }
      `,
    },
    {
      code: `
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
      `,
    },
    {
      code: `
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
      `,
    },
    {
      code: `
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
      `,
    },
    {
      code: `
        /**
         * @callback MyCallback
         */
      `,
      options: [
        {
          contexts: [
            'any',
          ],
        },
      ],
    },
    {
      code: `
        /**
         *
         */
        async function quux () {
          throw new Error('abc');
        }
      `,
      settings: {
        jsdoc: {
          tagNamePreference: {
            rejects: false,
          },
        },
      },
    },
    {
      code: `
        /** @param bar Something. */
        export function foo(bar: string): void {
          throw new Error(\`some error: \${bar}\`);
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
        sourceType: 'module',
      },
    },
    {
      code: `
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
      `,
    },
    {
      code: `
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
      `,
    },
    {
      code: `
        /**
         * @rejects {Error}
         */
        function quux () {
          return new Promise((resolve, reject) => {
            setTimeout(() => reject(new Error('abc')), 1000);
          });
        }
      `,
    },
    {
      code: `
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
      `,
    },
    {
      code: `
        /**
         * The callback has a \`reject\` of its own.
         */
        function quux () {
          return new Promise((resolve, reject) => {
            ask((accept, reject) => {
              reject('no');
              resolve();
            });
          });
        }
      `,
    },
    {
      code: `
        /**
         * The inner promise has a \`reject\` of its own.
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
      `,
    },
    {
      code: `
        /**
         * The \`this\` parameter is not an argument, so \`resolve\` is still the first.
         */
        function quux () {
          return new Promise(function (this: void, resolve, reject) {
            setTimeout(() => resolve(), 1000);
          });
        }
      `,
      languageOptions: {
        parser: typescriptEslintParser,
      },
    },
    {
      code: `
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
      `,
    },
    {
      code: `
        /**
         * Only the function it returns rejects.
         */
        function quux () {
          async function run () {
            await Promise.reject(new Error('abc'));
          }
          return run;
        }
      `,
    },
    {
      code: `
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
      `,
    },
    {
      code: `
        /**
         * @rejects {Response}
         */
        const quux = (response) => {
          return response.ok ? response : Promise.reject(response);
        };
      `,
    },
    {
      code: `
        /**
         * Nothing here rejects.
         */
        async function quux (id) {
          return id ? await load(id) : cached || Promise.resolve();
        }
      `,
    },
    {
      code: `
        /** @satisfies {MyCallback} */
        export const quux = async () => {
          throw new Error('err');
        };
      `,
      languageOptions: {
        sourceType: 'module',
      },
    },
  ],
});
