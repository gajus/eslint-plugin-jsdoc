const paramTagNames = new Set([
  'arg', 'argument', 'param',
]);

const returnsTagNames = new Set([
  'return', 'returns',
]);

/**
 * The tags which describe the signature of an `@overload` in the same block,
 *   and not the documented function itself: as in TypeScript, the `@param`
 *   tags right after the `@overload`, and a `@returns` after them. A `@this`
 *   may stand between them.
 * @param {import('comment-parser').Spec[]} tags
 * @returns {Set<import('comment-parser').Spec>}
 */
const getOverloadTags = (tags) => {
  /** @type {Set<import('comment-parser').Spec>} */
  const overloadTags = new Set();

  let inOverload = false;
  for (const tag of tags) {
    if (tag.tag === 'overload') {
      inOverload = true;
      continue;
    }

    const isParam = paramTagNames.has(tag.tag);
    if (inOverload && (isParam || returnsTagNames.has(tag.tag))) {
      overloadTags.add(tag);
    }

    inOverload &&= isParam || tag.tag === 'this';
  }

  return overloadTags;
};

export default getOverloadTags;
