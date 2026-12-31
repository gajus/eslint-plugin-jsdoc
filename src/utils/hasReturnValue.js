import getArgumentParams from './getArgumentParams.js';

/**
 * @typedef {import('estree').Node|
 *   import('@typescript-eslint/types').TSESTree.Node} ESTreeOrTypeScriptNode
 */

/**
 * Checks if a node is a promise but has no resolve value or an empty value.
 * An `undefined` resolve does not count.
 * @param {ESTreeOrTypeScriptNode|undefined|null} node
 * @returns {boolean|undefined|null}
 */
const isNewPromiseExpression = (node) => {
  return node && node.type === 'NewExpression' && node.callee.type === 'Identifier' &&
    node.callee.name === 'Promise';
};

/**
 * @param {ESTreeOrTypeScriptNode|null|undefined} node
 * @returns {boolean}
 */
const isVoidPromise = (node) => {
  return /** @type {import('@typescript-eslint/types').TSESTree.TSTypeReference} */ (node)?.typeArguments?.params?.[0]?.type === 'TSVoidKeyword'
    /* c8 ignore next 5 */
    // eslint-disable-next-line @stylistic/operator-linebreak -- c8
    || /** @type {import('@typescript-eslint/types').TSESTree.TSTypeReference} */ (
      node
    // @ts-expect-error Ok
    )?.typeParameters?.params?.[0]?.type === 'TSVoidKeyword';
};

const undefinedKeywords = new Set([
  'TSNeverKeyword', 'TSUndefinedKeyword', 'TSVoidKeyword',
]);

/**
 * Checks if the return type of a function signature declares a value.
 * @param {import('@typescript-eslint/types').TSESTree.TSDeclareFunction|
 *   import('@typescript-eslint/types').TSESTree.TSFunctionType|
 *   import('@typescript-eslint/types').TSESTree.TSMethodSignature} node
 * @param {PromiseFilter} [promFilter]
 * @returns {boolean}
 */
const hasDeclaredReturnValue = (node, promFilter) => {
  const typeAnnotation = node.returnType?.typeAnnotation;
  if (!typeAnnotation || undefinedKeywords.has(typeAnnotation.type)) {
    return false;
  }

  // An assertion function (`asserts x is T`) returns nothing
  if (typeAnnotation.type === 'TSTypePredicate' && typeAnnotation.asserts) {
    return false;
  }

  // Nor does a `Promise<void>`, unless any promise counts (as with
  //   `forceReturnsWithAsync`)
  if (
    typeAnnotation.type === 'TSTypeReference' &&
    typeAnnotation.typeName.type === 'Identifier' &&
    typeAnnotation.typeName.name === 'Promise' &&
    isVoidPromise(typeAnnotation)
  ) {
    return Boolean(promFilter?.(typeAnnotation));
  }

  return true;
};

/**
 * Checks if a node has a return statement. Void return does not count.
 * @param {ESTreeOrTypeScriptNode|undefined|null} node
 * @param {boolean} [throwOnNullReturn]
 * @param {PromiseFilter} [promFilter]
 * @returns {boolean|undefined}
 */
