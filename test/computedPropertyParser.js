import computedPropertyParser from '../src/utils/computedPropertyParser.js';
import {
  parse,
} from '@es-joy/jsdoccomment';
import {
  expect,
} from 'chai';
import {
  parse as espree,
} from 'espree';

describe('computedPropertyParser', () => {
  it('gives the same result as espree', () => {
    /**
     * @param {string} type
     * @param {(text: string) => unknown} parser
     * @returns {unknown}
     */
    const getResult = (type, parser) => {
      try {
        return parse(type, 'typescript', {
          computedPropertyParser: parser,
        });
      } catch {
        return 'throws';
      }
    };

    for (const type of [
      '{[Symbol.iterator]: x}',
      '{[a.b]: c}',
      '{["]"]: d}',
      '{[\'a\\\'\']: e}',
      '{[a[0]]: f, [b]: g}',
      '{[(a)]: h}',
      '{[/]/.source]: i}',
      // eslint-disable-next-line no-template-curly-in-string -- A template literal in a type
      '{[`${a}]`]: j}',
      '{[a] : k}',
      '{[]: l}',
      '{[a: m}',
      '{[a)]: n}',
      // The text of the second key is one shorter than the first key, and
      //   has the same first, middle and last characters
      '{[Symbol.iterator]: X, [Sy]: Xyi} | Go',
    ]) {
      expect(getResult(type, computedPropertyParser), type).to.deep.equal(
        getResult(type, espree),
      );
    }
  });

  /**
   * How many of the texts the type parser tries for its computed keys reach
   *   espree (each success, and each error other than the one reused for a
   *   text that cannot be the key), and how many it tries in all: counted, not
   *   timed, so that a slow machine cannot fail the test
   * @param {string} type
   * @returns {{espreeParses: number, tries: number}}
   */
  const countParses = (type) => {
    let successes = 0;
    let tries = 0;
    /** @type {Map<unknown, number>} */
    const errors = new Map();
    parse(type, 'typescript', {
      /**
       * @param {string} text
       * @returns {ReturnType<typeof computedPropertyParser>}
       */
      computedPropertyParser (text) {
        tries++;
        try {
          const result = computedPropertyParser(text);
          successes++;
          return result;
        } catch (error) {
          errors.set(error, (errors.get(error) ?? 0) + 1);
          throw error;
        }
      },
    });

    return {
      espreeParses: successes + [
        ...errors.values(),
      ].filter((count) => {
        return count === 1;
      }).length,
      tries,
    };
  };

  it('parses only the key of each of many computed keys', () => {
    const keys = 200;
    const {
      espreeParses,
      tries,
    } = countParses(`{${Array.from({
      length: keys,
    }, () => {
      return '[a]: b';
    }).join(', ')}}`);
    // The type parser tries every prefix of the rest of the type for each key
    expect(tries).to.be.above(keys * keys);
    expect(espreeParses).to.be.at.most(keys * 2);
  });

  it('parses only the key of nested computed keys', () => {
    const levels = 300;
    const {
      espreeParses,
      tries,
    } = countParses(`{${'['.repeat(levels)}a${']'.repeat(levels)}: Object}`);
    expect(tries).to.be.above(levels * 2);
    expect(espreeParses).to.be.at.most(levels * 2);
  });
});
