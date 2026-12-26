import index, {
  rules,
} from '../src/index.js';
import iterateJsdoc from '../src/iterateJsdoc.js';
import {
  getParsedBlock,
} from '../src/sharedBlocks.js';
import {
  parseComment,
} from '@es-joy/jsdoccomment';
import {
  expect,
} from 'chai';
import {
  Linter,
} from 'eslint';
import {
  readFileSync,
} from 'node:fs';
import {
  join,
} from 'node:path';

const ruleNames = JSON.parse(readFileSync(join(
  import.meta.dirname, './rules/ruleNames.json',
), 'utf8'));

/**
 * @param {string} ruleName
 * @returns {string}
 */
const toCamelCase = (ruleName) => {
  return ruleName.replaceAll(/-(.)/gv, (_match, letter) => {
    return letter.toUpperCase();
  });
};

/**
 * With where the lines of the tags are among those of the block, as a fixer
 *   changes the lines of a tag to change the block.
 * @param {import('@es-joy/jsdoccomment').JsdocBlockWithInline} block
 */
const withLinePositions = (block) => {
  return {
    block,
    positions: block.tags.map(({
      source,
    }) => {
      return source.map((line) => {
        return block.source.indexOf(line);
      });
    }),
  };
};

/**
 * @param {string} code
 * @param {import('eslint').Linter.Config} config
 */
const lint = (code, config) => {
  const linter = new Linter();
  const messages = linter.verify(code, [
    {
      files: [
        '**/*',
      ],
      ...config,
    },
  ], 'file.js');

  return {
    messages,
    sourceCode: linter.getSourceCode(),
  };
};

