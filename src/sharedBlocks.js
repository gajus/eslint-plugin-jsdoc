import getFileKey from './utils/getFileKey.js';
import {
  getJSDocComment,
  parseComment,
} from '@es-joy/jsdoccomment';

/**
 * A node as parsed; TypeScript's (and Babel's) may have decorators.
 * @typedef {import('eslint').Rule.Node & {
 *   declaration?: {decorators?: object[]}|null,
 *   decorators?: object[],
 *   parent?: {decorators?: object[]}|null,
 *   range: [number, number]
 * }} ParsedNode
 */

/**
 * @typedef {[
 *   import('eslint').Rule.Node,
 *   import('estree').Comment
 * ][]} CommentedNodes
 */

/**
 * What the rules share about a file: found once, by the first rule needing it.
 * @type {WeakMap<object, {
 *   blocks?: import('estree').Comment[],
 *   byNode: Map<string, Map<object, import('estree').Comment>>,
 *   nodes: Map<string, CommentedNodes>
 * }>}
 */
const files = new WeakMap();

/** @type {WeakMap<object, Set<string>>} */
const commentedTypes = new WeakMap();

/**
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {{
 *   blocks?: import('estree').Comment[],
 *   byNode: Map<string, Map<object, import('estree').Comment>>,
 *   nodes: Map<string, CommentedNodes>
 * }}
 */
const getFile = (sourceCode) => {
  let file = files.get(getFileKey(sourceCode));
  if (!file) {
    file = {
      byNode: new Map(),
      nodes: new Map(),
    };
    files.set(getFileKey(sourceCode), file);
  }

  return file;
};

/**
 * With the text of the comment, as Oxlint uses the comment objects of a file
 *   again for the next one.
 * @type {WeakMap<object, {
 *   block: import('@es-joy/jsdoccomment').JsdocBlockWithInline,
 *   value: string
 * }>}
 */
const parsedBlocks = new WeakMap();

/**
 * The parsed block, shared by the rules: it is read-only until
 *   `releaseParsedBlock` gives it away.
 * @param {import('estree').Comment} comment
 * @returns {import('@es-joy/jsdoccomment').JsdocBlockWithInline}
 */
const getParsedBlock = (comment) => {
  const {
    value,
  } = comment;
  const parsed = parsedBlocks.get(comment);
  if (parsed?.value === value) {
    return parsed.block;
  }

  const block = parseComment(comment, '');
  parsedBlocks.set(comment, {
    block,
    value,
  });

  return block;
};

/**
 * The `meta` of the rules which share the parsed blocks.
 * @type {WeakSet<object>}
 */
const sharingMetas = new WeakSet();

/**
 * Only the rules of this plugin share the parsed blocks (and the `Utils`): one
 *   made elsewhere with `iterateJsdoc` may change them, so it gets its own.
 * @param {import('eslint').Rule.RuleModule[]} rules
 * @returns {void}
 */
const shareBlocks = (rules) => {
  for (const {
    meta,
  } of rules) {
    sharingMetas.add(/** @type {object} */ (meta));
  }
};

/**
 * @param {{meta: object}} ruleConfig
 * @returns {boolean}
 */
const sharesBlocks = ({
  meta,
}) => {
  return sharingMetas.has(meta);
};

/**
 * Called before a rule changes its block (a fix or a suggestion): the block is
 *   then that rule's own, and the next rule parses the comment again.
 * @param {object} comment
 * @returns {void}
 */
const releaseParsedBlock = (comment) => {
  parsedBlocks.delete(comment);
};

/**
 * Whether other rules may still get this parsed block.
 * @param {object} comment
 * @param {object} block
 * @returns {boolean}
 */
const isSharedBlock = (comment, block) => {
  return parsedBlocks.get(comment)?.block === block;
};

/**
 * The JSDoc blocks of a file, in order (none in a language such as Markdown,
 *   whose `SourceCode` has no `getAllComments`).
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {import('estree').Comment[]}
 */
const getJsdocBlocks = (sourceCode) => {
  const file = getFile(sourceCode);
  file.blocks ??= /** @type {import('estree').Comment[]} */ (
    sourceCode.getAllComments?.() ?? []
  ).filter((comment) => {
    // The type and the value of `#* A comment` are the same in YAML and TOML
    return comment.type === 'Block' && (/^\/\*\*\s/v).test(
      sourceCode.getText(/** @type {import('estree').Node} */ (/** @type {unknown} */ (comment))),
    );
  });

  return file.blocks;
};

// Where `getReducedASTNode` stops climbing from a function to the node its
//   comment is on; a JSX attribute's container is climbed through
const climbStops = new Set([
  'ArrayExpression',
  'BlockStatement',
  'ClassBody',
  'StaticBlock',
  'TemplateLiteral',
  'TSModuleBlock',
]);

/**
 * Where a node after a block may start: from the end of the block to the end
 *   of the first token after it (after other comments and `(` too).
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {{ends: number[], starts: number[]}} The ends are exclusive
 */
const getPlacesAfterBlocks = (sourceCode) => {
  /** @type {number[]} */
  const starts = [];
  /** @type {number[]} */
  const ends = [];
  for (const block of getJsdocBlocks(sourceCode)) {
    const start = /** @type {[number, number]} */ (block.range)[1];
    if (start < (ends.at(-1) ?? 0)) {
      continue;
    }

    let token = sourceCode.getTokenAfter(block, {
      includeComments: true,
    });
    while (token && (
      token.type === 'Block' || token.type === 'Line' ||
      token.type === 'Punctuator' && token.value === '('
    )) {
      token = sourceCode.getTokenAfter(token, {
        includeComments: true,
      });
    }

    if (token) {
      starts.push(start);
      ends.push(/** @type {[number, number]} */ (token.range)[1]);
    }
  }

  return {
    ends,
    starts,
  };
};

