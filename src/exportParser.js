import {
  findJSDocComment,
} from '@es-joy/jsdoccomment';
import debugModule from 'debug';

const debug = debugModule('requireExportJsdoc');

/**
 * @typedef {{
 *   value: string
 * }} ValueObject
 */

/**
 * @typedef {{
 *   type?: string,
 *   value?: ValueObject|import('eslint').Rule.Node|import('@typescript-eslint/types').TSESTree.Node,
 *   props: {
 *     [key: string]: CreatedNode|null,
 *   },
 *   special?: true,
 *   globalVars?: CreatedNode,
 *   exported?: boolean
 * }} CreatedNode
 */

/**
 * @returns {CreatedNode}
 */
const createNode = function () {
  return {
    // Without a prototype, so that names from the code such as `__proto__`
    //   or `toString` are not found on `Object.prototype`
    props: Object.create(null),
  };
};

/**
 * @param {CreatedNode|null} symbol
 * @returns {string|null}
 */
const getSymbolValue = function (symbol) {
  /* c8 ignore next 3 */
  if (!symbol) {
    return null;
  }

  /* c8 ignore else */
  if (symbol.type === 'literal') {
    return /** @type {ValueObject} */ (symbol.value).value;
  }
  /* c8 ignore next 2 */
  // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
  return null;
};

/**
 *
 * @param {import('estree').Identifier} node
 * @param {CreatedNode} globals
 * @param {CreatedNode} scope
 * @param {SymbolOptions} opts
 * @returns {CreatedNode|null}
 */
const getIdentifier = function (node, globals, scope, opts) {
  if (opts.simpleIdentifier) {
    // Type is Identier for noncomputed properties
    const identifierLiteral = createNode();
    identifierLiteral.type = 'literal';
    identifierLiteral.value = {
      value: node.name,
    };

    return identifierLiteral;
  }

  /* c8 ignore next */
  const block = scope || globals;

  // As scopes are not currently supported, they are not traversed upwards recursively
  if (block.props[node.name]) {
    return block.props[node.name];
  }

  // Seems this will only be entered once scopes added and entered
  /* c8 ignore next 3 */
  if (globals.props[node.name]) {
    return globals.props[node.name];
  }

  return null;
};

/**
 * @callback CreateSymbol
 * @param {import('eslint').Rule.Node|null} node
 * @param {CreatedNode} globals
 * @param {import('eslint').Rule.Node|import('@typescript-eslint/types').TSESTree.Node|null} value
 * @param {CreatedNode} [scope]
 * @param {boolean|SymbolOptions} [isGlobal]
 * @returns {CreatedNode|null}
 */

/** @type {CreateSymbol} */
let createSymbol; // eslint-disable-line prefer-const

/**
 * @typedef {{
 *   simpleIdentifier?: boolean
 * }} SymbolOptions
 */

/**
 * Adds a member of a class or object to its symbol. An earlier member is kept,
 *   under a name which no code can use, when this one has the same name (as a
 *   static and an instance method, or a getter and its setter) or when the
 *   names of both are not known (computed keys).
 * @param {CreatedNode} symbol
 * @param {import('estree').Property['key']|import('estree').PrivateIdentifier} key
 * @param {number} index The position of the member
 * @param {CreatedNode} value
 * @returns {void}
 */
const addMember = (symbol, key, index, value) => {
  const name = String(
    key.type === 'Literal' ?
      key.value :
      /** @type {import('estree').Identifier} */ (key).name,
  );
  if (symbol.props[name]) {
    symbol.props[`\0${index}`] = symbol.props[name];
  }

  symbol.props[name] = value;
};

/**
 *
 * @param {import('eslint').Rule.Node|import('@typescript-eslint/types').TSESTree.Node} node
 * @param {CreatedNode} globals
 * @param {CreatedNode} scope
 * @param {SymbolOptions} [opt]
 * @returns {CreatedNode|null}
 */
