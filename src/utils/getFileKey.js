/**
 * What to keep the things found for a file by, in a `WeakMap`. Not its
 *   `SourceCode`: Oxlint has a single one for all files. Each file has an `ast`
 *   of its own.
 * @param {{ast?: object}} sourceCode
 * @returns {object}
 */
const getFileKey = (sourceCode) => {
  return sourceCode.ast ?? sourceCode;
};

export default getFileKey;
