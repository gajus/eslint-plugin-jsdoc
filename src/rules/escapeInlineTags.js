import iterateJsdoc from '../iterateJsdoc.js';
import {
  releaseParsedBlock,
} from '../sharedBlocks.js';

/**
 * Same spans as running `/(?<!\\)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/gv` over the
 *   text, found in linear time.
 * @param {string} desc
 * @returns {number[][]} `[contentStart, contentEnd]` pairs
 */
const getCodeSpans = (desc) => {
  /** @type {number[][]} */
  const runs = [];
  for (let pos = 0; pos < desc.length;) {
    if (desc[pos] === '`') {
      let end = pos;
      while (desc[end] === '`') {
        end++;
      }

      runs.push([
        pos, end - pos,
      ]);
      pos = end;
    } else {
      pos++;
    }
  }

  // For each run, the first start in it with a later run of the same length
  //   as the rest of the run (the closing backticks)
  /** @type {Map<number, number>} */
  const nextRunOfLength = new Map();
  /** @type {(number[]|null)[]} */
  const openers = Array.from({
    length: runs.length,
  }, () => {
    return null;
  });
  for (let idx = runs.length - 1; idx >= 0; idx--) {
    const [
      start,
      len,
    ] = runs[idx];
    for (let count = len; count >= 1; count--) {
      const pos = start + len - count;
      if (pos === start && desc[pos - 1] === '\\') {
        continue;
      }

      const closer = nextRunOfLength.get(count);
      if (closer !== undefined) {
        openers[idx] = [
          pos, count, closer,
        ];
        break;
      }
    }

    nextRunOfLength.set(len, idx);
  }

  /** @type {number[][]} */
  const spans = [];
  for (let idx = 0; idx < runs.length;) {
    const opener = openers[idx];
    if (!opener) {
      idx++;
      continue;
    }

    const [
      pos,
      count,
      closer,
    ] = opener;
    spans.push([
      pos + count, runs[closer][0],
    ]);
    idx = closer + 1;
  }

  return spans;
};

/**
 * @template T
 * @param {T[]} arr Sorted
 * @param {(item: T) => boolean} pred Monotone: false, then true
 * @returns {number} First index for which `pred` is true, or `arr.length`
 */
const firstIndex = (arr, pred) => {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (pred(arr[mid])) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }

  return lo;
};

export default iterateJsdoc(({
  context,
  jsdoc,
  jsdocNode,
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

  // Code spans and inline tag positions of the last text seen, so that the
  //   checks for every `@tag` of one text share a single linear scan
  /** @type {string|null} */
  let infoText = null;
  /** @type {{spans: number[][], tagStarts: number[], closings: number[]}} */
  let info = {
    closings: [],
    spans: [],
    tagStarts: [],
  };

  /**
   * @param {string} desc
   */
  const getTextInfo = (desc) => {
    if (desc !== infoText) {
      /** @type {number[]} */
      const tagStarts = [];
      /** @type {number[]} */
      const closings = [];
      for (let pos = 0; pos < desc.length; pos++) {
        if (desc[pos] === '{' && desc[pos + 1] === '@') {
          tagStarts.push(pos);
        } else if (desc[pos] === '}') {
          closings.push(pos);
        }
      }

      info = {
        closings,
        spans: getCodeSpans(desc),
        tagStarts,
      };
    }

    // Keep this very string, so the next check of it is an identity check
    //   rather than a comparison of two equal copies
    infoText = desc;

    return info;
  };

  /**
   * @param {string} desc
   * @param {number} index
   * @returns {boolean}
   */
  const isInsideMarkdownCodeSpan = (desc, index) => {
    const {
      spans,
    } = getTextInfo(desc);
    // The first span ending after the index
    const spanIdx = firstIndex(spans, ([
      , contentEnd,
    ]) => {
      return contentEnd > index;
    });

    return spanIdx < spans.length && index >= spans[spanIdx][0];
  };

  /**
   * @param {string} desc
   * @param {number} atSignIndex
   * @returns {string}
   */
  const getInlineTagName = (desc, atSignIndex) => {
    const {
      closings,
      tagStarts,
    } = getTextInfo(desc);

    // Same as `desc.lastIndexOf('{@', atSignIndex)`
    const startIdx = firstIndex(tagStarts, (pos) => {
      return pos > atSignIndex;
    }) - 1;
    if (startIdx === -1) {
      return '';
    }

    const inlineTagStart = tagStarts[startIdx];

    // Same as `desc.indexOf('}', inlineTagStart)`
    const endIdx = firstIndex(closings, (pos) => {
      return pos >= inlineTagStart;
    });
    const inlineTagEnd = endIdx === closings.length ? -1 : closings[endIdx];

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
      // Not the start of a longer tag name (`@see` in `@seen`)
    }(?!\\w)`, 'gv');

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
          const descriptionLines = [];
          for (const line of jsdoc.source) {
            if (line.tokens.tag) {
              break;
            }

            descriptionLines.push(line);
          }

          // Escaped as a whole, as the tags are, so that a fence or a code
          //   span over several lines is seen as one
          const escapedLines = escapeInlineTag(descriptionLines.map(({
            tokens,
          }) => {
            return tokens.description;
          }).join('\n')).split('\n');
          for (const [
            lineIdx,
            {
              tokens,
            },
          ] of descriptionLines.entries()) {
            tokens.description = escapedLines[lineIdx];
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
      releaseParsedBlock(jsdocNode);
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