const getSymbol = function (node, globals, scope, opt) {
  const opts = opt || {};
  /* c8 ignore next */
  switch (node.type) {
    /* c8 ignore next 4 -- No longer needed? */
    case 'ArrowFunctionExpression':

    // Fallthrough
    case 'ClassDeclaration':

    case 'FunctionDeclaration':

    case 'FunctionExpression':
    case 'TSEnumDeclaration':
    case 'TSInterfaceDeclaration':
    case 'TSTypeAliasDeclaration': {
      const val = createNode();
      val.props.prototype = createNode();
      val.props.prototype.type = 'object';
      val.type = 'object';
      val.value = node;

      return val;
    }

    case 'AssignmentExpression': {
      return createSymbol(
      /** @type {import('eslint').Rule.Node} */
        (node.left),
        globals,
        /** @type {import('eslint').Rule.Node} */
        (node.right),
        scope,
        opts,
      );
    }

    case 'ClassBody': {
      const val = createNode();
      for (const [
        index,
        method,
      ] of node.body.entries()) {
        // StaticBlock
        if (!('key' in method)) {
          continue;
        }

        const {
          key,
          value,
        } = /** @type {import('estree').MethodDefinition} */ (method);
        const member = createNode();
        member.type = 'object';
        member.value = /** @type {import('eslint').Rule.Node} */ (value);
        addMember(val, key, index, member);
      }

      val.type = 'object';
      val.value = node.parent;

      return val;
    }

    case 'ClassExpression': {
      return getSymbol(
      /** @type {import('eslint').Rule.Node} */
        (node.body),
        globals,
        scope,
        opts,
      );
    }

    case 'Identifier': {
      return getIdentifier(node, globals, scope, opts);
    }

    case 'Literal': {
      const val = createNode();
      val.type = 'literal';
      val.value = node;

      return val;
    }

    case 'MemberExpression': {
      const obj = getSymbol(
      /** @type {import('eslint').Rule.Node} */
        (node.object),
        globals,
        scope,
        opts,
      );
      const propertySymbol = getSymbol(
      /** @type {import('eslint').Rule.Node} */
        (node.property),
        globals,
        scope,
        {
          simpleIdentifier: !node.computed,
        },
      );
      const propertyValue = getSymbolValue(propertySymbol);

      /* c8 ignore else */
      if (obj && propertyValue && obj.props[propertyValue]) {
        const block = obj.props[propertyValue];

        return block;
      }
      /* c8 ignore next 11 */
      /*
    if (opts.createMissingProps && propertyValue) {
      obj.props[propertyValue] = createNode();

      return obj.props[propertyValue];
    }
    */
      // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
      debug(`MemberExpression: Missing property ${
      /** @type {import('estree').PrivateIdentifier} */ (node.property).name
      }`);
      /* c8 ignore next 2 */
      return null;
    }

    case 'ObjectExpression': {
      const val = createNode();
      val.type = 'object';
      for (const [
        index,
        prop,
      ] of node.properties.entries()) {
        if ([
        // @babel/eslint-parser
          'ExperimentalSpreadProperty',

          // typescript-eslint, espree, acorn, etc.
          'SpreadElement',
        ].includes(prop.type)) {
          continue;
        }

        const propVal = getSymbol(
        /** @type {import('eslint').Rule.Node} */ (
          /** @type {import('estree').Property} */
            (prop).value
          ),
          globals,
          scope,
          opts,
        );
        /* c8 ignore next 8 */
        if (propVal) {
          addMember(val, /** @type {import('estree').Property} */ (prop).key, index, propVal);
        }
      }

      return val;
    }
  }
  /* c8 ignore next 2 */
  // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
  return null;
};

/**
 *
 * @param {CreatedNode} block
 * @param {string} name
 * @param {CreatedNode|null} value
 * @param {CreatedNode} globals
 * @param {boolean|SymbolOptions|undefined} isGlobal
 * @returns {void}
 */
const createBlockSymbol = function (block, name, value, globals, isGlobal) {
  block.props[name] = value;
  if (isGlobal && globals.props.window && globals.props.window.special) {
    globals.props.window.props[name] = value;
  }
};

