/**
 * Gets the parameters which receive an argument, i.e., all but a leading
 * TypeScript `this` parameter
 * @template {import('estree').Pattern|import('@typescript-eslint/types').TSESTree.Parameter} T
 * @param {T[]} params
 * @returns {T[]}
 */
const getArgumentParams = (params) => {
  const [
    firstParam,
  ] = params;

  return firstParam?.type === 'Identifier' && firstParam.name === 'this' ?
    params.slice(1) :
    params;
};

export default getArgumentParams;
