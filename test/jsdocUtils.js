import * as jsdocUtils from '../src/jsdocUtils.js';
import {
  expect,
} from 'chai';

/* eslint-disable jsdoc/reject-any-type -- Deliberate error */
/**
 * @typedef {any} BadArgument
 */
/* eslint-enable jsdoc/reject-any-type -- Deliberate error */

describe('jsdocUtils', () => {
  describe('getPreferredTagName()', () => {
    context('report', () => {
      jsdocUtils.getPreferredTagName({
        tags: [
          // @ts-expect-error Just a skeleton
          {
            tag: 'example',
          },
        ],
      }, {
        tagName: 'example',
        tagNamePreference: {
          example: false,
        },
      });
    });
  });
  describe('getPreferredTagNameSimple()', () => {
    context('no preferences', () => {
      context('alias name', () => {
        it('returns the primary tag name', () => {
          expect(jsdocUtils.getPreferredTagNameSimple(
            'return', 'jsdoc',
          )).to.equal('returns');
        });
        it('works with the constructor tag', () => {
          expect(jsdocUtils.getPreferredTagNameSimple('constructor', 'jsdoc')).to.equal('class');
        });
      });
      it('works with tags that clash with prototype properties', () => {
        expect(jsdocUtils.getPreferredTagNameSimple('toString', 'jsdoc')).to.equal('toString');
      });
      it('returns the primary tag name', () => {
        expect(jsdocUtils.getPreferredTagNameSimple('returns', 'jsdoc')).to.equal('returns');
      });
    });
    context('with preferences', () => {
      it('returns the preferred tag name', () => {
        expect(jsdocUtils.getPreferredTagNameSimple('return', 'jsdoc', {
          returns: 'return',
        })).to.equal('return');
      });
    });

    context('with context', () => {
      it('returns the preferred tag name', () => {
        expect(jsdocUtils.getPreferredTagNameSimple('returns', /** @type {BadArgument} */ ('badArg'))).to.equal('returns');
      });
    });
  });
  describe('isValidTag()', () => {
    context('tag is invalid', () => {
      it('returns false', () => {
        expect(jsdocUtils.isValidTag(/** @type {BadArgument} */ ({}), 'jsdoc', 'foo', [])).to.equal(false);
      });
    });
    context('tag is valid', () => {
      it('returns true', () => {
        expect(jsdocUtils.isValidTag(/** @type {BadArgument} */ ({}), 'jsdoc', 'param', [])).to.equal(true);
      });
    });
    context('tag is valid alias', () => {
      it('returns true', () => {
        expect(jsdocUtils.isValidTag(/** @type {BadArgument} */ ({}), 'jsdoc', 'arg', [])).to.equal(true);
      });
    });
    context('tag is valid and customized', () => {
      it('returns true', () => {
        expect(jsdocUtils.isValidTag(/** @type {BadArgument} */ ({}), 'jsdoc', 'foobar', [
          'foobar',
        ])).to.equal(true);
      });
    });
  });
  describe('getFunctionParameterNames()', () => {
    context('Unhandled param type', () => {
      it('should throw with an unknown param type', () => {
        expect(() => {
          jsdocUtils.getFunctionParameterNames(/** @type {BadArgument} */ ({
            params: [
              {
                type: 'AssignmentPattern',
              },
            ],
          }));
        }).to.throw('Unsupported function signature format: `AssignmentPattern`.');
      });
    });
  });
  describe('getContextObject()', () => {
    context('Context with `comment` and no handler', () => {
      it('should throw', () => {
        expect(() => {
          jsdocUtils.getContextObject([
            {
              comment: 'JsdocBlock',
              context: 'FunctionDeclaration',
            },
          ], () => {});
        }).to.throw('The `comment` property of a `contexts` entry');
      });
    });
  });
  describe('mayBeUndefinedTypeTag()', () => {
    context('Missing tag', () => {
      it('should return `false` with a missing tag', () => {
        expect(jsdocUtils.mayBeUndefinedTypeTag(null, 'permissive')).to.equal(true);
      });
    });
  });
  describe('flattenRoots()', () => {
    context('Provided root', () => {
      it('should prepend properties with provided root', () => {
        const roots = /** @type {import('../src/jsdocUtils.js').ParamInfo[]} */ ([
          [
            'data', [
              'last_modified',
            ],
          ], [
            'options', [
              'headers',
            ],
          ],
        ]);
        const expected = {
          hasPropertyRest: false,
          hasRestElement: false,
          names: [
            'base.data', 'base.data.last_modified', 'base.options', 'base.options.headers',
          ],
          restElements: [
            false,
            false,
            false,
            false,
          ],
          rests: [
            false,
            false,
            false,
            false,
          ],
        };
        expect(jsdocUtils.flattenRoots(roots, 'base')).to.deep.equal(expected);
      });
    });

    context('Without root', () => {
      it('should prepend properties with provided root', () => {
        const roots = /** @type {import('../src/jsdocUtils.js').ParamInfo[]} */ ([
          [
            'data', [
              'last_modified',
            ],
          ], [
            'options', [
              'headers',
            ],
          ],
        ]);
        const expected = {
          hasPropertyRest: false,
          hasRestElement: false,
          names: [
            'data', 'data.last_modified', 'options', 'options.headers',
          ],
          restElements: [
            false,
            false,
            false,
            false,
          ],
          rests: [
            false,
            false,
            false,
            false,
          ],
        };
        expect(jsdocUtils.flattenRoots(roots)).to.deep.equal(expected);
      });
    });
  });
  describe('getClosureTemplateTagDefaults()', () => {
    it('returns no defaults for names without defaults', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.getClosureTemplateTagDefaults({
        name: 'S, T',
      })).to.deep.equal([]);
    });
    it('returns the default types', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.getClosureTemplateTagDefaults({
        name: '[T=Record<string, unknown>, U=T[]]',
      })).to.deep.equal([
        'Record<string, unknown>', 'T[]',
      ]);
    });
  });
  describe('parseClosureTemplateTag()', () => {
    it('splits multiple template names on top-level commas', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: 'S, T',
      })).to.deep.equal([
        'S', 'T',
      ]);
    });
    it('returns a single template name', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: 'T',
      })).to.deep.equal([
        'T',
      ]);
    });
    it('splits multiple defaulted names within the optional wrapper', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: '[T=string, U=number]',
      })).to.deep.equal([
        'T', 'U',
      ]);
    });
    it('keeps commas inside a generic-type default', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: '[T=Record<string, unknown>]',
      })).to.deep.equal([
        'T',
      ]);
    });
    it('keeps commas inside an object-type default', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: '[T={a: string, b: number}]',
      })).to.deep.equal([
        'T',
      ]);
    });
    it('keeps commas inside a function-type default', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: '[T=(a: string, b: number) => void]',
      })).to.deep.equal([
        'T',
      ]);
    });
    it('drops whitespace around the default value\'s `=`', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: '[ T = string, U = number ]',
      })).to.deep.equal([
        'T', 'U',
      ]);
    });
    it('does not let an unbalanced closer push depth below zero', () => {
      // @ts-expect-error Testing
      expect(jsdocUtils.parseClosureTemplateTag({
        name: 'A>, B',
      })).to.deep.equal([
        'A>', 'B',
      ]);
    });
  });
  describe('getJSDocCommentBlocks()', () => {
    /**
     * @param {string[]} commentValues
     * @returns {{calls: () => number, sourceCode: import('eslint').SourceCode}}
     */
    const makeSourceCode = (commentValues) => {
      let calls = 0;
      const sourceCode = /** @type {import('eslint').SourceCode} */ (
        /** @type {unknown} */ ({
          getAllComments () {
            calls++;

            return commentValues.map((value) => {
              return {
                type: 'Block',
                value,
              };
            });
          },
        })
      );

      return {
        calls () {
          return calls;
        },
        sourceCode,
      };
    };

    it('parses the comments of a `SourceCode` only once', () => {
      const {
        calls,
        sourceCode,
      } = makeSourceCode([
        '*\n * @typedef {string} Foo\n ',
        '*\n * @param {Foo} foo\n ',
      ]);
      const first = jsdocUtils.getJSDocCommentBlocks(sourceCode);
      const second = jsdocUtils.getJSDocCommentBlocks(sourceCode);
      expect(first).to.have.lengthOf(2);
      expect(second).to.have.ordered.members(first);
      expect(calls()).to.equal(1);
    });

    it('does not share parsed blocks between `SourceCode` objects', () => {
      const {
        sourceCode: sourceCodeA,
      } = makeSourceCode([
        '*\n * @typedef {string} Foo\n ',
      ]);
      const {
        sourceCode: sourceCodeB,
      } = makeSourceCode([
        '*\n * @typedef {string} Bar\n ',
      ]);
      expect(jsdocUtils.getJSDocCommentBlocks(sourceCodeA)[0].tags[0].name).to.equal('Foo');
      expect(jsdocUtils.getJSDocCommentBlocks(sourceCodeB)[0].tags[0].name).to.equal('Bar');
    });
  });

  describe('parseTypeIfValid()', () => {
    it('parses a valid type, and gives `null` for an invalid one', () => {
      expect(jsdocUtils.parseTypeIfValid('string', 'typescript')?.type).to.equal('JsdocTypeName');
      expect(jsdocUtils.parseTypeIfValid('string', 'permissive')?.type).to.equal('JsdocTypeName');
      expect(jsdocUtils.parseTypeIfValid('<', 'typescript')).to.equal(null);
      // From the cache of failed types
      expect(jsdocUtils.parseTypeIfValid('<', 'typescript')).to.equal(null);
    });

    it('still gives `null` for failed types after the cache was cleared', () => {
      for (let idx = 0; idx <= 10_000; idx++) {
        jsdocUtils.parseTypeIfValid(`<${idx}`, 'jsdoc');
      }

      expect(jsdocUtils.parseTypeIfValid('<0', 'jsdoc')).to.equal(null);
      expect(jsdocUtils.parseTypeIfValid('number', 'jsdoc')?.type).to.equal('JsdocTypeName');
    });
  });
});