// eslint-disable-next-line complexity
const hasReturnValue = (node, throwOnNullReturn, promFilter) => {
  if (!node) {
    return false;
  }

  switch (node.type) {
    case 'ArrowFunctionExpression':
    case 'FunctionDeclaration':
    case 'FunctionExpression': {
      // As for `return new Promise(...)`, let the caller decide on a
      //   `new Promise(...)` expression body, e.g., by its executor
      if (promFilter && 'expression' in node && node.expression && isNewPromiseExpression(node.body)) {
        return promFilter(node.body);
      }

      // A function with a declared return type returns what the type says, so
      //   nothing with `void`, even when it ends in `return f()`. Otherwise, a
      //   block body still needs to have a `return`.
      if ('returnType' in node && node.returnType) {
        const declaresValue = hasDeclaredReturnValue(
          /** @type {import('@typescript-eslint/types').TSESTree.TSDeclareFunction} */ (
            /** @type {unknown} */ (node)
          ),
          promFilter,
        );

        if (!declaresValue || 'expression' in node && node.expression) {
          return declaresValue;
        }
      }

      return 'expression' in node && node.expression && (!isNewPromiseExpression(
        node.body,
      ) || !isVoidPromise(node.body)) ||
      hasReturnValue(node.body, throwOnNullReturn, promFilter);
    }

    case 'BlockStatement': {
      return node.body.some((bodyNode) => {
        return bodyNode.type !== 'FunctionDeclaration' && hasReturnValue(bodyNode, throwOnNullReturn, promFilter);
      });
    }

    case 'DoWhileStatement':
    case 'ForInStatement':
    case 'ForOfStatement':

    case 'ForStatement':

    case 'LabeledStatement':
    case 'WhileStatement':
    case 'WithStatement': {
      return hasReturnValue(node.body, throwOnNullReturn, promFilter);
    }

    case 'IfStatement': {
      return hasReturnValue(node.consequent, throwOnNullReturn, promFilter) ||
      hasReturnValue(node.alternate, throwOnNullReturn, promFilter);
    }

    case 'MethodDefinition':
      return hasReturnValue(node.value, throwOnNullReturn, promFilter);
    case 'ReturnStatement': {
    // void return does not count.
      if (node.argument === null) {
        if (throwOnNullReturn) {
          throw new Error('Null return');
        }

        return false;
      }

      if (promFilter && isNewPromiseExpression(node.argument)) {
      // Let caller decide how to filter, but this is, at the least,
      //   a return of sorts and truthy
        return promFilter(node.argument);
      }

      return true;
    }

    case 'SwitchStatement': {
      return node.cases.some(
        (someCase) => {
          return someCase.consequent.some((nde) => {
            return hasReturnValue(nde, throwOnNullReturn, promFilter);
          });
        },
      );
    }

    case 'TryStatement': {
      return hasReturnValue(node.block, throwOnNullReturn, promFilter) ||
      hasReturnValue(node.handler && node.handler.body, throwOnNullReturn, promFilter) ||
      hasReturnValue(node.finalizer, throwOnNullReturn, promFilter);
    }

    case 'TSDeclareFunction':

    case 'TSFunctionType':

    case 'TSMethodSignature': {
      return hasDeclaredReturnValue(node, promFilter);
    }

    default: {
      return false;
    }
  }
};

/**
 * Checks if a statement in a `switch` case may `break` out of the `switch`
 * (a `break` in a nested loop, `switch` or function does not).
 * @param {ESTreeOrTypeScriptNode|null|undefined} node
 * @returns {boolean}
 */
const hasBreak = (node) => {
  if (!node) {
    return false;
  }

  switch (node.type) {
    case 'BlockStatement': {
      return node.body.some((nde) => {
        return hasBreak(nde);
      });
    }

    case 'BreakStatement': {
      return true;
    }

    case 'IfStatement': {
      return hasBreak(node.consequent) || hasBreak(node.alternate);
    }

    case 'TryStatement': {
      return hasBreak(node.block) ||
        hasBreak(node.handler && node.handler.body) ||
        hasBreak(node.finalizer);
    }

    default: {
      return false;
    }
  }
};

/**
 * Checks for `process.exit()`, which never returns.
 * @param {ESTreeOrTypeScriptNode} node
 * @returns {boolean}
 */
const isProcessExit = (node) => {
  return node.type === 'CallExpression' &&
    node.callee.type === 'MemberExpression' &&
    node.callee.object.type === 'Identifier' &&
    node.callee.object.name === 'process' &&
    node.callee.property.type === 'Identifier' &&
    node.callee.property.name === 'exit';
};

/**
 * Checks if a node has a return statement. Void return does not count.
 * @param {ESTreeOrTypeScriptNode|null|undefined} node
 * @param {PromiseFilter} promFilter
 * @returns {undefined|boolean|ESTreeOrTypeScriptNode}
 */