describe('sharedBlocks', () => {
  // The rules get the same parsed block one after another, so one which changes
  //   it (other than after `releaseParsedBlock`) would affect the next ones
  describe('are not changed by a rule', () => {
    for (const ruleName of ruleNames) {
      it(ruleName, async () => {
        const {
          default: {
            invalid,
            valid,
          },
        } = await import(`./rules/assertions/${toCamelCase(ruleName)}.js`);
        for (const {
          code,
          languageOptions = {},
          options = [],
          settings = {},
        } of [
            ...invalid,
            ...valid,
          ]) {
          const {
            sourceCode,
          } = lint(code, {
            languageOptions,
            plugins: {
              jsdoc: index,
            },
            rules: {
              [`jsdoc/${ruleName}`]: [
                'error', ...options,
              ],
            },
            settings,
          });

          for (const comment of sourceCode?.getAllComments() ?? []) {
            if (comment.type === 'Block' && (/^\*\s/v).test(comment.value)) {
              expect(withLinePositions(getParsedBlock(comment)), code).to.deep.equal(
                withLinePositions(parseComment(comment, '')),
              );
            }
          }
        }
      });
    }
  });

  it('are those of the file, also in Oxlint', () => {
    // Oxlint has one `SourceCode` for all files, and uses the comment objects
    //   of a file again for the next one
    /** @type {import('eslint').SourceCode} */
    let current;
    /** @type {import('estree').Comment[]} */
    const comments = [];
    const sourceCode = new Proxy(/** @type {import('eslint').SourceCode} */ ({}), {
      get (_target, property) {
        if (property === 'getAllComments') {
          return () => {
            return current.getAllComments().map((comment, idx) => {
              comments[idx] = Object.assign(comments[idx] ?? {}, comment);

              return comments[idx];
            });
          };
        }

        return Reflect.get(current, property);
      },
    });

    /** @type {(string|undefined)[]} */
    const messages = [];
    const context = /** @type {import('eslint').Rule.RuleContext} */ (
      /** @type {unknown} */ ({
        options: [],
        /**
         * @param {{message: string}} descriptor
         */
        report ({
          message,
        }) {
          messages.push(message);
        },
        settings: {},
        sourceCode,
      })
    );

    for (const code of [
      '/** @one */',
      '/** @two */\n\n/** @three */',
      '/** @four */',
    ]) {
      current = /** @type {import('eslint').SourceCode} */ (lint(code, {}).sourceCode);
      const listeners = /** @type {Record<string, () => void>} */ (
        /** @type {Record<string, import('eslint').Rule.RuleModule>} */ (
          rules
        )['check-tag-names'].create(context)
      );
      listeners.Program();
      listeners['Program:exit']();
    }

    expect(messages).to.deep.equal([
      'Invalid JSDoc tag name "one".',
      'Invalid JSDoc tag name "two".',
      'Invalid JSDoc tag name "three".',
      'Invalid JSDoc tag name "four".',
    ]);
  });

  it('are none in a file which is not JavaScript', () => {
    // As in `@eslint/markdown`, the `SourceCode` has no methods for comments
    //   and tokens
    const language = /** @type {import('@eslint/core').Language} */ (/** @type {unknown} */ ({
      columnStart: 1,
      /**
       * @param {{body: string}} file
       * @param {{ast: object}} result
       */
      createSourceCode ({
        body,
      }, {
        ast,
      }) {
        return {
          ast,
          text: body,
          traverse () {
            return [
              {
                args: [
                  ast,
                ],
                kind: 1,
                phase: 1,
                target: ast,
                type: 'visit',
              },
            ];
          },
          visitorKeys: {},
        };
      },
      fileType: 'text',
      lineStart: 1,
      nodeTypeKey: 'type',
      parse () {
        return {
          ast: {
            type: 'root',
          },
          ok: true,
        };
      },
      validateLanguageOptions () {},
    }));

    for (const ruleName of ruleNames) {
      const {
        messages,
      } = lint('/** @foo */', {
        language: 'other/text',
        plugins: {
          jsdoc: index,
          other: {
            languages: {
              text: language,
            },
          },
        },
        rules: {
          [`jsdoc/${ruleName}`]: 'error',
        },
      });
      expect(messages, ruleName).to.deep.equal([]);
    }
  });

  it('are only the comments written as JSDoc', () => {
    // A YAML parser gives its comments the type `Block`
    const code = '#* @foo A comment';
    const position = {
      loc: {
        end: {
          column: code.length,
          line: 1,
        },
        start: {
          column: 0,
          line: 1,
        },
      },
      range: /** @type {[number, number]} */ ([
        0, code.length,
      ]),
    };

    const {
      messages,
    } = lint(code, {
      languageOptions: {
        parser: {
          parse () {
            return {
              ...position,
              body: [],
              comments: [
                {
                  ...position,
                  type: 'Block',
                  value: code.slice(1),
                },
              ],
              sourceType: 'module',
              tokens: [],
              type: 'Program',
            };
          },
        },
      },
      plugins: {
        jsdoc: index,
      },
      rules: {
        'jsdoc/check-tag-names': 'error',
      },
    });

    expect(messages).to.deep.equal([]);
  });

  it('are not given to a rule made elsewhere, which may change them', () => {
    /** @type {string[]} */
    const names = [];
    const changesBlock = iterateJsdoc(({
      jsdoc,
    }) => {
      names.push(jsdoc.tags[0].name);
      jsdoc.tags[0].tag = 'changed';
      jsdoc.tags[0].name = 'changed';
    }, {
      iterateAllJsdocs: true,
      meta: {
        type: 'problem',
      },
    });
    const {
      messages,
    } = lint('/** @foo bar */\nfunction quux () {}', {
      plugins: {
        jsdoc: index,
        other: {
          rules: {
            'changes-block': changesBlock,
            'changes-block-too': changesBlock,
          },
        },
      },
      rules: {
        'other/changes-block': 'error',
        // eslint-disable-next-line perfectionist/sort-objects -- After it
        'jsdoc/check-tag-names': 'error',
        'other/changes-block-too': 'error',
      },
    });

    expect(names).to.deep.equal([
      'bar', 'bar',
    ]);
    expect(messages.map(({
      message,
    }) => {
      return message;
    })).to.deep.equal([
      'Invalid JSDoc tag name "foo".',
    ]);
  });
});
