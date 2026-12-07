import iterateJsdoc from '../iterateJsdoc.js';

export default iterateJsdoc(({
  context,
  jsdoc,
  settings,
  utils,
}) => {
  const {
    mode,
  } = settings;

  if (mode !== 'typescript') {
    return;
  }

  const {
    allowedInlineTags = [],
    enableFixer = false,
    fixType = 'backslash',
  } = context.options[0] || {};

  const {
    description,
  } = utils.getDescription();

  /** @type {string[]} */
  const tagNames = [];

  /** @type {number[]} */
  const indexes = [];

  const unescapedInlineTagRegex = /(?:^|\s)@(\w+)/gv;

  const scopedPackageNameRegex = /^@[\w.\-]+\/[\w.\-]+/v;

  const declarationReferenceInlineTags = new Set([
    'inheritDoc',
    'link',
    'linkcode',
    'linkplain',
  ]);

  const markdownCodeSpanRegex = /(?<!\\)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/gv;

  /**
   * @param {string} desc
   * @param {number} index
   * @returns {boolean}
   */
  const isInsideMarkdownCodeSpan = (desc, index) => {
    markdownCodeSpanRegex.lastIndex = 0;

    let match;
    while ((match = markdownCodeSpanRegex.exec(desc)) !== null) {
      const delimiterLength = match[1].length;
      const contentStart = match.index + delimiterLength;
      const contentEnd = match.index + match[0].length - delimiterLength;

      if (index < contentStart) {
        return false;
      }

      if (index < contentEnd) {
        return true;
      }
    }

    return false;
  };

  /**
   * @param {string} desc
   * @param {number} atSignIndex
   * @returns {string}
   */
  const getInlineTagName = (desc, atSignIndex) => {
    const inlineTagStart = desc.lastIndexOf('{@', atSignIndex);

    if (inlineTagStart === -1) {
      return '';
    }

    const inlineTagEnd = desc.indexOf('}', inlineTagStart);

    if (inlineTagEnd === -1 || inlineTagEnd <= atSignIndex) {
      return '';
    }

    return desc.slice(inlineTagStart + 2).match(/^\w+/v)?.[0] || '';
  };

  /**
   * @param {string} desc
   * @param {string} match
   * @param {number} offset
   * @returns {boolean}
   */
  const shouldIgnoreMatch = (desc, match, offset) => {
    const atSignIndex = offset + match.lastIndexOf('@');
    const inlineTagName = getInlineTagName(desc, atSignIndex);

    return isInsideMarkdownCodeSpan(desc, atSignIndex) ||
      declarationReferenceInlineTags.has(inlineTagName) &&
        scopedPackageNameRegex.test(desc.slice(atSignIndex));
  };

  /**
   * @param {string} tagName
   * @returns {[
   *   RegExp,
   *   (description: string) => string
   * ]}
   */
  const escapeInlineTags = (tagName) => {
    const regex = new RegExp(`(^|\\s)@${
      // No need to escape, as contains only safe characters
      tagName
    }`, 'gv');

    return [
      regex,
      /**
       * @param {string} desc
       */
      (desc) => {
        return desc.replaceAll(
          regex,
          (match, prefix, offset) => {
            if (shouldIgnoreMatch(desc, match, offset)) {
              return match;
            }

            return fixType === 'backticks' ?
              prefix + '`@' + tagName + '`' :
              prefix + '\\@' + tagName;
          },
        );
      },
    ];
  };

  /**
   * @param {string} desc
   * @returns {string}
   */
  const getUnescapedInlineTagName = (desc) => {
    unescapedInlineTagRegex.lastIndex = 0;

    let match;
    while ((match = unescapedInlineTagRegex.exec(desc)) !== null) {
      const [
        fullMatch,
        tagName,
      ] = match;

      if (
        allowedInlineTags.includes(tagName) ||
        shouldIgnoreMatch(desc, fullMatch, match.index)
      ) {
        continue;
      }

      return tagName;
    }

    return '';
  };

  const normalizedDescription = description.startsWith('\n') ?
    description.slice(1) :
    description;

  let nextLineStartOffset = 0;
  for (const [
    idx,
    descLine,
  ] of normalizedDescription.split('\n').entries()
  ) {
    const lineStartOffset = nextLineStartOffset;

    // +1 for the `\n` removed by split.
    nextLineStartOffset += descLine.length + 1;

    descLine.replaceAll(unescapedInlineTagRegex, (match, tagName, offset) => {
      if (
        allowedInlineTags.includes(tagName) ||
        // Run ignore-detection against the full description text so that
        // multi-line inline tags (e.g. `{@link` on one line and
        // `@scope/pkg#Member}` on the next) are recognized as being inside an
        // inline tag rather than scanned per-line.
        shouldIgnoreMatch(
          normalizedDescription,
          match,
          lineStartOffset + offset,
        )
      ) {
        return match;
      }

      tagNames.push(tagName);
      indexes.push(idx);

      return match;
    });
  }

  for (const [
    idx,
    tagName,
  ] of tagNames.entries()) {
    utils.reportJSDoc(
      `Unexpected inline JSDoc tag. Did you mean to use {@${tagName}}, \\@${tagName}, or \`@${tagName}\`?`,
      {
        // The description starts on the `/**` line or the one below it
        line: indexes[idx] + (jsdoc.source[0].tokens.description ? 0 : 1),
      },
      enableFixer ?
        () => {
          // `tagName` and `fixType` are constant here, so compute the escaper
          // once rather than rebuilding the RegExp + closure for every line.
          const [
            ,
            escapeInlineTag,
          ] = escapeInlineTags(tagName);

          // Only the text of the description lines changes, so the lines keep
          //   their indentation; the text may also be on the `/**` or `*/`
          //   line
          for (const {
            tokens,
          } of jsdoc.source) {
            if (tokens.tag) {
              break;
            }

            tokens.description = escapeInlineTag(tokens.description);
          }
        } :
        null,
    );
  }

  for (const tag of jsdoc.tags) {
    if (tag.tag === 'example') {
      continue;
    }

    // The description of the tag is checked as a whole, so that a code span
    //   or a fence over several lines is seen as one
    const getTagText = () => {
      return tag.source.map(({
        tokens: {
          description: lineDescription,
        },
      }) => {
        return lineDescription;
      }).join('\n');
    };

    /** @type {string} */
    let tagName;
    while ((tagName = getUnescapedInlineTagName(getTagText()))) {
      const [
        ,
        escapeInlineTag,
      ] = escapeInlineTags(tagName);

      // Escape the first line whose `@tagName` is not ignored; a line which
      //   has it only in a code span or a `{@link @scope/pkg}` reference is
      //   kept as it is, so escaping it would never end the loop
      const escapedLines = escapeInlineTag(getTagText()).split('\n');
      const lineIdx = tag.source.findIndex(({
        tokens: {
          description: lineDescription,
        },
      }, idx) => {
        return escapedLines[idx] !== lineDescription;
      });
      const {
        tokens,
      } = tag.source[lineIdx];
      tokens.description = escapedLines[lineIdx];

      const line = lineIdx + tag.source[0].number;
      utils.reportJSDoc(
        `Unexpected inline JSDoc tag. Did you mean to use {@${tagName}}, \\@${tagName}, or \`@${tagName}\`?`,
        {
          line,
        },
        enableFixer ? () => {} : null,
        true,
      );
    }
  }
}, {
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description: 'Reports use of JSDoc tags in non-tag positions (in the default "typescript" mode).',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/escape-inline-tags.md#repos-sticky-header',
    },
    fixable: 'code',
    schema: [
      {
        additionalProperties: false,
        properties: {
          allowedInlineTags: {
            description: 'A listing of tags you wish to allow unescaped. Defaults to an empty array.',
            items: {
              type: 'string',
            },
            type: 'array',
          },
          enableFixer: {
            description: 'Whether to enable the fixer. Defaults to `false`.',
            type: 'boolean',
          },
          fixType: {
            description: `How to escape the inline tag.

May be "backticks" to enclose tags in backticks (treating as code segments), or
"backslash" to escape tags with a backslash, i.e., \`\\@\`

Defaults to "backslash".`,
            enum: [
              'backticks',
              'backslash',
            ],
            type: 'string',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
