import iterateJsdoc from '../iterateJsdoc.js';

export default iterateJsdoc(({
  context,
  indent,
  jsdoc,
  utils,
}) => {
  const [
    defaultRequireValue = 'always',
    {
      tags: tagMap = {},
    } = {},
  ] = context.options;

  const {
    source,
  } = jsdoc;

  const always = defaultRequireValue === 'always';
  const never = defaultRequireValue === 'never';

  /**
   * The lines to fix, all in one fix, so that one `--fix` pass is enough
   * @type {{
   *   fix: () => void,
   *   message: string,
   *   number: import('../iterateJsdoc.js').Integer
   * }[]}
   */
  const problems = [];

  /** @type {string|undefined} */
  let currentTag;
  for (const {
    number,
    tokens,
  } of source) {
    const {
      delimiter,
      description,
      end,
      name,
      tag,
      type,
    } = tokens;

    /**
     * @returns {void}
     */
    const neverFix = () => {
      tokens.delimiter = '';
      // Only the space after the `*` goes, so that indented text, as in
      //   `@example` code or a nested list, keeps its indentation
      tokens.postDelimiter = tokens.postDelimiter.slice(1);
    };

    /**
     * @param {string} checkValue
     * @returns {boolean}
     */
    const checkNever = (checkValue) => {
      if (delimiter && delimiter !== '/**' && (
        never && !tagMap.always?.includes(checkValue) ||
        tagMap.never?.includes(checkValue)
      )) {
        problems.push({
          fix: neverFix,
          message: 'Expected JSDoc line to have no prefix.',
          number,
        });

        return true;
      }

      return false;
    };

    /**
     * @returns {void}
     */
    const alwaysFix = () => {
      // The `*` goes in the column of the other lines' `*`; text indented past
      //   the column of their text keeps that extra indentation after it
      const textStart = indent + ' * ';
      const extraIndent = tokens.start.startsWith(indent) &&
        tokens.start.length > textStart.length ?
        tokens.start.slice(textStart.length) :
        '';

      tokens.start = indent + ' ';
      tokens.delimiter = '*';
      // The lines of a type over several lines hold their text in `type`
      tokens.postDelimiter = tag || type || name || description ? ' ' + extraIndent : '';
    };

    /**
     * @param {string} checkValue
     * @returns {boolean}
     */
    const checkAlways = (checkValue) => {
      if (
        !delimiter && (
          always && !tagMap.never?.includes(checkValue) ||
          tagMap.always?.includes(checkValue)
        )
      ) {
        problems.push({
          fix: alwaysFix,
          message: 'Expected JSDoc line to have the prefix.',
          number,
        });

        return true;
      }

      return false;
    };

    if (tag) {
      // Remove at sign
      currentTag = tag.slice(1);
    }

    if (
      // If this is the end but has a tag, the delimiter will also be
      //  populated and will be safely ignored later
      end && !tag
    ) {
      continue;
    }

    const lineCheckValue = currentTag || '*description';
    if (tagMap.any?.includes(lineCheckValue)) {
      continue;
    }

    if (!checkNever(lineCheckValue)) {
      checkAlways(lineCheckValue);
    }
  }

  if (problems.length) {
    const [
      {
        message,
        number,
      },
    ] = problems;
    utils.reportJSDoc(message, {
      column: 0,
      line: number,
    }, () => {
      for (const {
        fix,
      } of problems) {
        fix();
      }
    });
  }
}, {
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description:
        'Requires that each JSDoc line starts with an `*`.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/require-asterisk-prefix.md#repos-sticky-header',
    },
    fixable: 'code',
    schema: [
      {
        description: `If it is \`"always"\` then a problem is raised when there is no asterisk
prefix on a given JSDoc line. If it is \`"never"\` then a problem is raised
when there is an asterisk present.

The default value is \`"always"\`. You may also set the default to \`"any"\`
and use the \`tags\` option to apply to specific tags only.`,
        enum: [
          'always', 'never', 'any',
        ],
        type: 'string',
      },
      {
        additionalProperties: false,
        properties: {
          tags: {
            additionalProperties: false,
            description: `If you want different values to apply to specific tags, you may use
the \`tags\` option object. The keys are \`always\`, \`never\`, or \`any\` and
the values are arrays of tag names or the special value \`*description\`
which applies to the main JSDoc block description.

\`\`\`js
{
  'jsdoc/require-asterisk-prefix': ['error', 'always', {
    tags: {
      always: ['*description'],
      any: ['example', 'license'],
      never: ['copyright']
    }
  }]
}
\`\`\``,
            properties: {
              always: {
                description: `If it is \`"always"\` then a problem is raised when there is no asterisk
prefix on a given JSDoc line.`,
                items: {
                  type: 'string',
                },
                type: 'array',
              },
              any: {
                description: 'No problem is raised regardless of asterisk presence or non-presence.',
                items: {
                  type: 'string',
                },
                type: 'array',
              },
              never: {
                description: `If it is \`"never"\` then a problem is raised
when there is an asterisk present.`,
                items: {
                  type: 'string',
                },
                type: 'array',
              },
            },
            type: 'object',
          },
        },
        type: 'object',
      },
    ],
    type: 'layout',
  },
});