createSymbol = function (node, globals, value, scope, isGlobal) {
  const block = scope || globals;
  /* c8 ignore next 3 */
  if (!node) {
    return null;
  }

  let symbol;
  switch (node.type) {
    case 'ClassDeclaration':
      /* c8 ignore next */
      // @ts-expect-error TS OK
      // Fall through
    case 'FunctionDeclaration': case 'TSEnumDeclaration':
      /* c8 ignore next */
      // @ts-expect-error TS OK
      // Fall through
    case 'TSInterfaceDeclaration': case 'TSTypeAliasDeclaration': {
      const nde = /** @type {import('estree').ClassDeclaration} */ (node);
      /* c8 ignore else */
      if (nde.id && nde.id.type === 'Identifier') {
        return createSymbol(
        /** @type {import('eslint').Rule.Node} */ (nde.id),
          globals,
          node,
          globals,
        );
      }
      /* c8 ignore next 3 */
      // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
      break;
    }

    case 'Identifier': {
      const nde = /** @type {import('estree').Identifier} */ (node);
      if (value) {
        const valueSymbol = getSymbol(value, globals, block);
        /* c8 ignore else */
        if (valueSymbol) {
          createBlockSymbol(block, nde.name, valueSymbol, globals, isGlobal);

          return block.props[nde.name];
        }
        /* c8 ignore next 2 */
        // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
        debug('Identifier: Missing value symbol for %s', nde.name);
      } else {
        createBlockSymbol(block, nde.name, createNode(), globals, isGlobal);

        return block.props[nde.name];
      }
      /* c8 ignore next 3 */
      // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
      break;
    }

    case 'MemberExpression': {
      const nde = /** @type {import('estree').MemberExpression} */ (node);
      symbol = getSymbol(
      /** @type {import('eslint').Rule.Node} */ (nde.object), globals, block,
      );

      const propertySymbol = getSymbol(
      /** @type {import('eslint').Rule.Node} */ (nde.property),
        globals,
        block,
        {
          simpleIdentifier: !nde.computed,
        },
      );
      const propertyValue = getSymbolValue(propertySymbol);
      if (symbol && propertyValue) {
        createBlockSymbol(symbol, propertyValue, getSymbol(
        /** @type {import('eslint').Rule.Node} */
          (value), globals, block,
        ), globals, isGlobal);
        return symbol.props[propertyValue];
      }

      debug(
        'MemberExpression: Missing symbol: %s',
        /** @type {import('estree').Identifier} */ (
          nde.property
        ).name,
      );
      break;
    }
  }

  return null;
};

/**
 * Creates variables from variable definitions
 * @param {import('eslint').Rule.Node} node
 * @param {CreatedNode} globals
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opts
 * @returns {void}
 */
const initVariables = function (node, globals, opts) {
  switch (node.type) {
    case 'ExportNamedDeclaration': {
      if (node.declaration) {
        initVariables(
        /** @type {import('eslint').Rule.Node} */
          (node.declaration),
          globals,
          opts,
        );
      }

      break;
    }

    case 'ExpressionStatement': {
      initVariables(
      /** @type {import('eslint').Rule.Node} */
        (node.expression),
        globals,
        opts,
      );
      break;
    }

    case 'Program': {
      for (const childNode of node.body) {
        initVariables(
        /** @type {import('eslint').Rule.Node} */
          (childNode),
          globals,
          opts,
        );
      }

      break;
    }

    case 'VariableDeclaration': {
      for (const declaration of node.declarations) {
      // let and const
        const symbol = createSymbol(
        /** @type {import('eslint').Rule.Node} */
          (declaration.id),
          globals,
          null,
          globals,
        );
        if (opts.initWindow && node.kind === 'var' && globals.props.window) {
        // If var, also add to window
          globals.props.window.props[
          /** @type {import('estree').Identifier} */
            (declaration.id).name
          ] = symbol;
        }
      }

      break;
    }
  }
};

/**
 * @param {import('estree').Node} node
 * @returns {boolean}
 */
const isModuleExports = (node) => {
  return node.type === 'MemberExpression' &&
    node.object.type === 'Identifier' && node.object.name === 'module' &&
    node.property.type === 'Identifier' && node.property.name === 'exports';
};

/**
 * Whether a top-level statement exports names which may be declared later in
 * the file: `export {foo}`, `export default foo`, `export default {foo}`,
 * `module.exports = {foo}`,
 * `module.exports.foo = foo` or `exports.foo = foo`
 * @param {import('estree').Node} node
 * @returns {boolean}
 */
