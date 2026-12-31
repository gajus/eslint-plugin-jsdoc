import iterateJsdoc from '../iterateJsdoc.js';

const defaultEmptyTags = new Set([
  'abstract', 'async', 'generator', 'global', 'hideconstructor',

  // jsdoc doesn't use this form in its docs, but allow for compatibility with
  //  TypeScript which allows and Closure which requires
  'ignore',

  // jsdoc doesn't use but allow for TypeScript
  'inheritDoc', 'inner', 'instance',
  'internal',

  'overload',

  'override',
  'readonly',
]);

const emptyIfNotClosure = new Set([
  // Closure doesn't allow with this casing
  'inheritdoc', 'package', 'private', 'protected', 'public',

  'static',
]);

const emptyIfClosure = new Set([
  'interface',
]);

export default iterateJsdoc(({
  jsdoc,
  settings,
  utils,
}) => {
  const emptyTags = utils.filterTags(({
    tag: tagName,
  }) => {
    return defaultEmptyTags.has(tagName) ||
      utils.hasOptionTag(tagName) && jsdoc.tags.some(({
        tag,
      }) => {
        return tag === tagName;
      }) ||
      settings.mode === 'closure' && emptyIfClosure.has(tagName) ||
      settings.mode !== 'closure' && emptyIfNotClosure.has(tagName);
  });

  for (const [
    key,
    tag,
  ] of emptyTags.entries()) {
    const content = tag.name || tag.description || tag.type;
    if (content.trim() && (
      // Allow for JSDoc-block final asterisks
      key !== emptyTags.length - 1 || !(/^\s*\*+$/v).test(content)
    )) {
      const {
        tokens: {
          delimiter,
          description: lineDescription,
          end,
          lineEnd,
          name: lineName,
          postName,
          postType,
          start,
          type: lineType,
        },
      } = tag.source[0];
      const fix = () => {
        // By time of call in fixer, `tag` will have `line` added
        utils.setTag(
          /**
           * @type {import('comment-parser').Spec & {
           *   line: import('../iterateJsdoc.js').Integer
           * }}
           */ (tag),
          {
            delimiter,
            end,
            // The CR of a CRLF line, but none on the line of `*/`
            lineEnd,
            // Keep the space before `*/`, after the name or, with only a
            //   type, after the type
            postName: end ? postName || postType : '',
            start,
          },
        );
      };

      // Text which goes on below the line of the tag is often a misplaced
      //   description, so it is left for the user to move or remove
      const isMultiline = tag.source.slice(1).some(({
        tokens: {
          description,
          name,
          type,
        },
      }) => {
        return type || name || description.trim();
      });

      // TypeScript also reads a tag which follows on the same line (e.g.,
      //   `@readonly @type {string}`), so removing it could change the types
      const hasFollowingTag = (/(?:^|\s)@[a-z]/iv).test(
        lineType + postType + lineName + postName + lineDescription,
      );

      utils.reportJSDoc(
        `@${tag.tag} should be empty.`,
        tag,
        isMultiline || hasFollowingTag ? null : fix,
        true,
      );
    }
  }
}, {
  checkInternal: true,
  checkPrivate: true,
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description: 'Checks tags that are expected to be empty (e.g., `@abstract` or `@async`), reporting if they have content',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/empty-tags.md#repos-sticky-header',
    },
    fixable: 'code',
    schema: [
      {
        additionalProperties: false,
        properties: {
          tags: {
            description: `If you want additional tags to be checked for their descriptions, you may
add them within this option.

\`\`\`js
{
  'jsdoc/empty-tags': ['error', {tags: ['event']}]
}
\`\`\``,
            items: {
              type: 'string',
            },
            type: 'array',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
  reportPart: 'tag',
});
