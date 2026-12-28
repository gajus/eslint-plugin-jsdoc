import plugin, {
  getJsdocProcessorPlugin,
  jsdoc,
} from '../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';
import {
  createRequire,
} from 'node:module';

const required = createRequire(import.meta.url)('eslint-plugin-jsdoc');

describe('`require()`', () => {
  it('gives the plugin, as in our configs', () => {
    expect(required).to.equal(plugin);

    const messages = new Linter().verify(`
      /** Adds. */
      function quux (foo) {}
    `, [
      required.configs['flat/recommended'],
      {
        plugins: {
          jsdoc: required,
        },
        rules: {
          'jsdoc/require-param': 'error',
        },
      },
    ]);

    expect(messages.map(({
      ruleId,
    }) => {
      return ruleId;
    })).to.deep.equal([
      'jsdoc/require-param',
    ]);
  });

  it('gives the other exports too', () => {
    // As in an ES module, for `import` compiled to `require()`
    expect(required).to.have.property('__esModule', true);
    expect(required.default).to.equal(plugin);
    expect(required.jsdoc).to.equal(jsdoc);
    expect(required.getJsdocProcessorPlugin).to.equal(getJsdocProcessorPlugin);
    expect(Object.keys(required)).to.deep.equal([
      'configs', 'rules',
    ]);
  });
});
