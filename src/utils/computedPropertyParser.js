import {
  parse as espree,
} from 'espree';

/**
 * The text the type parser last gave for a computed key, and where that key
 *   ends in it (-1 when not known)
 */
let lastText = '';
let keyEnd = -1;
let keyStart = -1;

/**
 * Thrown for a prefix which cannot be the key: one object, as making an error
 *   (with its stack) for each of the many prefixes would be slow
 */
const notTheKey = new SyntaxError('Not the computed key');

/**
 * Where the computed key at the start of `text` ends: the index of the `]`
 *   that closes it, outside of brackets and quoted strings; -1 when it cannot
 *   be told this simply (a regular expression or a template literal, which
 *   may hold brackets), or when there is none.
 * @param {string} text
 * @returns {number}
 */
const findKeyEnd = (text) => {
  let depth = 0;
  for (let idx = 0; idx < text.length; idx++) {
    const char = text[idx];
    if (char === '/' || char === '`') {
      return -1;
    }

    if (char === '"' || char === '\'') {
      idx++;
      while (idx < text.length && text[idx] !== char) {
        if (text[idx] === '\\') {
          idx++;
        }

        idx++;
      }

      continue;
    }

    if (char === '[' || char === '(' || char === '{') {
      depth++;
    } else if (char === ']' || char === ')' || char === '}') {
      if (!depth) {
        return char === ']' ? idx : -1;
      }

      depth--;
    }
  }

  return -1;
};

/**
 * Parses the expression of a computed key (`{[a.b]: c}`) for the type
 *   parser. The type parser gives the whole rest of the type, then each
 *   shorter prefix of it until one parses, so a type of many keys took cubic
 *   time. Only a prefix ending at the `]` that closes the key (with or
 *   without the spaces before it) can parse, as a longer one holds that
 *   unmatched `]`, so the others are rejected without parsing them.
 * @param {string} text
 * @returns {ReturnType<typeof espree>}
 */
const computedPropertyParser = (text) => {
  const {
    length,
  } = text;
  // A prefix one shorter of the same text (checked on a few characters, as
  //   comparing all of them each time would take quadratic time again)
  if (
    length === lastText.length - 1 && keyEnd !== -1 &&
    text[0] === lastText[0] && text[length - 1] === lastText[length - 1] &&
    text[Math.floor(length / 2)] === lastText[Math.floor(length / 2)]
  ) {
    lastText = text;
    if (length > keyEnd || length < keyStart) {
      throw notTheKey;
    }
  } else {
    lastText = text;
    keyEnd = findKeyEnd(text);
    keyStart = keyEnd === -1 ? -1 : text.slice(0, keyEnd).trimEnd().length;
    // The whole text holds the `]` too, so it cannot parse either
    if (keyEnd !== -1 && length > keyEnd) {
      throw notTheKey;
    }
  }

  const result = espree(text);
  // The type parser stops at the first prefix that parses, so its next text is
  //   for a new key, even when it looks like a prefix one shorter of this one
  lastText = '';
  return result;
};

export default computedPropertyParser;
