import {
  jsdoc,
} from '../src/index.js';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';

/**
 * Lints the code and gives the marked text of each report, with its line.
 * @param {string} code
 * @param {import('eslint').Linter.RulesRecord} rules
 * @returns {[line: number, marked: string][]}
 */
const getMarked = (code, rules) => {
  const lines = code.split('\n');
  return new Linter().verify(code, [
    jsdoc({
      rules,
    }),
  ], {
    filename: 'a.js',
  }).map(({
    column,
    endColumn,
    endLine,
    line,
    message,
  }) => {
    expect(message).to.not.match(/Parsing error/v);
    const marked = lines.slice(line - 1, endLine);
    marked.push(/** @type {string} */ (marked.pop()).slice(0, /** @type {number} */ (endColumn) - 1));
    marked[0] = marked[0].slice(column - 1);

    return [
      line, marked.join('\n'),
    ];
  });
};

describe('Location of reports', () => {
  it('marks the wrong part of a tag', () => {
    expect(getMarked(`/**
 * Saves the user.
 * @param {String} usr The user.
 * @param {number} age
 * @return {Promise<Usr>} The saved user.
 */
function save (user, age) { return db.save(user, age); }
`, {
      'jsdoc/check-param-names': 'error',
      'jsdoc/check-tag-names': 'error',
      'jsdoc/check-types': 'error',
      'jsdoc/no-undefined-types': 'error',
      'jsdoc/require-param-description': 'error',
    })).to.deep.equal([
      [
        3, 'String',
      ],
      [
        3, 'usr',
      ],
      [
        4, 'age',
      ],
      [
        5, '@return',
      ],
      [
        5, 'Usr',
      ],
    ]);
  });

  it('counts the columns from the start of the line', () => {
    expect(getMarked(`class A {
\t/**
\t   @type {Object} */
\ta = 1; /** @type {Object} */ b = 2;
}
`, {
      'jsdoc/check-types': 'error',
    })).to.deep.equal([
      [
        3, 'Object',
      ],
      [
        4, 'Object',
      ],
    ]);
  });

  it('marks the tag if the part is missing', () => {
    expect(getMarked(`/**
 * @param
 * @returns
 */
function quux (foo) { return foo; }
`, {
      'jsdoc/require-param-description': 'error',
      'jsdoc/require-param-name': 'error',
      'jsdoc/require-returns-description': 'error',
    })).to.deep.equal([
      [
        2, '@param',
      ],
      [
        2, '@param',
      ],
      [
        3, '@returns',
      ],
    ]);
  });

  it('marks a whole type over several lines, or the wrong name in it', () => {
    const code = `/**
 * @param {{
 *   a: Foo,
 *   b: string
 * }} opts Some options.
 */
function quux (opts) {}
`;
    expect(getMarked(code, {
      'jsdoc/no-types': 'error',
    })).to.deep.equal([
      [
        2, '{{\n *   a: Foo,\n *   b: string\n * }}',
      ],
    ]);
    expect(getMarked(code, {
      'jsdoc/no-undefined-types': 'error',
    })).to.deep.equal([
      [
        3, 'Foo',
      ],
    ]);
  });

  it('keeps a report on the first line of the block, which may be disabled from before the block', () => {
    const code = `/** @type {{
 *   a: Foo
 * }} */
let quux;
`;
    expect(getMarked(code, {
      'jsdoc/no-undefined-types': 'error',
    })).to.deep.equal([
      [
        1, '{{\n *   a: Foo\n * }}',
      ],
    ]);
    expect(getMarked(`// eslint-disable-next-line jsdoc/no-undefined-types -- Known
${code}`, {
      'jsdoc/no-undefined-types': 'error',
    })).to.deep.equal([]);
  });

  it('marks inline tags on their own line', () => {
    expect(getMarked(`/**
 * {@link Foo} and
 * {@link Bar}.
 * @returns {string} The {@link Baz} of
 *   {@link Qux}.
 */
function quux () { return ''; }

/** {@link Foo} */
function corge () {}
`, {
      'jsdoc/no-undefined-types': 'error',
    })).to.deep.equal([
      [
        2, 'Foo',
      ],
      [
        3, 'Bar',
      ],
      [
        4, 'Baz',
      ],
      [
        5, 'Qux',
      ],
      [
        9, 'Foo',
      ],
    ]);
  });

  it('marks the sentence which is not complete', () => {
    expect(getMarked(`/**
 * Gets the name. it is
 * cached.
 *
 * Some more text
 * over two lines
 */
function quux () {}

/**
 * @param foo the foo.
 * More text
 */
function grault (foo) {}

/** gets the name. */
function corge () {}
`, {
      'jsdoc/require-description-complete-sentence': [
        'error', {
          tags: [],
        },
      ],
    })).to.deep.equal([
      [
        2, 'it is',
      ],
      [
        6, 'over two lines',
      ],
      [
        11, 'the foo.',
      ],
      [
        12, 'More text',
      ],
      [
        16, 'gets the name.',
      ],
    ]);
  });

  it('marks a name only as a whole', () => {
    expect(getMarked(`/**
 * @param {Array<FooBar|$Foo|Foo>} foo The foo.
 * @version Version 1
 */
function quux (foo) {}

class FooBar {}
class $Foo {}
`, {
      'jsdoc/check-values': 'error',
      'jsdoc/no-undefined-types': 'error',
    })).to.deep.equal([
      [
        2, 'Foo',
      ],
      [
        3, 'Version 1',
      ],
    ]);
  });

  it('marks the text of a line, or the asterisk of an empty one', () => {
    expect(getMarked(`/**
 * Some text.
 *
 *
 * @param foo The foo.
 *
 * @returns The bar. */
function quux (foo) { return foo; }
`, {
      'jsdoc/tag-lines': 'error',
    })).to.deep.equal([
      [
        2, 'Some text.',
      ],
      [
        6, '*',
      ],
    ]);
  });

  it('still finds the part after a fix has changed the tag', () => {
    expect(getMarked(`/**
 * @param {import('./a.js').Foo |
 *   import('./a.js').Bar} foo The foo.
 */
function quux (foo) {}
`, {
      'jsdoc/prefer-import-tag': 'error',
    })).to.deep.equal([
      [
        2, '{import(\'./a.js\').Foo |\n *   import(\'./a.js\').Bar}',
      ],
      [
        2, '{import(\'./a.js\').Foo |\n *   import(\'./a.js\').Bar}',
      ],
    ]);
  });
});
