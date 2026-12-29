/**
 * Check only roots with a matching child after path validation succeeds.
 * @param {{idx: number, name: string, type: string}[]} tags
 * @param {string[]} disallowedRootTypes
 * @param {import('comment-parser').Block} jsdoc
 * @param {import('../iterateJsdoc.js').Report} report
 * @param {{idx: number}[]} typedefs
 */
export default function reportDisallowedRootTypes (
  tags, disallowedRootTypes, jsdoc, report, typedefs = [],
) {
  let rootIndex = -1;

  for (const {
    idx,
    name,
    type,
  } of tags) {
    if (!name.includes('.')) {
      rootIndex = disallowedRootTypes.includes(type.trim()) ? idx : -1;
    } else if (rootIndex !== -1) {
      const rootTagIndex = rootIndex;
      // A new typedef starts a separate set of properties.
      if (!typedefs.some((tag) => {
        return tag.idx > rootTagIndex && tag.idx < idx;
      })) {
        const root = jsdoc.tags[rootTagIndex];
        report(
          `@${root.tag} "${root.name}" with documented properties must not have type "${root.type.trim()}".`,
          null,
          root,
        );
      }

      rootIndex = -1;
    }
  }
}
