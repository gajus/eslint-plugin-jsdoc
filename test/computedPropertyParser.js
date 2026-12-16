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
    ]) {
      expect(getResult(type, computedPropertyParser), type).to.deep.equal(
        getResult(type, espree),
      );
    }
  });

  it('parses many computed keys quickly', () => {
    const type = `{${Array.from({
      length: 200,
    }, () => {
      return '[a]: b';
    }).join(', ')}}`;
    const start = performance.now();
    parse(type, 'typescript', {
      computedPropertyParser,
    });
    expect(performance.now() - start).to.be.below(1_000);
  });

  it('parses nested computed keys quickly', () => {
    const type = `{${'['.repeat(300)}a${']'.repeat(300)}: Object}`;
    const start = performance.now();
    parse(type, 'typescript', {
      computedPropertyParser,
    });
    expect(performance.now() - start).to.be.below(1_000);
  });
});
