import isPropertyOf from './isPropertyOf.js';

/**
 * The parameters to match with the tags. An empty pattern (`{}`) has nothing to
 *   document, so `require-param` asks for no tag for it, and it is left out when
 *   the tag at its position is for a later parameter.
 * @param {import('../jsdocUtils.js').ParamNameInfo[]} parameters
 * @param {string[]} tagNames The names of all tags
 * @returns {import('../jsdocUtils.js').ParamNameInfo[]}
 */
const omitUndocumentedEmptyPatterns = (parameters, tagNames) => {
  const ownNames = parameters.flatMap((parameter) => {
    if (Array.isArray(parameter)) {
      return parameter[0];
    }

    // An array for a rest tuple (`...[a, b]`)
    return typeof parameter === 'object' ? parameter.name : parameter;
  });
  const mainTagNames = tagNames.filter((name) => {
    return !name.includes('.');
  });

  let index = 0;

  return parameters.filter((parameter) => {
    if (parameter === 'this' && !mainTagNames.includes('this')) {
      return true;
    }

    const tagName = mainTagNames[index];
    const isEmptyPattern = Array.isArray(parameter) && parameter[0] === undefined &&
      parameter[1] && 'names' in parameter[1] && !parameter[1].names.length;
    if (isEmptyPattern && tagName !== undefined) {
      const hasPropertyTags = tagNames.some((name) => {
        return isPropertyOf(name, tagName);
      });
      if (
        ownNames.includes(tagName) ||
        hasPropertyTags && mainTagNames.length < parameters.length
      ) {
        return false;
      }
    }

    index++;

    return true;
  });
};

export default omitUndocumentedEmptyPatterns;
