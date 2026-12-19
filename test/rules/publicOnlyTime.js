import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

// `RuleTester` does not time a case, so check here that `publicOnly` finds
//   exports in linear time when one object is named by several properties
//   of the next (each path used to be walked again)
describe('`publicOnly` time', () => {
  it('finds an export through shared objects quickly', () => {
    let code = 'const a0 = {};\n';
    for (let idx = 1; idx < 24; idx++) {
      code += `const a${idx} = {p0: a${idx - 1}, p1: a${idx - 1}};\n`;
    }

    code += 'export const top = {p0: a23, p1: a23};\nfunction g () {}\n';

    const start = performance.now();
    const messages = new Linter().verify(code, {
      languageOptions: {
        sourceType: 'module',
      },
      plugins: {
        jsdoc: index,
      },
      rules: {
        'jsdoc/require-jsdoc': [
          'error', {
            publicOnly: true,
          },
        ],
      },
    });
    expect(performance.now() - start).to.be.below(3_000);
    expect(messages).to.deep.equal([]);
  });
});