const isExportOfNames = (node) => {
  switch (node.type) {
    case 'ExportDefaultDeclaration':
      // `export default foo` or `export default {foo, bar}`
      return node.declaration.type === 'Identifier' ||
        node.declaration.type === 'ObjectExpression';
    case 'ExportNamedDeclaration':
      return !node.declaration;
    case 'ExpressionStatement': {
      if (node.expression.type !== 'AssignmentExpression') {
        return false;
      }

      const {
        left,
      } = node.expression;

      return isModuleExports(left) || left.type === 'MemberExpression' && (
        isModuleExports(left.object) ||
        left.object.type === 'Identifier' && left.object.name === 'exports'
      );
    }

    case /** @type {string} */ ('TSExportAssignment'): {
      // `export = foo` or `export = {foo, bar}`
      const {
        expression,
      } = /** @type {import('@typescript-eslint/types').TSESTree.TSExportAssignment} */ (
        /** @type {unknown} */ (node)
      );
      return expression.type === 'Identifier' ||
        expression.type === 'ObjectExpression';
    }

    default:
      return false;
  }
};

/**
 * The value which `export default` or `export =` (TypeScript) exports
 * @param {{type: string, declaration?: unknown, expression?: unknown}} node
 * @returns {unknown}
 */
const getExportedValue = (node) => {
  return node.type === 'TSExportAssignment' ? node.expression : node.declaration;
};

/**
 * Populates variable maps using AST
 * @param {import('eslint').Rule.Node|import('@typescript-eslint/types').TSESTree.Node} node
 * @param {CreatedNode} globals
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opt
 * @param {true} [isExport]
 * @returns {boolean}
 */
const mapVariables = function (node, globals, opt, isExport) {
  /* c8 ignore next */
  const opts = opt || {};
  /* c8 ignore next */
  switch (node.type) {
    case 'AssignmentExpression': {
      createSymbol(
      /** @type {import('eslint').Rule.Node} */
        (node.left),
        globals,
        /** @type {import('eslint').Rule.Node} */
        (node.right),
      );
      break;
    }

    case 'ClassDeclaration': {
      createSymbol(
      /** @type {import('eslint').Rule.Node|null} */ (node.id),
        globals,
        /** @type {import('eslint').Rule.Node} */ (node.body),
        globals,
      );
      break;
    }

    // `export = foo` (TypeScript) exports as `export default foo` does
    case 'ExportDefaultDeclaration':
    case 'TSExportAssignment': {
      const declaration = getExportedValue(node);
      const symbol = createSymbol(
      /** @type {import('eslint').Rule.Node} */
        (declaration),
        globals,
        /** @type {import('eslint').Rule.Node} */
        (declaration),
      );
      if (symbol) {
        symbol.exported = true;
      } else {
        // Anonymous default export, e.g., `export default class {}` or
        //   `export default {}`; `default` cannot be a variable name
        const anonymousSymbol = getSymbol(
          /** @type {import('eslint').Rule.Node} */
          (declaration),
          globals,
          globals,
        );
        if (anonymousSymbol) {
          anonymousSymbol.exported = true;
          globals.props.default = anonymousSymbol;
        }
      }

      break;
    }

    case 'ExportNamedDeclaration': {
      if (node.declaration) {
        if (node.declaration.type === 'VariableDeclaration') {
          mapVariables(
          /** @type {import('eslint').Rule.Node} */
            (node.declaration),
            globals,
            opts,
            true,
          );
        } else {
          const symbol = createSymbol(
          /** @type {import('eslint').Rule.Node} */
            (node.declaration),
            globals,
            /** @type {import('eslint').Rule.Node} */
            (node.declaration),
          );
          /* c8 ignore next 3 */
          if (symbol) {
            symbol.exported = true;
          }
        }
      }

      for (const specifier of node.specifiers) {
        mapVariables(
        /** @type {import('eslint').Rule.Node} */
          (specifier),
          globals,
          opts,
        );
      }

      break;
    }

    case 'ExportSpecifier': {
      const symbol = getSymbol(
      /** @type {import('eslint').Rule.Node} */
        (node.local),
        globals,
        globals,
      );
      /* c8 ignore next 3 */
      if (symbol) {
        symbol.exported = true;
      }

      break;
    }

    case 'ExpressionStatement': {
      mapVariables(
      /** @type {import('eslint').Rule.Node} */
        (node.expression),
        globals,
        opts,
      );
      break;
    }

    case 'FunctionDeclaration':

    case 'TSTypeAliasDeclaration': {
    /* c8 ignore next 10 */
      if (/** @type {import('estree').Identifier} */ (node.id).type === 'Identifier') {
        createSymbol(
        /** @type {import('eslint').Rule.Node} */
          (node.id),
          globals,
          node,
          globals,
          true,
        );
      }

      break;
    }

    case 'Program': {
      if (opts.ancestorsOnly) {
        return false;
      }

      for (const childNode of node.body) {
        mapVariables(
        /** @type {import('eslint').Rule.Node} */
          (childNode),
          globals,
          opts,
        );
      }

      // Exports may name declarations which come later in the file, and a
      //   later declaration replaces the symbol which was marked as exported
      for (const childNode of node.body) {
        if (isExportOfNames(childNode)) {
          mapVariables(
          /** @type {import('eslint').Rule.Node} */
            (childNode),
            globals,
            opts,
          );
        }
      }

      break;
    }

    case 'VariableDeclaration': {
      for (const declaration of node.declarations) {
        const isGlobal = Boolean(opts.initWindow && node.kind === 'var' && globals.props.window);
        const symbol = createSymbol(
        /** @type {import('eslint').Rule.Node} */
          (declaration.id),
          globals,
          /** @type {import('eslint').Rule.Node} */
          (declaration.init),
          globals,
          isGlobal,
        );
        if (symbol && isExport) {
          symbol.exported = true;
        }
      }

      break;
    }

    default: {
    /* c8 ignore next */
      return false;
    }
  }

  return true;
};