// eslint-disable-next-line complexity
const allBrancheshaveReturnValues = (node, promFilter) => {
  if (!node) {
    return false;
  }

  switch (node.type) {
    // case 'MethodDefinition':
    //   return allBrancheshaveReturnValues(node.value, promFilter);
    case 'ArrowFunctionExpression':
    case 'FunctionDeclaration':
    case 'FunctionExpression': {
      // As for `return new Promise(...)`, let the caller decide on a
      //   `new Promise(...)` expression body
      if ('expression' in node && node.expression && isNewPromiseExpression(node.body)) {
        return promFilter(node.body);
      }

      return 'expression' in node && node.expression ||
      allBrancheshaveReturnValues(node.body, promFilter) ||
      /** @type {import('@typescript-eslint/types').TSESTree.BlockStatement} */
      (node.body).body.some((nde) => {
        return nde.type === 'ReturnStatement';
      });
    }

    case 'BlockStatement': {
      const lastBodyNode = node.body.slice(-1)[0];
      return allBrancheshaveReturnValues(lastBodyNode, promFilter);
    }

    case 'DoWhileStatement':
    case 'ForStatement':
    case 'WhileStatement':
      if (
        node.test === null ||
        /**
         * @type {import('@typescript-eslint/types').TSESTree.Literal}
         */
        (node.test).value
      ) {
      // If this is an infinite loop, we assume only one branch
      //   is needed to provide a return
        return hasReturnValue(node.body, false, promFilter);
      }

    // Fallthrough
    case 'ForInStatement':
    case 'ForOfStatement':

    case 'LabeledStatement':

    case 'WithStatement': {
      return allBrancheshaveReturnValues(node.body, promFilter);
    }

    case 'ExpressionStatement': {
      return isProcessExit(node.expression);
    }

    case 'IfStatement': {
      return allBrancheshaveReturnValues(node.consequent, promFilter) &&
      allBrancheshaveReturnValues(node.alternate, promFilter);
    }

    case 'ReturnStatement': {
    // void return does not count.
      if (node.argument === null) {
        return false;
      }

      if (promFilter && isNewPromiseExpression(node.argument)) {
      // Let caller decide how to filter, but this is, at the least,
      //   a return of sorts and truthy
        return promFilter(node.argument);
      }

      return true;
    }

    case 'SwitchStatement': {
      const {
        cases,
      } = /** @type {import('@typescript-eslint/types').TSESTree.SwitchStatement} */ (node);

      // A case may fall through to the next one, but the last case may not
      //   fall off the end, and no case may `break` out
      return allBrancheshaveReturnValues(cases.at(-1)?.consequent.at(-1), promFilter) &&
        cases.every((someCase) => {
          return !someCase.consequent.some((consNode) => {
            return hasBreak(consNode) ||
            consNode.type === 'ReturnStatement' && consNode.argument === null;
          });
        });
    }

    case 'ThrowStatement': {
      return true;
    }

    case 'TryStatement': {
    // If `finally` returns, all return
      return node.finalizer && allBrancheshaveReturnValues(node.finalizer, promFilter) ||
      // Return in `try`/`catch` may still occur despite `finally`
      allBrancheshaveReturnValues(node.block, promFilter) &&
        (!node.handler ||
          allBrancheshaveReturnValues(node.handler && node.handler.body, promFilter)) &&
          (!node.finalizer || (() => {
            try {
              hasReturnValue(node.finalizer, true, promFilter);
            } catch (error) {
              if (/** @type {Error} */ (error).message === 'Null return') {
                return false;
              }
              /* c8 ignore next 3 */
              // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
              throw error;
            }

            // As long as not an explicit empty return, then return true
            return true;
          })());
    }

    case 'TSDeclareFunction':

    case 'TSFunctionType':

    case 'TSMethodSignature': {
      return hasDeclaredReturnValue(node, promFilter);
    }

    default: {
      return false;
    }
  }
};

/**
 * @callback PromiseFilter
 * @param {ESTreeOrTypeScriptNode|undefined} node
 * @returns {boolean}
 */

/**
 * Avoids further checking child nodes if a nested function shadows the
 * resolver, but otherwise, if name is used (by call or passed in as an
 * argument to another function), will be considered as non-empty.
 *
 * This could check for redeclaration of the resolver, but as such is
 * unlikely, we avoid the performance cost of checking everywhere for
 * (re)declarations or assignments.
 * @param {import('@typescript-eslint/types').TSESTree.Node|null|undefined} node
 * @param {string} resolverName
 * @returns {boolean}
 */
