/**
 * Whether a tag name is that of a property of `root`, for an object
 *   (`root.prop`) or for the items of an array (`root[].prop`).
 * @param {string} name
 * @param {string} root
 * @returns {boolean}
 */
const isPropertyOf = (name, root) => {
  return name.startsWith(`${root}.`) || name.startsWith(`${root}[].`);
};

export default isPropertyOf;
