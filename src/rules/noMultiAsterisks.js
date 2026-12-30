import iterateJsdoc from '../iterateJsdoc.js';

const middleAsterisksBlockWS = /^([\t ]|\*(?!\*))+/v;
const middleAsterisksNoBlockWS = /^\*+/v;

const fenceRegex = /^(?:`{3,}|~{3,})/v;

const endAsterisksSingleLineBlockWS = /\*((?:\*|(?: |\t))*)\*$/v;
// Tried only where a run of `*`, spaces and tabs starts (the leftmost match is
//   always the start of the last run), as trying from each character of a long
//   run reads the run again each time
const endAsterisksMultipleLineBlockWS = /(?<![* \t])((?:\*|(?: |\t))*)\*$/v;

const endAsterisksSingleLineNoBlockWS = /\*(\**)\*$/v;
const endAsterisksMultipleLineNoBlockWS = /(?<!\*)(\**)\*$/v;

// Asterisks attached to the text before them and followed by whitespace may
//   close Markdown emphasis (`**bold** */`), so they are not extra ones
const throughClosingEmphasis = /^.*[^\s*]\*+[\t ]+(?=\*[\t *]*$)/sv;

export default iterateJsdoc(({
  context,
  jsdoc,
  utils,
}) => {
  const {
    allowWhitespace = false,
    preventAtEnd = true,
    preventAtMiddleLines = true,
  } = context.options[0] || {};

  const middleAsterisks = allowWhitespace ? middleAsterisksNoBlockWS : middleAsterisksBlockWS;

  // The content of an `@example` and fenced code (from a line starting with
  //   ``` or ~~~ to the next fence of the same kind) are code, whose lines may
  //   start with `*`
  let inExample = false;
  /** @type {string} */
  let fence = '';

  /**
   * @param {string} tag
   * @param {string} description
   * @returns {boolean} Whether the line is in `@example` code or fenced code
   */
  const isCodeLine = (tag, description) => {
    if (tag) {
      inExample = tag === '@example';
      fence = '';
    } else {
      const marker = fenceRegex.exec(description)?.[0];
      if (marker) {
        if (!fence) {
          fence = marker;
        } else if (marker[0] === fence[0] && marker.length >= fence.length) {
          fence = '';
        }
      }
    }

    return inExample || Boolean(fence);
  };

  jsdoc.source.some(({
    number,
    tokens,
  }) => {
    const {
      delimiter,
      description,
      end,
      name,
      postDelimiter,
      tag,
      type,
    } = tokens;

    const isCode = isCodeLine(tag, description);

    if (
      preventAtMiddleLines &&
      !isCode &&
      !end && !tag && !type && !name &&
      (
        !allowWhitespace && middleAsterisks.test(description) ||
        allowWhitespace && middleAsterisks.test(postDelimiter + description)
      )
    ) {
      // console.log('description', JSON.stringify(description));
      const fix = () => {
        tokens.description = description.replace(middleAsterisks, '');
      };

      utils.reportJSDoc(
        'Should be no multiple asterisks on middle lines.',
        {
          line: number,
        },
        fix,
        true,
      );

      return true;
    }

    if (!preventAtEnd || !end) {
      return false;
    }

    const isSingleLineBlock = delimiter === '/**';
    const delim = isSingleLineBlock ? '*' : delimiter;
    // On a line with content (` * @param a */`), the `*` delimiter is the
    //   line's own asterisk, so only an asterisk before it is an extra one
    const isContentDelimiter = delimiter === '*' && Boolean(
      tag || type || name || description.replaceAll(/[\t *]/gv, ''),
    );
    const endAsterisks = allowWhitespace ?
      (isSingleLineBlock ? endAsterisksSingleLineNoBlockWS : endAsterisksMultipleLineNoBlockWS) :
      (isSingleLineBlock ? endAsterisksSingleLineBlockWS : endAsterisksMultipleLineBlockWS);

    const kept = throughClosingEmphasis.exec(description + delim)?.[0] ?? '';
    const ending = (description + delim).slice(kept.length);

    const endingAsterisksAndSpaces = (
      allowWhitespace ? postDelimiter + ending : ending
    ).match(
      endAsterisks,
    );

    if (
      !endingAsterisksAndSpaces ||
      !isSingleLineBlock && endingAsterisksAndSpaces[1] && !endingAsterisksAndSpaces[1].trim() ||
      isContentDelimiter && !endingAsterisksAndSpaces[1].includes('*')
    ) {
      return false;
    }

    const endFix = () => {
      if (!isSingleLineBlock && !isContentDelimiter) {
        tokens.delimiter = '';
      }

      tokens.description = kept + ending.replace(endAsterisks, '');
    };

    utils.reportJSDoc(
      'Should be no multiple asterisks on end lines.',
      {
        line: number,
      },
      endFix,
      true,
    );

    return true;
  });
}, {
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description: 'Prevents use of multiple asterisks at the beginning of lines.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-multi-asterisks.md#repos-sticky-header',
    },
    fixable: 'code',
    schema: [
      {
        additionalProperties: false,
        properties: {
          allowWhitespace: {
            description: `Set to \`true\` if you wish to allow asterisks after a space (as with Markdown):

\`\`\`js
/**
 * *bold* text
 */
\`\`\`

Defaults to \`false\`.`,
            type: 'boolean',
          },
          preventAtEnd: {
            description: `Prevent the likes of this:

\`\`\`js
/**
 *
 *
 **/
\`\`\`

Defaults to \`true\`.`,
            type: 'boolean',
          },
          preventAtMiddleLines: {
            description: `Prevent the likes of this:

\`\`\`js
/**
 *
 **
 */
\`\`\`

Defaults to \`true\`.`,
            type: 'boolean',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
