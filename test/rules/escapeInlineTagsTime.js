import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

// `RuleTester` does not time a case, so check here that a block with many
//   `@word`s and an unclosed backtick run is checked in linear time
describe('`escape-inline-tags` time', () => {
  it('checks many lines with `@word`s after an unclosed backtick run quickly', () => {
    const code = '/**\n * @param {string} a ' + '`'.repeat(100) + '\n' +
      ' * x @a\n'.repeat(300) + ' */\nfunction f (a) {}\n';
    const start = performance.now();
    const messages = new Linter().verify(code, {
      plugins: {
        jsdoc: index,
      },
      rules: {
        'jsdoc/escape-inline-tags': 'error',
      },
    });
    expect(performance.now() - start).to.be.below(3_000);
    expect(messages).to.have.length(300);
  });
});
