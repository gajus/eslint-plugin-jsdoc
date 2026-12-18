import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

// `RuleTester` does not time a case, so check here that the rules looking at
//   the other lines of a tag do it in linear time on a tag of many lines
//   (each line used to search back through the lines before it)
describe('long tags time', () => {
  it('fixes the blank lines of a long tag quickly with `sort-tags`', () => {
    const code = '/**\n * x\n * @param {string} a A.\n' + ' *\n'.repeat(32_000) +
      ' * @returns {string} y.\n */\nfunction f (a) { return ""; }\n';
    const start = performance.now();
    // Each pass removes every other blank line, and ESLint stops after ten
    new Linter().verifyAndFix(code, {
      plugins: {
        jsdoc: index,
      },
      rules: {
        'jsdoc/sort-tags': 'error',
      },
    });
    expect(performance.now() - start).to.be.below(2_000);
  });

  it('aligns a long tag quickly with `check-line-alignment`', () => {
    const code = '/**\n * @param {string} a A.\n' + ' * x\n'.repeat(16_000) +
      ' */\nfunction f (a) {}\n';
    const start = performance.now();
    const {
      messages,
    } = new Linter().verifyAndFix(code, {
      plugins: {
        jsdoc: index,
      },
      rules: {
        'jsdoc/check-line-alignment': [
          'error', 'always',
        ],
      },
    });
    expect(performance.now() - start).to.be.below(2_000);
    expect(messages).to.deep.equal([]);
  });
});
