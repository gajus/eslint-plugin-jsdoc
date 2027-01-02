import index from '../../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

/**
 * @param {string} rule
 * @param {(string|object)[]} options
 * @param {string} code
 * @returns {import('eslint').Linter.LintMessage[]}
 */
const verify = (rule, options, code) => {
  return new Linter().verify(code, {
    plugins: {
      jsdoc: index,
    },
    rules: {
      [`jsdoc/${rule}`]: [
        'error', ...options,
      ],
    },
  });
};

const cases = [
  {
    code: '/**\n * Adds.\n */\nfunction quux () {}\n',
    options: [
      {
        enableFixer: false,
      },
    ],
    rule: 'require-example',
  },
  {
    code: '/**\n * Adds.\n */\nfunction quux ({foo}) {}\n',
    options: [
      {
        enableRootFixer: false,
      },
    ],
    rule: 'require-param',
  },
  {
    code: '/**\n * @param\n */\nfunction quux ({foo}) {}\n',
    options: [
      {
        setDefaultDestructuredRootDescription: true,
      },
    ],
    rule: 'require-param-description',
  },
  {
    code: '/** Adds. */\nfunction quux () {}\n',
    options: [
      'any', {
        startLinesWithNoTags: 1,
      },
    ],
    rule: 'tag-lines',
  },
];

// `RuleTester` cannot tell a report without a fix from one whose fix changes
//   nothing, so check the messages themselves.
describe('Fixers which change nothing', () => {
  for (const {
    code,
    options,
    rule,
  } of cases) {
    it(`offers no fix for \`${rule}\` with ${JSON.stringify(options)}`, () => {
      const messages = verify(rule, options, code);
      expect(messages).to.not.have.length(0);
      for (const {
        fix,
      } of messages) {
        expect(fix).to.equal(undefined);
      }
    });
  }

  it('offers a fix which changes the block', () => {
    const messages = verify('require-example', [], '/**\n * Adds.\n */\nfunction quux () {}\n');
    expect(messages).to.have.length(1);
    expect(messages[0].fix?.text).to.equal('/**\n * Adds.\n * @example\n */');
  });
});
