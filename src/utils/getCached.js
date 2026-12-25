const maxSize = 5_000;

/**
 * What was found for a key, finding it if needed. The cache, which outlives the
 *   file being linted, is cleared when it gets large.
 * @template T
 * @param {Map<string, T>} cache
 * @param {string} key
 * @param {() => T} find Not to return `undefined`
 * @returns {T}
 */
const getCached = (cache, key, find) => {
  const cached = cache.get(key);
  if (cached !== undefined) {
    return cached;
  }

  if (cache.size >= maxSize) {
    cache.clear();
  }

  const found = find();
  cache.set(key, found);

  return found;
};

export default getCached;
