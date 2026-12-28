import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

// `RuleTester` cannot tell a report without a fix from one whose fix changes
//   nothing, so check the messages themselves.
describe('`empty-tags` fixer', () => {
  it('offers no fix for a text below the tag', () => {
    const messages = new Linter().verify(
      '/**\n * @public\n * The element tree.\n */\nfunction quux () {}\n',
      {
        plugins: {
          jsdoc: index,
        },
        rules: {
          'jsdoc/empty-tags': 'error',
        },
      },
    );
    expect(messages).to.have.length(1);
    expect(messages[0].message).to.equal('@public should be empty.');
    expect(messages[0].fix).to.equal(undefined);
  });
});