const exportTypes = new Set([
  'ExportDefaultDeclaration', 'ExportNamedDeclaration',
]);
const ignorableNestedTypes = new Set([
  'ArrowFunctionExpression', 'FunctionDeclaration', 'FunctionExpression',
]);

/**
 * @param {import('eslint').Rule.Node} nde
 * @returns {import('eslint').Rule.Node|false}
 */
const getExportAncestor = function (nde) {
  /** @type {import('eslint').Rule.Node|null} */
  let node = nde;
  let idx = 0;
  const ignorableIfDeep = ignorableNestedTypes.has(nde?.type);
  while (node) {
    // Ignore functions nested more deeply than say `export default function () {}`
    if (idx >= 2 && ignorableIfDeep) {
      break;
    }

    // What is declared within the body of a function, method, or block is
    //   not exported along with it
    if (node.type === 'BlockStatement' || node.type === 'StaticBlock') {
      break;
    }

    if (exportTypes.has(node.type)) {
      return node;
    }

    node = node.parent;
    idx++;
  }

  return false;
};

const canBeExportedByAncestorType = new Set([
  'ClassProperty',
  'Method',
  'PropertyDefinition',
  'TSMethodSignature',
  'TSPropertySignature',
]);

const canExportChildrenType = new Set([
  'ClassBody',
  'ClassDeclaration',
  'ClassDefinition',
  'ClassExpression',
  'Program',
  'TSInterfaceBody',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
  'TSTypeLiteral',
  'TSTypeParameterInstantiation',
  'TSTypeReference',
]);

/**
 * @param {import('eslint').Rule.Node} nde
 * @returns {false|import('eslint').Rule.Node}
 */
const isExportByAncestor = function (nde) {
  if (!canBeExportedByAncestorType.has(nde.type)) {
    return false;
  }

  let node = nde.parent;
  while (node) {
    if (exportTypes.has(node.type)) {
      return node;
    }

    if (!canExportChildrenType.has(node.type)) {
      return false;
    }

    node = node.parent;
  }

  return false;
};

/**
 * Adds to `into` the value of every object, method or property definition
 *   reachable from `root` through `props` or `body` (each block walked once,
 *   with an explicit stack, so long or shared chains are linear and cannot
 *   overflow the call stack)
 * @param {unknown} root
 * @param {Set<unknown>} into
 * @returns {void}
 */
const collectFoundNodes = function (root, into) {
  const visited = new Set();
  const stack = [
    root,
  ];
  while (stack.length) {
    const blk = stack.pop();
    if (!blk || visited.has(blk) || typeof blk !== 'object') {
      continue;
    }

    visited.add(blk);
    if ('type' in blk && (blk.type === 'object' || blk.type === 'MethodDefinition' ||
      blk.type === 'PropertyDefinition' || blk.type === 'AccessorProperty')) {
      into.add(/** @type {{value?: unknown}} */ (blk).value);
    }

    const props = ('props' in blk && blk.props) || ('body' in blk && blk.body);
    for (const propval of Object.values(props || {})) {
      if (Array.isArray(propval)) {
        for (const val of propval) {
          stack.push(val);
        }
      } else {
        stack.push(propval);
      }
    }
  }
};

