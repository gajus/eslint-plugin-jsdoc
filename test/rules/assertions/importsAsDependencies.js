export default /** @type {import('../index.js').TestCases} */ ({
  invalid: [
    {
      code: `
        /**
         * @type {null|import('babel-plugin-add-module-exports').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @import {SomeApi} from 'sth'
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @import * as pkg from '@sth/pkg'
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('sth').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('sth').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
        /**
         * @type {null|import('missingpackage/subpackage').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('missingpackage\\..\\..\\..\\subpackage').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('@sth/pkg').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('sinon').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|{bar: string, [Symbol.dispose](): import('sth').SomeApi}}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('eslint').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
      options: [
        {
          devDependencies: false,
        },
      ],
    },
    {
      code: `
        /**
         * @type {null|import('@es-joy/jsdoccomment').SomeApi}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'import points to package which is not found in dependencies',
        },
      ],
      options: [
        {
          dependencies: false,
        },
      ],
    },
  ],
  valid: [
    {
      code: `
        /**
         * @type {import('eslint/../../
         *   /..').ESLint}
         */
        let linter;
      `,
    },
    {
      code: `
        /**
         * @type {import('/abs/path/to/module.js').Thing}
         */
        let thing;
      `,
    },
    {
      code: `
        /**
         * @import {Config} from '#lib/config.js'
         */

        /**
         * @type {import('#lib/config.js').Config}
         */
        let config;
      `,
    },
    {
      code: `
        /**
         * @type {typeof import('globals').browser}
         */
      `,
    },
    {
      code: `
        /**
         * @import {ESLint} from 'eslint'
         */
      `,
    },
    {
      code: `
        /**
         * @type {typeof import('are-docs-informative').areDocsInformative}
         */
      `,
    },
    {
      code: `
        /**
         * @import {Options} from './options.js'
         */
      `,
    },
    {
      code: `
        /**
         * @import './setup.js'
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('eslint').ESLint}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('eslint/use-at-your-own-risk').ESLint}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('eslint\\use-at-your-own-risk').ESLint}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('@es-joy/jsdoccomment').InlineTag}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import(}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('esquery').ESQueryOptions}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('@es-joy/jsdoccomment').InlineTag|
         *   import('@es-joy/jsdoccomment').JsdocBlock}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('typescript').Program}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('./relativePath.js').Program}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('fs').PathLike}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('fs/promises').FileHandle}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('node:fs').PathLike}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('playwright').SomeApi}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('ts-api-utils').SomeApi}
         */
      `,
    },
    {
      code: `
        /**
         * @type {null|import('eslint').SomeApi}
         */
      `,
      options: [
        {
          devDependencies: false,
          peerDependencies: true,
        },
      ],
    },
  ],
});
