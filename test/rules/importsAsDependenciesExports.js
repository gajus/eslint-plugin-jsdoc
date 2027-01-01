import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import {
  tmpdir,
} from 'node:os';
import {
  join,
} from 'node:path';

// The rule reads `package.json` files below `process.cwd()`, and none of
//   our dependencies has only subpath `exports`, so use a project of its own.
//   The rule keeps the first `package.json` it reads and each import path it
//   checked, so the package is one of our own dependencies, and the paths
//   are checked nowhere else.
describe('`imports-as-dependencies` in another project', () => {
  const cwd = process.cwd();
  /** @type {string} */
  let dir;

  before(() => {
    dir = mkdtempSync(join(tmpdir(), 'imports-as-dependencies-'));
    writeFileSync(join(dir, 'package.json'), JSON.stringify({
      dependencies: {
        '@es-joy/jsdoccomment': '*',
        'comment-parser': '*',
      },
    }));
    const pkgDir = join(dir, 'node_modules', '@es-joy', 'jsdoccomment');
    mkdirSync(pkgDir, {
      recursive: true,
    });
    writeFileSync(join(pkgDir, 'package.json'), JSON.stringify({
      exports: {
        './core': {
          import: './dist/core.js',
          types: './dist/core.d.ts',
        },
        './untyped': './dist/untyped.js',
      },
      name: '@es-joy/jsdoccomment',
    }));
    process.chdir(dir);
  });

  after(() => {
    process.chdir(cwd);
    rmSync(dir, {
      force: true,
      recursive: true,
    });
  });

  /**
   * @param {string} code
   * @returns {string[]}
   */
  const lint = (code) => {
    return new Linter().verify(code, {
      plugins: {
        jsdoc: index,
      },
      rules: {
        'jsdoc/imports-as-dependencies': 'error',
      },
    }).map(({
      message,
    }) => {
      return message;
    });
  };

  it('looks up the types of the imported subpath, without throwing', () => {
    // `./untyped` has no types, so `@types/es-joy__jsdoccomment` is needed
    expect(lint(`
/**
 * @import {Core} from '@es-joy/jsdoccomment/core'
 * @type {null|import('@es-joy/jsdoccomment/untyped').Thing}
 */
`)).to.deep.equal([
      'import points to package which is not found in dependencies',
    ]);
  });

  it('accepts a listed package which is not in its `node_modules`', () => {
    // As in a workspace, where the root has the packages
    expect(lint(`
/**
 * @import {Thing} from 'comment-parser/in-root'
 * @type {null|import('comment-parser/in-root').Thing}
 */
`)).to.deep.equal([]);
  });
});