/** @type {WeakMap<object, {esm: Set<unknown>, moduleExports: Set<unknown>, window: Set<unknown>}>} */
const foundNodesCache = new WeakMap();

/**
 *
 * @param {import('eslint').Rule.Node} node
 * @param {CreatedNode} globals
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opt
 * @returns {boolean}
 */
const isNodeExported = function (node, globals, opt) {
  let found = foundNodesCache.get(globals);
  if (!found) {
    found = {
      esm: new Set(),
      moduleExports: new Set(),
      window: new Set(),
    };
    const moduleExports = globals.props.module?.props?.exports;
    if (moduleExports) {
      collectFoundNodes(moduleExports, found.moduleExports);
    }

    if (globals.props.window) {
      collectFoundNodes(globals.props.window, found.window);
    }

    for (const propval of Object.values(globals.props)) {
      const pval = /** @type {CreatedNode} */ (propval);
      if (pval.exported) {
        found.esm.add(pval.value);
        collectFoundNodes(pval.value, found.esm);
        collectFoundNodes(pval, found.esm);
      }
    }

    foundNodesCache.set(globals, found);
  }

  if (
    opt.initModuleExports && globals.props.module?.props?.exports && found.moduleExports.has(node)
  ) {
    return true;
  }

  if (opt.initWindow && globals.props.window && found.window.has(node)) {
    return true;
  }

  if (opt.esm && found.esm.has(node)) {
    return true;
  }

  return false;
};

/**
 *
 * @param {import('eslint').Rule.Node} node
 * @param {CreatedNode} globalVars
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opts
 * @returns {boolean}
 */
const parseRecursive = function (node, globalVars, opts) {
  // Iterate from top using recursion - stop at first processed node from top
  if (node.parent && parseRecursive(node.parent, globalVars, opts)) {
    return true;
  }

  return mapVariables(node, globalVars, opts);
};

/**
 *
 * @param {import('eslint').Rule.Node} ast
 * @param {import('eslint').Rule.Node} node
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opt
 * @returns {CreatedNode}
 */
const parseUncached = function (ast, node, opt) {
  /* c8 ignore next 6 */
  const opts = opt || {
    ancestorsOnly: false,
    esm: true,
    initModuleExports: true,
    initWindow: true,
  };

  const globalVars = createNode();
  if (opts.initModuleExports) {
    globalVars.props.module = createNode();
    globalVars.props.module.props.exports = createNode();
    globalVars.props.exports = globalVars.props.module.props.exports;
  }

  if (opts.initWindow) {
    globalVars.props.window = createNode();
    globalVars.props.window.special = true;
  }

  if (opts.ancestorsOnly) {
    parseRecursive(node, globalVars, opts);
  } else {
    initVariables(ast, globalVars, opts);
    mapVariables(ast, globalVars, opts);
  }

  return {
    globalVars,
    props: {},
  };
};

/**
 * The symbol tables of each AST (for each set of options), as they do not
 *   depend on the node asked about unless `ancestorsOnly` is set
 * @type {WeakMap<object, Map<string, CreatedNode>>}
 */
const parseCache = new WeakMap();

/**
 * @param {import('eslint').Rule.Node} ast
 * @param {import('eslint').Rule.Node} node
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opt
 * @returns {CreatedNode}
 */
const parse = function (ast, node, opt) {
  if (opt && !opt.ancestorsOnly) {
    const key = JSON.stringify(opt);
    let byOpts = parseCache.get(ast);
    if (!byOpts) {
      byOpts = new Map();
      parseCache.set(ast, byOpts);
    }

    if (!byOpts.has(key)) {
      byOpts.set(key, parseUncached(ast, node, opt));
    }

    return /** @type {CreatedNode} */ (byOpts.get(key));
  }

  return parseUncached(ast, node, opt);
};

const accessibilityNodes = new Set([
  'MethodDefinition',
  'PropertyDefinition',
]);

