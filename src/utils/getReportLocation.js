/**
 * @typedef {'tag'|'type'|'name'|'description'} ReportPart
 */

/**
 * @typedef {Pick<import('comment-parser').Line, 'tokens'>[]} TagSource The lines
 *   of a tag
 */

/**
 * The tokens of a line after its indentation, in order
 */
const tokenNames = /** @type {const} */ ([
  'delimiter', 'postDelimiter', 'tag', 'postTag', 'type', 'postType', 'name', 'postName', 'description',
]);

/**
 * Finds a word which is not a part of a longer one.
 * @param {string} text
 * @param {string} word
 * @returns {number}
 */
const indexOfWord = (text, word) => {
  let index = text.indexOf(word);
  while (
    index !== -1 && (
      (/^[\p{L}\p{N}$_]/v).test(word) && (/[\p{L}\p{N}$_]$/v).test(text.slice(0, index)) ||
      (/[\p{L}\p{N}$_]$/v).test(word) && (/^[\p{L}\p{N}$_]/v).test(text.slice(index + word.length))
    )
  ) {
    index = text.indexOf(word, index + 1);
  }

  return index;
};

/**
 * Finds the columns of a token.
 * @param {string} text The line
 * @param {import('comment-parser').Tokens} tokens
 * @param {ReportPart} part
 * @param {number} commentColumn Where the comment begins in the line
 * @returns {[start: number, end: number]|null} `null` if the line has no such
 *   token, or no longer has it, as an earlier fix may have changed the tokens
 */
const getTokenColumns = (text, tokens, part, commentColumn) => {
  const token = tokens[part].trimEnd();
  let start = commentColumn || tokens.start.length;
  for (const tokenName of tokenNames.slice(0, tokenNames.indexOf(part))) {
    start += tokens[tokenName].length;
  }

  return token && text.startsWith(token, start) ? [
    start, start + token.length,
  ] : null;
};

/**
 * Finds the columns of the text of a line, without the asterisk and the spaces
 *   around it. A line without text has its asterisk marked.
 * @param {string} text The line
 * @param {number} from Where the comment begins in the line
 * @param {number} to Where the comment ends in the line
 * @returns {[start: number, end: number]}
 */
const getTextColumns = (text, from, to) => {
  const comment = text.slice(from, to);
  const [
    opening,
  ] = /** @type {RegExpExecArray} */ ((/^\s*(?:\/?\*+(?!\/))?\s*/v).exec(comment));
  const content = comment.slice(opening.length).replace(/\*\/$/v, '').trimEnd();
  const start = from + (content ? opening.length : comment.length - comment.trimStart().length);

  return [
    start, start + (content || comment.trim()).length,
  ];
};

/**
 * Finds where a type over several lines ends.
 * @param {string[]} lines
 * @param {number} line
 * @param {TagSource} source
 * @returns {{column: number, line: number}|null}
 */
const getEndOfType = (lines, line, source) => {
  let last = 0;
  while (source[last + 1]?.tokens.type && !source[last + 1].tokens.tag) {
    last++;
  }

  const columns = last && getTokenColumns(lines[line + last - 1], source[last].tokens, 'type', 0);

  return columns ? {
    column: columns[1],
    line: line + last,
  } : null;
};

/**
 * Finds what a report on a JSDoc block should mark.
 * @param {object} args
 * @param {import('eslint').AST.SourceLocation} args.commentLoc
 * @param {number} args.line The line in the file
 * @param {string[]} args.lines All lines of the file
 * @param {ReportPart} [args.part] The part of the tag which is wrong
 * @param {TagSource} [args.source] If the report is on a tag
 * @param {string} [args.word] The wrong text, which may be on a later line
 * @returns {import('eslint').AST.SourceLocation}
 */
const getReportLocation = ({
  commentLoc,
  line: reportedLine,
  lines,
  part,
  source: tagSource,
  word,
}) => {
  // The rules expect a description on the line after `/**`, which a block of
  //   one line does not have
  const line = Math.min(reportedLine, commentLoc.end.line);
  const source = tagSource?.slice(0, commentLoc.end.line - line + 1);

  /**
   * @param {number} lineNumber
   * @returns {[start: number, end: number]}
   */
  const getColumns = (lineNumber) => {
    const text = lines[lineNumber - 1];
    return getTextColumns(
      text,
      lineNumber === commentLoc.start.line ? commentLoc.start.column : 0,
      lineNumber === commentLoc.end.line ? commentLoc.end.column : text.length,
    );
  };

  /**
   * @param {[start: number, end: number]} columns
   * @param {number} [lineNumber]
   * @returns {import('eslint').AST.SourceLocation}
   */
  const getLocation = ([
    start,
    end,
  ], lineNumber = line) => {
    return {
      end: {
        column: end,
        line: lineNumber,
      },
      start: {
        column: start,
        line: lineNumber,
      },
    };
  };

  /**
   * @param {[start: number, end: number]} columns
   * @param {number} [lineNumber]
   * @returns {import('eslint').AST.SourceLocation|null}
   */
  const findWord = ([
    start,
    end,
  ], lineNumber = line) => {
    const index = word ? indexOfWord(lines[lineNumber - 1].slice(start, end), word) : -1;
    return index === -1 ? null : getLocation([
      start + index, start + index + /** @type {string} */ (word).length,
    ], lineNumber);
  };

  const commentColumn = line === commentLoc.start.line ? commentLoc.start.column : 0;
  const partColumns = source && part && (
    getTokenColumns(lines[line - 1], source[0].tokens, part, commentColumn) ??
      getTokenColumns(lines[line - 1], source[0].tokens, 'tag', commentColumn)
  );
  const columns = partColumns || getColumns(line);

  let location = findWord(columns);
  if (word && !location) {
    // A report on a tag on the first line of the block stays there, as a
    //   comment before the block may disable it
    const firstLine = source ? line : commentLoc.start.line;
    const lineCount = source ?
      (line === commentLoc.start.line ? 1 : source.length) :
      commentLoc.end.line - firstLine + 1;
    // The name of the tag may look like the start of its description
    for (let offset = source && part === 'description' ? 1 : 0; offset < lineCount && !location; offset++) {
      location = findWord(getColumns(firstLine + offset), firstLine + offset);
    }
  }

  if (location) {
    return location;
  }

  const endOfType = source && partColumns && part === 'type' && getEndOfType(lines, line, source);

  return {
    ...getLocation(columns),
    ...endOfType && {
      end: endOfType,
    },
  };
};

export default getReportLocation;