// eslint-disable-next-line complexity
const hasNonEmptyResolverCall = (node, resolverName) => {
  if (!node) {
    return false;
  }

  // Arrow function without block
  switch (node.type) {
    case 'ArrayExpression':
    case 'ArrayPattern':
      return node.elements.some((element) => {
        return hasNonEmptyResolverCall(element, resolverName);
      });
    case 'ArrowFunctionExpression':
    case 'FunctionDeclaration':
    case 'FunctionExpression': {
    // Shadowing
      if (/** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
        getArgumentParams(node.params)[0]
      )?.name === resolverName) {
        return false;
      }

      return hasNonEmptyResolverCall(node.body, resolverName);
    }

    case 'AssignmentExpression':
    case 'BinaryExpression':
    case 'LogicalExpression': {
      return hasNonEmptyResolverCall(node.left, resolverName) ||
      hasNonEmptyResolverCall(node.right, resolverName);
    }

    case 'AssignmentPattern':
      return hasNonEmptyResolverCall(node.right, resolverName);
    case 'AwaitExpression':

    case 'SpreadElement':
    case 'UnaryExpression':
    case 'YieldExpression':
      return hasNonEmptyResolverCall(node.argument, resolverName);
    case 'BlockStatement':
    case 'ClassBody':
      return node.body.some((bodyNode) => {
        return hasNonEmptyResolverCall(bodyNode, resolverName);
      });
      /* c8 ignore next 2 -- In Babel? */
    case 'CallExpression':
      // @ts-expect-error Babel?
    case 'OptionalCallExpression':
      return /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
        node.callee
      ).name === resolverName && (

      // Implicit or explicit undefined
        node.arguments.length > 1 || node.arguments[0] !== undefined
      ) ||
      node.arguments.some((nde) => {
        // Being passed in to another function (which might invoke it)
        return nde.type === 'Identifier' && nde.name === resolverName ||

          // Handle nested items
          hasNonEmptyResolverCall(nde, resolverName);
      });

    case 'ChainExpression':
    case 'Decorator':

    case 'ExpressionStatement':
      return hasNonEmptyResolverCall(node.expression, resolverName);

    case 'ClassDeclaration':

    case 'ClassExpression':
      return hasNonEmptyResolverCall(node.body, resolverName);
      /* c8 ignore next 2 -- In Babel? */
      // @ts-expect-error Babel?
    case 'ClassMethod':

    case 'MethodDefinition':
      return node.decorators && node.decorators.some((decorator) => {
        return hasNonEmptyResolverCall(decorator, resolverName);
      }) ||
      node.computed && hasNonEmptyResolverCall(node.key, resolverName) ||
      hasNonEmptyResolverCall(node.value, resolverName);

    /* c8 ignore next 2 -- In Babel? */
      // @ts-expect-error Babel?
    case 'ClassProperty':
    /* c8 ignore next 2 -- In Babel? */
    // @ts-expect-error Babel?
    case 'ObjectProperty':
    case 'Property':

    case 'PropertyDefinition':
      return node.computed && hasNonEmptyResolverCall(node.key, resolverName) ||
      hasNonEmptyResolverCall(node.value, resolverName);
    case 'ConditionalExpression':

    case 'IfStatement': {
      return hasNonEmptyResolverCall(node.test, resolverName) ||
      hasNonEmptyResolverCall(node.consequent, resolverName) ||
      hasNonEmptyResolverCall(node.alternate, resolverName);
    }

    case 'DoWhileStatement':
    case 'ForInStatement':
    case 'ForOfStatement':

    case 'ForStatement':
    case 'LabeledStatement':
    case 'WhileStatement':
    case 'WithStatement': {
      return hasNonEmptyResolverCall(node.body, resolverName);
    }

    /* c8 ignore next 2 -- In Babel? */
    // @ts-expect-error Babel?
    case 'Import':

    case 'ImportExpression':
      return hasNonEmptyResolverCall(node.source, resolverName);
      // ?.
      /* c8 ignore next 2 -- In Babel? */
    case 'MemberExpression':

    // @ts-expect-error Babel?
    case 'OptionalMemberExpression':
      return hasNonEmptyResolverCall(node.object, resolverName) ||
      hasNonEmptyResolverCall(node.property, resolverName);
    case 'ObjectExpression':
    case 'ObjectPattern':
      return node.properties.some((property) => {
        return hasNonEmptyResolverCall(property, resolverName);
      });
    /* c8 ignore next 2 -- In Babel? */
      // @ts-expect-error Babel?
    case 'ObjectMethod':
    /* c8 ignore next 6 -- In Babel? */
    // @ts-expect-error
      return node.computed && hasNonEmptyResolverCall(node.key, resolverName) ||
      // @ts-expect-error
      node.arguments.some((nde) => {
        return hasNonEmptyResolverCall(nde, resolverName);
      });

    case 'ReturnStatement': {
      if (node.argument === null) {
        return false;
      }

      return hasNonEmptyResolverCall(node.argument, resolverName);
    }

    // Comma
    case 'SequenceExpression':

    case 'TemplateLiteral':
      return node.expressions.some((subExpression) => {
        return hasNonEmptyResolverCall(subExpression, resolverName);
      });

    case 'SwitchStatement': {
      return node.cases.some(
        (someCase) => {
          return someCase.consequent.some((nde) => {
            return hasNonEmptyResolverCall(nde, resolverName);
          });
        },
      );
    }

    case 'TaggedTemplateExpression':
      return hasNonEmptyResolverCall(node.quasi, resolverName);

    case 'TryStatement': {
      return hasNonEmptyResolverCall(node.block, resolverName) ||
      hasNonEmptyResolverCall(node.handler && node.handler.body, resolverName) ||
      hasNonEmptyResolverCall(node.finalizer, resolverName);
    }

    case 'VariableDeclaration': {
      return node.declarations.some((nde) => {
        return hasNonEmptyResolverCall(nde, resolverName);
      });
    }

    case 'VariableDeclarator': {
      return hasNonEmptyResolverCall(node.id, resolverName) ||
      hasNonEmptyResolverCall(node.init, resolverName);
    }

    /*
  // Shouldn't need to parse literals/literal components, etc.

  case 'Identifier':
  case 'TemplateElement':
  case 'Super':
  // Exports not relevant in this context
  */
    default:
      return false;
  }
};

/**
 * Checks if a Promise executor has no resolve value or an empty value.
 * An `undefined` resolve does not count.
 * @param {ESTreeOrTypeScriptNode} node
 * @param {boolean} anyPromiseAsReturn
 * @param {boolean} [allBranches]
 * @returns {boolean}
 */
const hasValueOrExecutorHasNonEmptyResolveValue = (node, anyPromiseAsReturn, allBranches) => {
  const hasReturnMethod = allBranches ?
    /**
     * @param {ESTreeOrTypeScriptNode} nde
     * @param {PromiseFilter} promiseFilter
     * @returns {boolean}
     */
    (nde, promiseFilter) => {
      let hasReturn;
      try {
        hasReturn = hasReturnValue(nde, true, promiseFilter);
      } catch (error) {
        // c8 ignore else
        if (/** @type {Error} */ (error).message === 'Null return') {
          return false;
        }
        /* c8 ignore next 3 */
        // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
        throw error;
      }

      // `hasReturn` check needed since `throw` treated as valid return by
      //   `allBrancheshaveReturnValues`
      return Boolean(hasReturn && allBrancheshaveReturnValues(nde, promiseFilter));
    } :
    /**
     * @param {ESTreeOrTypeScriptNode} nde
     * @param {PromiseFilter} promiseFilter
     * @returns {boolean}
     */
    (nde, promiseFilter) => {
      return Boolean(hasReturnValue(nde, false, promiseFilter));
    };

  return hasReturnMethod(node, (prom) => {
    if (anyPromiseAsReturn) {
      return true;
    }

    if (isVoidPromise(prom)) {
      return false;
    }

    const {
      body,
      params,
    } =
    /**
     * @type {import('@typescript-eslint/types').TSESTree.FunctionExpression|
     * import('@typescript-eslint/types').TSESTree.ArrowFunctionExpression}
     */ (
      /** @type {import('@typescript-eslint/types').TSESTree.NewExpression} */ (
          prom
        ).arguments[0]
      ) || {};

    const [
      resolver,
    ] = getArgumentParams(params ?? []);

    if (!resolver) {
      return false;
    }

    const {
      name: resolverName,
    } = /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
      resolver
    );

    return hasNonEmptyResolverCall(body, resolverName);
  });
};

export {
  hasReturnValue,
  hasValueOrExecutorHasNonEmptyResolveValue,
};