/**
 *
 * @param {import('eslint').Rule.Node} node
 * @returns {boolean}
 */
const isPrivate = (node) => {
  return accessibilityNodes.has(node.type) &&
    (
      'accessibility' in node &&
      node.accessibility !== 'public' && node.accessibility !== undefined
    ) ||
  'key' in node &&
    node.key.type === 'PrivateIdentifier';
};

/**
 * Whether `node` is in an ambient namespace (`declare namespace`, or a
 *   namespace within one), whose members are exported with or without `export`
 * @param {import('eslint').Rule.Node} node
 * @returns {boolean}
 */
const isInAmbientNamespace = (node) => {
  for (
    let nde = /** @type {import('eslint').Rule.Node|null} */ (node);
    nde;
    nde = nde.parent
  ) {
    if (
      nde.type === /** @type {string} */ ('TSModuleDeclaration') &&
      /** @type {{declare?: boolean}} */ (nde).declare
    ) {
      return true;
    }
  }

  return false;
};

/**
 * Whether a statement of the file exports the namespace by its name:
 *   `export {Quux}`, `export {Quux as Q}`, `export = Quux` or
 *   `export default Quux`.
 * @param {import('eslint').Rule.Node} moduleDeclaration
 * @returns {boolean}
 */
const isExportedByName = (moduleDeclaration) => {
  const {
    parent,
  } = /** @type {import('@typescript-eslint/types').TSESTree.TSModuleDeclaration} */ (
    /** @type {unknown} */ (moduleDeclaration)
  );
  if (parent.type !== 'Program') {
    return false;
  }

  // `namespace Quux.Corge {}` is exported along with `Quux`
  let id = /** @type {import('@typescript-eslint/types').TSESTree.EntityName} */ (
    /** @type {import('@typescript-eslint/types').TSESTree.TSModuleDeclaration} */ (
      /** @type {unknown} */ (moduleDeclaration)
    ).id
  );
  while (id.type === 'TSQualifiedName') {
    id = id.left;
  }

  const {
    name,
  } = /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (id);

  return parent.body.some((statement) => {
    switch (statement.type) {
      case 'ExportDefaultDeclaration':
        return /** @type {{name?: string}} */ (statement.declaration).name === name;
      case 'ExportNamedDeclaration':
        // Not `export {Quux} from 'quux'`, the `Quux` of another module
        return !statement.source && statement.specifiers.some(({
          local,
        }) => {
          return /** @type {{name?: string}} */ (local).name === name;
        });
      case 'TSExportAssignment':
        return /** @type {{name?: string}} */ (statement.expression).name === name;
      default:
        return false;
    }
  });
};

/**
 * Whether an ESM export makes `node` public: its own export (as for
 *   `export declare function` or an exported overload, which the variable map
 *   of `parse` does not know), and, inside a TypeScript namespace, the export
 *   of each namespace around it (or a `declare module 'x'` around it).
 *   `undefined` when no export is found around `node`.
 * @param {import('eslint').Rule.Node} node
 * @returns {boolean|undefined}
 */
const isPublicByExport = (node) => {
  /** @type {import('eslint').Rule.Node} */
  let declaration = node;
  let exportNode = getExportAncestor(declaration);
  if (!exportNode) {
    // A member of a `declare namespace` is exported without `export`, so the
    //   outermost namespace decides, also when it is exported by its name
    if (!isInAmbientNamespace(node)) {
      return undefined;
    }

    let outer = node;
    for (let nde = node.parent; nde; nde = nde.parent) {
      if (nde.type === /** @type {string} */ ('TSModuleDeclaration')) {
        outer = nde;
      }
    }

    // Exported to the importers of the `declare module 'x'`
    if (/** @type {import('eslint').Rule.Node & {id: {type: string}}} */ (outer).id.type === 'Literal') {
      return true;
    }

    return Boolean(getExportAncestor(outer)) || isExportedByName(outer);
  }

  while (exportNode) {
    // Not exported from the namespace it is in (unless it is ambient, as in
    //   the `export declare namespace` which `tsc` writes in `.d.ts` files)
    for (
      let nde = /** @type {import('eslint').Rule.Node} */ (declaration.parent);
      nde !== exportNode;
      nde = /** @type {import('eslint').Rule.Node} */ (nde.parent)
    ) {
      if (nde.type === /** @type {string} */ ('TSModuleBlock') && !isInAmbientNamespace(nde)) {
        return false;
      }
    }

    const {
      parent,
    } = /** @type {{parent: {type: string, parent: import('eslint').Rule.Node}}} */ (exportNode);
    if (parent.type !== 'TSModuleBlock') {
      return true;
    }

    const moduleDeclaration = /** @type {import('eslint').Rule.Node & {id: {type: string}}} */ (
      parent.parent
    );

    // Exported to the importers of the `declare module 'x'`
    if (moduleDeclaration.id.type === 'Literal') {
      return true;
    }

    declaration = moduleDeclaration;
    exportNode = getExportAncestor(declaration);
  }

  // A namespace around it has no `export`, but a statement may export it
  return isExportedByName(declaration);
};

