/**
 * Removes a tag which adds nothing, keeping the text which follows it. Without
 * such a text, the whole tag goes (and the block, if it is then empty).
 * @param {{
 *   changes?: Partial<import('comment-parser').Tokens>,
 *   jsdoc: import('@es-joy/jsdoccomment').JsdocBlockWithInline,
 *   tag: import('comment-parser').Spec,
 *   tagIndex: import('../iterateJsdoc.js').Integer,
 *   text: string,
 *   utils: import('../iterateJsdoc.js').Utils
 * }} cfg `changes` are made to the first line of a tag which is kept
 * @returns {void}
 */
const removeTagKeepingText = ({
  changes,
  jsdoc,
  tag: jsdocTag,
  tagIndex,
  text,
  utils,
}) => {
  if (!text.trim()) {
    utils.removeTag(tagIndex, {
      removeEmptyBlock: true,
    });
    return;
  }

  const typeLines = jsdocTag.source.filter(({
    tokens: {
      type,
    },
  }) => {
    return type;
  });
  utils.changeTag(jsdocTag, ...jsdocTag.source.map((line, index) => {
    return {
      postType: '',
      type: '',
      ...index ? {} : changes,
    };
  }));

  // A type of several lines leaves lines with nothing on them
  if (typeLines.length > 1) {
    for (const line of typeLines) {
      const {
        delimiter,
        description,
        end,
        name,
        tag,
      } = line.tokens;
      if (description || end || name || tag) {
        continue;
      }

      if (delimiter === '/**') {
        line.tokens.postDelimiter = '';
      } else {
        jsdoc.source.splice(jsdoc.source.findIndex(({
          number,
        }) => {
          return number === line.number;
        }), 1);
      }
    }
  }
};

export default removeTagKeepingText;