/**
 * The index of the first place ending after a position.
 * @param {number[]} ends
 * @param {number} position
 * @returns {number}
 */
const getPlaceEndingAfter = (ends, position) => {
  let high = ends.length;
  let low = 0;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (ends[middle] > position) {
      high = middle;
    } else {
      low = middle + 1;
    }
  }

  return low;
};

/**
 * The keys of a node whose type the parser gives no visitor keys for, as
 *   ESLint finds them (`getKeys` of `eslint-visitor-keys`)
 * @param {object} node
 * @returns {string[]}
 */
const getFallbackKeys = (node) => {
  return Object.keys(node).filter((key) => {
    return key !== 'parent' && key !== 'leadingComments' &&
      key !== 'trailingComments' && !key.startsWith('_');
  });
};

/**
 * The nodes in a node, in the order ESLint visits them.
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('eslint').Rule.Node} node
 * @returns {import('eslint').Rule.Node[]}
 */
const getChildren = ({
  visitorKeys,
}, node) => {
  /** @type {import('eslint').Rule.Node[]} */
  const children = [];
  for (const visitorKey of visitorKeys[node.type] ?? getFallbackKeys(node)) {
    const value = /** @type {Record<string, unknown>} */ (
      /** @type {unknown} */ (node)
    )[visitorKey];
    for (const child of Array.isArray(value) ? value : [
      value,
    ]) {
      if (child && typeof child.type === 'string') {
        children.push(child);
      }
    }
  }

  return children;
};

/**
 * @param {ParsedNode|null|undefined} node
 * @returns {boolean}
 */
const hasDecorators = (node) => {
  return Boolean(node?.decorators?.length);
};

/**
 * The nodes with a JSDoc block, in ESLint's order. A block documents the node
 *   right after it, or a function within that node, so only the nodes there
 *   are looked up, and a subtree without any block is not entered.
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('./iterateJsdoc.js').Settings} settings
 * @returns {CommentedNodes}
 */
const findNodes = (sourceCode, settings) => {
  /** @type {CommentedNodes} */
  const list = [];
  const {
    ends,
    starts,
  } = getPlacesAfterBlocks(sourceCode);
  if (!starts.length) {
    return list;
  }

  const program = /** @type {ParsedNode} */ (
    /** @type {unknown} */ (sourceCode.ast)
  );

  // A stack, not a recursion, so that a deep AST cannot overflow the call
  //   stack, with whether a function in the node may have the comment of a node
  //   around it
  /** @type {[ParsedNode, boolean][]} */
  const stack = [
    [
      program, false,
    ],
  ];
  while (stack.length) {
    const [
      node,
      isWithin,
    ] = /** @type {[ParsedNode, boolean]} */ (stack.pop());
    const {
      range: [
        start,
        end,
      ],
      type,
    } = node;
    const place = getPlaceEndingAfter(ends, start);
    // The block of a decorated node may come before or after its decorators
    const isAfterBlock = starts[place] <= start || hasDecorators(node) ||
      hasDecorators(/** @type {ParsedNode} */ (node.declaration));
    const mayInherit = isWithin && !climbStops.has(type);
    if (node !== program) {
      if (!mayInherit && !isAfterBlock && !(starts[place] < end)) {
        continue;
      }

      if (mayInherit || isAfterBlock || hasDecorators(/** @type {ParsedNode} */ (node.parent))) {
        const comment = /** @type {import('estree').Comment|null} */ (
          getJSDocComment(sourceCode, node, settings)
        );
        if (comment) {
          list.push([
            node, comment,
          ]);
        }
      }
    }

    // Last first, so that they come out in ESLint's order
    const children = /** @type {ParsedNode[]} */ (getChildren(sourceCode, node));
    for (let idx = children.length - 1; idx >= 0; idx--) {
      stack.push([
        children[idx], node !== program && (mayInherit || isAfterBlock),
      ]);
    }
  }

  return list;
};

/**
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('./iterateJsdoc.js').Settings} settings
 * @returns {CommentedNodes}
 */
const getCommentedNodes = (sourceCode, settings) => {
  const file = getFile(sourceCode);
  const key = `${settings.minLines} ${settings.maxLines} ${settings.skipInvokedExpressionsForCommentFinding}`;
  let nodes = file.nodes.get(key);
  if (!nodes) {
    nodes = findNodes(sourceCode, settings);
    file.nodes.set(key, nodes);
  }

  return nodes;
};

/**
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('./iterateJsdoc.js').Settings} settings
 * @returns {Map<object, import('estree').Comment>}
 */
const getCommentByNode = (sourceCode, settings) => {
  const file = getFile(sourceCode);
  const key = `${settings.minLines} ${settings.maxLines} ${settings.skipInvokedExpressionsForCommentFinding}`;
  let map = file.byNode.get(key);
  if (!map) {
    map = new Map(getCommentedNodes(sourceCode, settings));
    file.byNode.set(key, map);
  }

  return map;
};

/**
 * The types of the nodes with a JSDoc block.
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('./iterateJsdoc.js').Settings} settings
 * @returns {Set<string>}
 */
const getCommentedTypes = (sourceCode, settings) => {
  const nodes = getCommentedNodes(sourceCode, settings);
  let types = commentedTypes.get(nodes);
  if (!types) {
    types = new Set(nodes.map(([
      {
        type,
      },
    ]) => {
      return type;
    }));
    commentedTypes.set(nodes, types);
  }

  return types;
};

export {
  getChildren,
  getCommentByNode,
  getCommentedNodes,
  getCommentedTypes,
  getJsdocBlocks,
  getParsedBlock,
  isSharedBlock,
  releaseParsedBlock,
  shareBlocks,
  sharesBlocks,
};