/**
 *
 * @param {import('eslint').Rule.Node} node
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('./rules/requireJsdoc.js').RequireJsdocOpts} opt
 * @param {import('./iterateJsdoc.js').Settings} settings
 * @returns {boolean}
 */
const isUncommentedExport = function (node, sourceCode, opt, settings) {
  // console.log({node});
  // Optimize with ancestor check for esm
  if (opt.esm) {
    if (isPrivate(node) ||
      node.parent && isPrivate(node.parent)) {
      return false;
    }

    // Exported from a TypeScript namespace which is not exported itself
    if (isPublicByExport(node) === false) {
      return false;
    }

    const exportNode = getExportAncestor(node);

    // Is export node comment
    if (exportNode && !findJSDocComment(exportNode, sourceCode, settings)) {
      return true;
    }

    /**
     * Some typescript types are not in variable map, but inherit exported (interface property and method)
     */
    if (
      isExportByAncestor(node) &&
      !findJSDocComment(node, sourceCode, settings)
    ) {
      return true;
    }
  }

  const ast = /** @type {unknown} */ (sourceCode.ast);

  const parseResult = parse(
    /** @type {import('eslint').Rule.Node} */
    (ast),
    node,
    opt,
  );

  return isNodeExported(
    node, /** @type {CreatedNode} */ (parseResult.globalVars), opt,
  );
};

/**
 * Normalizes the `publicOnly` option of the rules which support it.
 * @param {boolean|{[key: string]: boolean|undefined}} publicOnly
 * @returns {import('./rules/requireJsdoc.js').RequireJsdocOpts}
 */
const getPublicOnlyOptions = (publicOnly) => {
  const opts = typeof publicOnly === 'object' ? publicOnly : {};
  return {
    ancestorsOnly: Boolean(opts.ancestorsOnly ?? false),
    esm: Boolean(opts.esm ?? true),
    initModuleExports: Boolean(opts.cjs ?? true),
    initWindow: Boolean(opts.window ?? false),
  };
};

/**
 * Whether a rule with a `publicOnly` option should skip `node` because it is
 * not exported.
 * @param {boolean|{[key: string]: boolean|undefined}} publicOnly
 * @param {import('eslint').Rule.Node|null} node
 * @param {import('eslint').SourceCode} sourceCode
 * @param {import('./iterateJsdoc.js').Settings} settings
 * @returns {boolean}
 */
const isSkippedAsNotPublic = (publicOnly, node, sourceCode, settings) => {
  if (!publicOnly || !node) {
    return false;
  }

  // With `contexts: ['any']`, a comment may come with the export itself
  //   (`export class A {}`), which is public
  if (exportTypes.has(node.type)) {
    return false;
  }

  const opt = getPublicOnlyOptions(publicOnly);

  // The block of an export is that of the exported node, so the export
  //   counts even though it has a comment
  if (opt.esm && !isPrivate(node) && !(node.parent && isPrivate(node.parent))) {
    const isPublic = isPublicByExport(node);
    if (isPublic !== undefined) {
      return !isPublic;
    }
  }

  return !isUncommentedExport(
    // A method, as its function (as with the default contexts), so that one
    //   of an exported class is public, unless it is private
    node.type === 'MethodDefinition' ? /** @type {import('eslint').Rule.Node} */ (node.value) : node,
    sourceCode,
    opt,
    settings,
  );
};

export default {
  getPublicOnlyOptions,
  isSkippedAsNotPublic,
  isUncommentedExport,
  parse,
};
