import iterateJsdoc from '../iterateJsdoc.js';
import getOverloadTags from '../utils/getOverloadTags.js';
import reportDisallowedRootTypes from '../utils/reportDisallowedRootTypes.js';

/**
 * @param {import('../jsdocUtils.js').ParamNameInfo} parameter
 * @returns {string|undefined}
 */
const getSimpleParameterName = (parameter) => {
  if (typeof parameter === 'string') {
    return parameter;
  }

  if (
    !parameter ||
    Array.isArray(parameter) ||
    typeof parameter !== 'object' ||
    !('name' in parameter) ||
    typeof parameter.name !== 'string'
  ) {
    return undefined;
  }

  return parameter.name;
};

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

/**
 * @param {import('eslint').AST.Token} token
 * @returns {boolean}
 */
const isOpeningParenthesis = ({
  type,
  value,
}) => {
  return type === 'Punctuator' && value === '(';
};

/**
 * @param {import('eslint').AST.Token} token
 * @returns {boolean}
 */
const isClosingParenthesis = ({
  type,
  value,
}) => {
  return type === 'Punctuator' && value === ')';
};

/**
 * The names of the parameters which are only in a comment of the signature, as
 *   `b` and `c` in `function f (a /*, b, c *\/) {}`. A comment beside a
 *   parameter, with no comma between them, is about that parameter.
 * @param {import('@typescript-eslint/types').TSESTree.Node} node
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {string[]}
 */
const getCommentedOutParamNames = (node, sourceCode) => {
  const func = /** @type {import('@typescript-eslint/types').TSESTree.FunctionDeclaration} */ (
    // A property is only checked if it has a function type
    node.type === 'TSPropertySignature' ?
      /** @type {import('@typescript-eslint/types').TSESTree.TSTypeAnnotation} */ (node.typeAnnotation).typeAnnotation :
      node
  );
  const {
    body,
    params,
    returnType,
    typeParameters,
  } = func;
  const afterParams = /** @type {import('estree').Node|undefined} */ (returnType ?? body);
  const opening = typeParameters ?
    sourceCode.getTokenAfter(/** @type {import('estree').Node} */ (/** @type {unknown} */ (typeParameters)), isOpeningParenthesis) :
    sourceCode.getFirstToken(/** @type {import('eslint').Rule.Node} */ (func), isOpeningParenthesis);
  const closing = afterParams ?
    sourceCode.getTokenBefore(afterParams, isClosingParenthesis) :
    sourceCode.getLastToken(/** @type {import('eslint').Rule.Node} */ (func), isClosingParenthesis);

  // An arrow function may have no parentheses (`a => (b)`)
  if (!opening || !closing || opening.range[0] > closing.range[0]) {
    return [];
  }

  // The signature with `\0` for the actual parameters
  const signature = sourceCode.getTokensBetween(opening, closing, {
    includeComments: true,
  }).map(({
    range,
    value,
  }) => {
    const [
      start,
      end,
    ] = /** @type {[number, number]} */ (range);

    return params.some((param) => {
      return param.range[0] <= start && end <= param.range[1];
    }) ? '\0' : value;
  }).join(' ');

  return signature.split(',').flatMap((part) => {
    // `name`, `...name`, `name = default` and `name?: type`, but not a text
    return part.match(/^\s*(?:\.{3})?([\p{ID_Start}$_][\p{ID_Continue}$]*)\s*(?:(?:=|\??:)[^\0]*)?$/v)?.[1] ?? [];
  });
};

const contentKeys = /** @type {const} */ ([
  'description',
  'postName',
  'name',
  'postType',
  'type',
  'postTag',
  'tag',
]);

/**
 * @param {import('comment-parser').Tokens} tokens
 * @returns {boolean}
 */
const hasContent = (tokens) => {
  return contentKeys.some((key) => {
    return tokens[key];
  });
};

/**
 * Copies tokens, omitting any closing delimiter (and the whitespace
 * preceding it).
 * @param {import('comment-parser').Tokens} tokens
 * @param {string} newLineEnd
 * @returns {import('comment-parser').Tokens}
 */
const withoutClosing = (tokens, newLineEnd) => {
  const copy = {
    ...tokens,
    end: '',
  };
  if (tokens.end) {
    copy.lineEnd = newLineEnd;

    const lastKey = contentKeys.find((key) => {
      return copy[key];
    });
    if (lastKey) {
      copy[lastKey] = copy[lastKey].trimEnd();
    }
  }

  return copy;
};

/**
 * @param {import('../iterateJsdoc.js').Integer} firstChangedTagIndex
 * @param {import('comment-parser').Spec[]} orderedTags
 * @param {import('comment-parser').Block} jsdoc
 * @param {import('../iterateJsdoc.js').Utils} utils
 * @returns {() => void}
 */
const makeParamOrderFix = (
  firstChangedTagIndex, orderedTags, jsdoc, utils,
) => {
  return () => {
    // Otherwise, the closing delimiter would be copied along with the last tag
    utils.moveClosingDelimiterToOwnLine();

    const itemsToMoveRange = [
      ...Array.from({
        length: jsdoc.tags.length - firstChangedTagIndex,
      }).keys(),
    ];

    const unchangedPriorTagDescriptions = jsdoc.tags.slice(
      0,
      firstChangedTagIndex,
    ).reduce((count, {
      source,
    }) => {
      return count + source.length - 1;
    }, 0);

    const initialOffset = Math.max(
      // A tag on the opening line (`/** @param x`) leaves that line behind,
      //   so the tags must be added after it
      1,
      /** @type {import('../iterateJsdoc.js').Integer} */ (utils.getFirstLine()) +
      firstChangedTagIndex + unchangedPriorTagDescriptions,
    );

    const closingLineStart = jsdoc.source[jsdoc.source.length - 1].tokens.start;

    for (const index of itemsToMoveRange) {
      utils.removeTag(index + firstChangedTagIndex);
    }

    const changedTags = orderedTags.slice(firstChangedTagIndex);
    let extraTagCount = 0;

    for (const index of itemsToMoveRange) {
      const changedTag = changedTags[index];

      const [
        firstLine,
        ...otherLines
      ] = changedTag.source;

      const firstLineTokens = withoutClosing(firstLine.tokens, utils.newLineEnd);

      utils.addTag(
        changedTag.tag,
        extraTagCount + initialOffset + index,
        {
          ...firstLineTokens,

          // A tag on the opening line (`/** @param x`) carries the block's
          //   opening delimiter, which must not be copied to the new line
          ...firstLineTokens.delimiter === '/**' ? {
            delimiter: '*',
            start: closingLineStart,
          } : {},
        },
      );

      for (const {
        tokens,
      } of otherLines) {
        // A closing delimiter alone on its line is not part of the tag
        if (!tokens.end || hasContent(tokens)) {
          utils.addLine(
            extraTagCount + initialOffset + index + 1,
            withoutClosing(tokens, utils.newLineEnd),
          );
          extraTagCount++;
        }
      }
    }
  };
};

/**
 * @param {string} targetTagName
 * @param {boolean} allowExtraTrailingParamDocs
 * @param {boolean} badParamNames
 * @param {boolean} badParamOrder
 * @param {boolean} checkDestructured
 * @param {boolean} checkRestProperty
 * @param {RegExp} checkTypesRegex
 * @param {string[]} commentedOutParamNames
 * @param {boolean} disableExtraPropertyReporting
 * @param {boolean} disableMissingParamChecks
 * @param {boolean} duplicateParams
 * @param {boolean} enableFixer
 * @param {boolean} extraParams
 * @param {import('../jsdocUtils.js').ParamNameInfo[]} allFunctionParameterNames
 * @param {import('comment-parser').Block} jsdoc
 * @param {import('../iterateJsdoc.js').Utils} utils
 * @param {import('../iterateJsdoc.js').Report} report
 * @returns {boolean}
 */
const validateParameterNames = (
  targetTagName,
  allowExtraTrailingParamDocs,
  badParamNames,
  badParamOrder,
  checkDestructured,
  checkRestProperty,
  checkTypesRegex,
  commentedOutParamNames,
  disableExtraPropertyReporting,
  disableMissingParamChecks,
  duplicateParams,
  enableFixer,
  extraParams,
  allFunctionParameterNames, jsdoc, utils, report,
) => {
  const overloadTags = getOverloadTags(jsdoc.tags);
  const paramTags = Object.entries(jsdoc.tags).filter(([
    , tag,
  ]) => {
    return tag.tag === targetTagName && !overloadTags.has(tag) && !commentedOutParamNames.some((name) => {
      return tag.name.trim() === name || isPropertyOf(tag.name, name);
    });
  });
  const functionParameterNames = omitUndocumentedEmptyPatterns(
    allFunctionParameterNames,
    paramTags.map(([
      , tag,
    ]) => {
      return tag.name.trim();
    }),
  );
  const paramTagsNonNested = paramTags.filter(([
    , tag,
  ]) => {
    return !tag.name.includes('.');
  });
  const actualParamNames = paramTagsNonNested.map(([
    , tag,
  ]) => {
    return tag.name.trim();
  });
  const documentsThis = actualParamNames.includes('this');
  const simpleFunctionParameterNames = functionParameterNames.filter((parameter) => {
    return documentsThis || parameter !== 'this';
  }).map(getSimpleParameterName);
  const hasOnlySimpleParameterNames = simpleFunctionParameterNames.every((name) => {
    return name !== undefined;
  });
  const expectedParamNames = /** @type {string[]} */ (simpleFunctionParameterNames);
  const sortedActualParamNames = actualParamNames.toSorted();
  const sortedExpectedParamNames = expectedParamNames.toSorted();
  const sameParamNames = hasOnlySimpleParameterNames &&
    actualParamNames.length === expectedParamNames.length &&
    sortedActualParamNames.every((name, index) => {
      return name === sortedExpectedParamNames[index];
    });
  const isBadParamOrder = sameParamNames && actualParamNames.some((name, index) => {
    return name !== expectedParamNames[index];
  });
  const canFixParamOrder =
    paramTags.length === paramTagsNonNested.length &&
    new Set(actualParamNames).size === actualParamNames.length;

  let dotted = 0;
  let thisOffset = 0;

  // The position of the next tag within a rest tuple (`...[type, arg]`),
  //   whose elements are each documented by a tag
  let restTupleIndex = 0;

  return paramTags.some(([
    ,
    tag,
  // eslint-disable-next-line complexity
  ], index) => {
    /** @type {import('../iterateJsdoc.js').Integer} */
    let tagsIndex;
    const dupeTagInfo = paramTags.find(([
      tgsIndex,
      tg,
    ], idx) => {
      tagsIndex = Number(tgsIndex);

      return tg.name === tag.name && idx !== index;
    });
    if (dupeTagInfo && duplicateParams) {
      utils.reportJSDoc(`Duplicate @${targetTagName} "${tag.name}"`, dupeTagInfo[1], enableFixer ? () => {
        utils.removeTag(tagsIndex);
      } : null);

      return true;
    }

    if (!duplicateParams && paramTags.some(([
      , earlierTag,
    ], earlierIndex) => {
      return earlierIndex < index && earlierTag.name === tag.name;
    })) {
      return false;
    }

    if (tag.name.includes('.')) {
      dotted++;

      return false;
    }

    let functionParameterName = functionParameterNames[index - dotted + thisOffset];
    if (!documentsThis && functionParameterName === 'this' && tag.name.trim() !== 'this') {
      ++thisOffset;
      functionParameterName = functionParameterNames[index - dotted + thisOffset];
    }

    if (!functionParameterName) {
      if (allowExtraTrailingParamDocs) {
        return false;
      }

      const removeExtraParam = () => {
        // With the tags of its properties (`b.c`, `b[].c`), from the last one
        //   so that the indexes of the others stay the same
        const tagIndexes = jsdoc.tags.flatMap((tg, tgIndex) => {
          return tg === tag || (tg.tag === tag.tag && isPropertyOf(tg.name, tag.name)) ?
            [
              tgIndex,
            ] :
            [];
        });
        for (const tagIndex of tagIndexes.toReversed()) {
          utils.removeTag(tagIndex);
        }
      };

      utils.reportJSDoc(
        `@${targetTagName} "${tag.name}" does not match an existing function parameter.`,
        tag,
        extraParams ? removeExtraParam : null,
        false,
        undefined,
        [
          {
            desc: `Remove the extra @${targetTagName} "${tag.name}".`,
            handler: removeExtraParam,
          },
        ],
      );

      return true;
    }

    if (
      typeof functionParameterName === 'object' &&
        'name' in functionParameterName &&
        Array.isArray(functionParameterName.name)
    ) {
      const actualName = tag.name.trim();
      const expectedName = functionParameterName.name[restTupleIndex];
      if (actualName === expectedName) {
        thisOffset--;
        restTupleIndex++;
        return false;
      }

      report(
        `Expected @${targetTagName} name to be "${expectedName}". Got "${actualName}".`,
        null,
        tag,
      );
      return true;
    }

    if (Array.isArray(functionParameterName)) {
      if (!checkDestructured) {
        return false;
      }

      if (tag.type && tag.type.search(checkTypesRegex) === -1) {
        return false;
      }

      // A tag at this position with the name of another (not destructured)
      //   parameter documents that parameter (the tag of this one is
      //   missing), as for `require-param`
      if (functionParameterName[0] === undefined && functionParameterNames.includes(tag.name.trim())) {
        return false;
      }

      const [
        parameterName,
        {
          annotationParamName,
          hasPropertyRest,
          names: properties,
          rests,
        },
      ] =
        /**
         * @type {[string | undefined, import('../jsdocUtils.js').FlattendRootInfo & {
         *   annotationParamName?: string | undefined;
          }]} */ (functionParameterName);
      if (annotationParamName !== undefined) {
        const name = tag.name.trim();
        if (name !== annotationParamName) {
          report(`@${targetTagName} "${name}" does not match parameter name "${annotationParamName}"`, null, tag);
        }
      }

      const tagName = parameterName === undefined ? tag.name.trim() : parameterName;
      const expectedNames = properties.map((name) => {
        return `${tagName}.${name}`;
      });
      const actualNames = paramTags.map(([
        , paramTag,
      ]) => {
        return paramTag.name.trim();
      });
      const actualTypes = paramTags.map(([
        , paramTag,
      ]) => {
        return paramTag.type;
      });

      const missingProperties = [];

      /** @type {string[]} */
      const notCheckingNames = [];

      for (const [
        idx,
        name,
      ] of expectedNames.entries()) {
        if (notCheckingNames.some((notCheckingName) => {
          return name.startsWith(notCheckingName);
        })) {
          continue;
        }

        const actualNameIdx = actualNames.findIndex((actualName) => {
          return utils.comparePaths(name)(actualName);
        });
        if (actualNameIdx === -1) {
          if (!checkRestProperty && rests[idx]) {
            continue;
          }

          // As for `require-param`, a quoted key with whitespace needs no tag
          if ((/\s/v).test(properties[idx])) {
            continue;
          }

          const missingIndex = actualNames.findIndex((actualName) => {
            return utils.pathDoesNotBeginWith(name, actualName);
          });
          const line = tag.source[0].number - 1 + (missingIndex > -1 ? missingIndex : actualNames.length);
          missingProperties.push({
            name,
            tagPlacement: {
              line: line === 0 ? 1 : line,
            },
          });
        } else if (actualTypes[actualNameIdx].search(checkTypesRegex) === -1 && actualTypes[actualNameIdx] !== '') {
          notCheckingNames.push(name);
        }
      }

      const hasMissing = missingProperties.length;
      if (hasMissing) {
        for (const {
          name: missingProperty,
          tagPlacement,
        } of missingProperties) {
          report(`Missing @${targetTagName} "${missingProperty}"`, null, tagPlacement);
        }
      }

      if (!hasPropertyRest || checkRestProperty) {
        /** @type {[string, import('comment-parser').Spec][]} */
        const extraProperties = [];
        for (const [
          idx,
          name,
        ] of actualNames.entries()) {
          const match = name.startsWith(tag.name.trim() + '.');
          if (
            match && !expectedNames.some(
              utils.comparePaths(name),
            ) && !utils.comparePaths(name)(tag.name) &&
            (!disableExtraPropertyReporting || properties.some((prop) => {
              return prop.split('.').length >= name.split('.').length - 1;
            }))
          ) {
            extraProperties.push([
              name, paramTags[idx][1],
            ]);
          }
        }

        if (extraProperties.length) {
          for (const [
            extraProperty,
            tg,
          ] of extraProperties) {
            report(`@${targetTagName} "${extraProperty}" does not exist on ${tag.name}`, null, tg);
          }

          return true;
        }
      }

      return hasMissing;
    }

    let funcParamName;
    if (typeof functionParameterName === 'object') {
      const {
        name,
      } = functionParameterName;
      funcParamName = name;
    } else {
      funcParamName = functionParameterName;
    }

    if (funcParamName !== tag.name.trim()) {
      // Todo: Improve for array or object child items
      const actualNames = paramTagsNonNested.map(([
        , {
          name,
        },
      ]) => {
        return name.trim();
      });

      // Tags with the name of no parameter, which may document destructured
      //   parameters
      const unmatchedNames = actualNames.filter((name) => {
        return !functionParameterNames.includes(name);
      });

      const expectedNames = functionParameterNames.map((item, idx) => {
        if (/**
             * @type {[string|undefined, (import('../jsdocUtils.js').FlattendRootInfo & {
             *   annotationParamName?: string,
              })]} */ (item)?.[1]?.names) {
          // A named parameter with an inline object type keeps its own name
          const [
            paramName,
          ] = /**
               * @type {[string|undefined, (import('../jsdocUtils.js').FlattendRootInfo & {
               *   annotationParamName?: string,
                })]} */ (item);
          if (paramName !== undefined) {
            return paramName;
          }

          // Not the tag at this position if it documents another parameter
          return functionParameterNames.includes(actualNames[idx]) && unmatchedNames.length ?
            unmatchedNames.shift() :
            actualNames[idx];
        }

        return item;
      }).filter((item) => {
        return documentsThis || item !== 'this';
      });
      const message = `Expected @${targetTagName} names to be "${
        expectedNames.map((expectedName) => {
          return typeof expectedName === 'object' &&
            'name' in expectedName &&
            expectedName.restElement ?
            '...' + expectedName.name :
            expectedName;
        }).join(', ')
      }". Got "${actualNames.join(', ')}".`;

      if (isBadParamOrder) {
        if (!badParamOrder) {
          return false;
        }

        let orderFix = null;
        if (enableFixer && canFixParamOrder) {
          const orderedTags =
            /** @type {import('comment-parser').Spec[]} */ (
              JSON.parse(JSON.stringify(jsdoc.tags))
            );
          for (const [
            paramIndex,
            expectedName,
          ] of expectedParamNames.entries()) {
            const matchingTag = /** @type {[string, import('comment-parser').Spec]} */ (
              paramTagsNonNested.find(([
                , candidateTag,
              ]) => {
                return candidateTag.name.trim() === expectedName;
              })
            );
            orderedTags[Number(paramTagsNonNested[paramIndex][0])] =
              JSON.parse(JSON.stringify(matchingTag[1]));
          }

          const firstChangedParamIndex = actualParamNames.findIndex((name, paramIndex) => {
            return name !== expectedParamNames[paramIndex];
          });
          orderFix = makeParamOrderFix(
            Number(paramTagsNonNested[firstChangedParamIndex][0]),
            orderedTags,
            jsdoc,
            utils,
          );
        }

        utils.reportJSDoc(message, tag, orderFix, true);

        return true;
      }

      // When disableMissingParamChecks is true tag names can be omitted.
      // Report when the tag names do not match the expected names or they are used out of order.
      if (disableMissingParamChecks) {
        const usedExpectedNames = expectedNames.map((a) => {
          return a?.toString();
        }).filter((expectedName) => {
          return expectedName && actualNames.includes(expectedName);
        });
        const usedInOrder = actualNames.every((actualName, idx) => {
          return actualName === usedExpectedNames[idx];
        });
        if (usedInOrder) {
          return false;
        }
      }

      const oldName = tag.name.trim();
      const renameBadParam = () => {
        // Also the tags of its properties (`old.prop`, `old[].prop`); replacing
        //   only the name keeps the optional and default syntax
        //   (`[name=default]`)
        for (const renamedTag of jsdoc.tags) {
          if (renamedTag === tag || (renamedTag.tag === tag.tag && isPropertyOf(renamedTag.name, oldName))) {
            renamedTag.source[0].tokens.name = renamedTag.source[0].tokens.name.replace(
              // A function, as `$$` has a special meaning in a string
              oldName, () => {
                return String(funcParamName);
              },
            );
          }
        }
      };

      // A tag with the name of another parameter documents that parameter (an
      //   earlier tag is missing), so it is not renamed; nor is one to the
      //   name of a parameter which has a tag (the tags are only out of order)
      const canRename = !expectedParamNames.includes(oldName) &&
        !actualNames.includes(String(funcParamName));

      utils.reportJSDoc(
        message,
        tag,
        badParamNames && canRename ? renameBadParam : null,
        true,
        undefined,
        canRename ?
          [
            {
              desc: `Rename @${targetTagName} "${oldName}" to "${funcParamName}".`,
              handler: renameBadParam,
            },
          ] :
          undefined,
      );

      return true;
    }

    return false;
  });
};

/**
 * @param {string} targetTagName
 * @param {boolean} _allowExtraTrailingParamDocs
 * @param {{
 *   name: string,
 *   idx: import('../iterateJsdoc.js').Integer
 * }[]} jsdocParameterNames
 * @param {import('comment-parser').Block} jsdoc
 * @param {import('../iterateJsdoc.js').Report} report
 * @returns {boolean}
 */
const validateParameterNamesDeep = (
  targetTagName, _allowExtraTrailingParamDocs,
  jsdocParameterNames, jsdoc, report,
) => {
  /** @type {string} */
  let lastRealParameter;

  return jsdocParameterNames.some(({
    idx,
    name: jsdocParameterName,
  }) => {
    const isPropertyPath = jsdocParameterName.includes('.');

    if (isPropertyPath) {
      if (!lastRealParameter) {
        report(`@${targetTagName} path declaration ("${jsdocParameterName}") appears before any real parameter.`, null, jsdoc.tags[idx]);

        return true;
      }

      let pathRootNodeName = jsdocParameterName.slice(0, jsdocParameterName.indexOf('.'));

      if (pathRootNodeName.endsWith('[]')) {
        pathRootNodeName = pathRootNodeName.slice(0, -2);
      }

      if (pathRootNodeName !== lastRealParameter) {
        report(
          `@${targetTagName} path declaration ("${jsdocParameterName}") root node name ("${pathRootNodeName}") ` +
          `does not match previous real parameter name ("${lastRealParameter}").`,
          null,
          jsdoc.tags[idx],
        );

        return true;
      }
    } else {
      lastRealParameter = jsdocParameterName;
    }

    return false;
  });
};

const allowedNodes = [
  'ArrowFunctionExpression', 'FunctionDeclaration', 'FunctionExpression', 'TSDeclareFunction',
  // Add this to above defaults
  'TSMethodSignature', 'TSPropertySignature',
];

// Not checked by default, but when `settings.jsdoc.contexts` asks for it: an
//   abstract method, an overload signature in a class or a method of a
//   `declare class`
const allowedContextNodes = [
  ...allowedNodes,
  'TSEmptyBodyFunctionExpression',
];

export default iterateJsdoc(({
  context,
  jsdoc,
  node,
  report,
  sourceCode,
  utils,
}) => {
  const {
    allowCommentedOutParams = false,
    allowExtraTrailingParamDocs,
    badParamNames = false,
    badParamOrder = true,
    checkDestructured = true,
    checkRestProperty = false,
    checkTypesPattern = '/^(?:[oO]bject|[aA]rray|PlainObject|Generic(?:Object|Array))$/',
    disableExtraPropertyReporting = false,
    disableMissingParamChecks = false,
    disallowedRootTypes = [],
    duplicateParams = true,
    enableFixer = false,
    extraParams = false,
    useDefaultObjectProperties = false,
  } = context.options[0] || {};

  const nde = /** @type {import('@typescript-eslint/types').TSESTree.Node} */ (node);

  // Although we might just remove global settings contexts from applying to
  //   this rule (as they can cause problems with `getFunctionParameterNames`
  //   checks if they are not functions but say variables), the user may
  //   instead wish to narrow contexts in those settings, so this check
  //   is still useful
  if (!nde || !allowedContextNodes.includes(nde.type) ||
    nde.type === 'TSPropertySignature' &&
      (/** @type {import('@typescript-eslint/types').TSESTree.TSPropertySignature} */ (
        nde
      )?.typeAnnotation?.typeAnnotation?.type !== 'TSFunctionType')) {
    return;
  }

  const checkTypesRegex = utils.getRegexFromString(checkTypesPattern);

  const jsdocParameterNamesDeep = utils.getJsdocTagsDeep('param');
  if (!jsdocParameterNamesDeep || !jsdocParameterNamesDeep.length) {
    return;
  }

  const functionParameterNames = utils.getFunctionParameterNames(useDefaultObjectProperties);

  const targetTagName = /** @type {string} */ (utils.getPreferredTagName({
    tagName: 'param',
  }));
  const isError = validateParameterNames(
    targetTagName,
    allowExtraTrailingParamDocs,
    badParamNames,
    badParamOrder,
    checkDestructured,
    checkRestProperty,
    checkTypesRegex,
    allowCommentedOutParams ? getCommentedOutParamNames(nde, sourceCode) : [],
    disableExtraPropertyReporting,
    disableMissingParamChecks,
    duplicateParams,
    enableFixer,
    extraParams,
    functionParameterNames,
    jsdoc,
    utils,
    report,
  );

  if (isError || !checkDestructured) {
    return;
  }

  const pathError = validateParameterNamesDeep(
    targetTagName, allowExtraTrailingParamDocs, jsdocParameterNamesDeep, jsdoc, report,
  );

  if (!pathError && disallowedRootTypes.length) {
    reportDisallowedRootTypes(
      jsdocParameterNamesDeep, disallowedRootTypes, jsdoc, report,
    );
  }
}, {
  contextDefaults: allowedNodes,
  meta: {
    docs: {
      description: 'Checks for dupe `@param` names, that nested param names have roots, and that parameter names in function declarations match JSDoc param names.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-param-names.md#repos-sticky-header',
    },
    fixable: 'code',
    hasSuggestions: true,
    schema: [
      {
        additionalProperties: false,
        properties: {
          allowCommentedOutParams: {
            description: `If set to \`true\`, \`@param\` may document a parameter which is only in a comment
of the function signature, as projects do with unused parameters (e.g.,
\`update (/* frame */) {}\`). Defaults to \`false\`.`,
            type: 'boolean',
          },
          allowExtraTrailingParamDocs: {
            description: `If set to \`true\`, this option will allow extra \`@param\` definitions (e.g.,
representing future expected or virtual params) to be present without needing
their presence within the function signature. Other inconsistencies between
\`@param\`'s and present function parameters will still be reported.`,
            type: 'boolean',
          },
          badParamNames: {
            description: `Whether to auto-fix a mismatched \`@param\` name to the corresponding
function parameter name. A suggestion is always offered. Defaults to \`false\`.`,
            type: 'boolean',
          },
          badParamOrder: {
            description: `Whether to report \`@param\` definitions whose names match the function
parameters but appear in a different order. Defaults to \`true\`.`,
            type: 'boolean',
          },
          checkDestructured: {
            description: 'Whether to check destructured properties. Defaults to `true`.',
            type: 'boolean',
          },
          checkRestProperty: {
            description: `If set to \`true\`, will require that rest properties are documented and
that any extraneous properties (which may have been within the rest property)
are documented. Defaults to \`false\`.`,
            type: 'boolean',
          },
          checkTypesPattern: {
            description: `Defines a regular expression pattern to indicate which types should be
checked for destructured content (and that those not matched should not
be checked).

When one specifies a type, unless it is of a generic type, like \`object\`
or \`array\`, it may be considered unnecessary to have that object's
destructured components required, especially where generated docs will
link back to the specified type. For example:

\`\`\`js
/**
 * @param {SVGRect} bbox - a SVGRect
 */
export const bboxToObj = function ({x, y, width, height}) {
  return {x, y, width, height};
};
\`\`\`

By default \`checkTypesPattern\` is set to
\`/^(?:[oO]bject|[aA]rray|PlainObject|Generic(?:Object|Array))$/v\`,
meaning that destructuring will be required only if the type of the \`@param\`
(the text between curly brackets) is a match for "Object" or "Array" (with or
without initial caps), "PlainObject", or "GenericObject", "GenericArray" (or
if no type is present). So in the above example, the lack of a match will
mean that no complaint will be given about the undocumented destructured
parameters.

Note that the \`/\` delimiters are optional, but necessary to add flags.

Defaults to using (only) the \`v\` flag, so to add your own flags, encapsulate
your expression as a string, but like a literal, e.g., \`/^object$/vi\`.

You could set this regular expression to a more expansive list, or you
could restrict it such that even types matching those strings would not
need destructuring.`,
            type: 'string',
          },
          disableExtraPropertyReporting: {
            description: `Whether to check for extra destructured properties. Defaults to \`false\`. Change
to \`true\` if you want to be able to document properties which are not actually
destructured. Keep as \`false\` if you expect properties to be documented in
their own types. Note that extra properties will always be reported if another
item at the same level is destructured as destructuring will prevent other
access and this option is only intended to permit documenting extra properties
that are available and actually used in the function.`,
            type: 'boolean',
          },
          disableMissingParamChecks: {
            description: 'Whether to avoid checks for missing `@param` definitions. Defaults to `false`. Change to `true` if you want to be able to omit properties.',
            type: 'boolean',
          },
          disallowedRootTypes: {
            description: `List types to reject on a top-level root with documented properties.
Matching is case-sensitive and ignores surrounding whitespace inside
the braces. For example, ["string"] rejects a string root cfg when
cfg.name is documented. It allows string leaves and does not check
cfg.sub even when cfg.sub.a is documented. The rule alone defaults to an empty list.
JavaScript presets (including \`typescript-flavor\`) reject \`string\`,
\`boolean\`, \`number\`, \`void\`, \`undefined\` and \`null\`. TypeScript and TSDoc
presets leave this list empty.
Set \`disallowedRootTypes\` to \`[]\` to keep only the other checks.
This check requires \`checkDestructured\` (on by default).`,
            items: {
              minLength: 1,
              type: 'string',
            },
            type: 'array',
          },
          duplicateParams: {
            description: 'Whether to report duplicate `@param` definitions. Defaults to `true`.',
            type: 'boolean',
          },
          enableFixer: {
            description: `Set to \`true\` to reorder non-nested \`@param\` definitions to match the
function signature and to auto-remove duplicates (based on identical names).

Note that this option will remove duplicates of the same name even if
the definitions do not match in other ways (e.g., the second param will
be removed even if it has a different type or description).`,
            type: 'boolean',
          },
          extraParams: {
            description: `Whether to auto-remove an \`@param\` that has no corresponding function
parameter. A suggestion is always offered. Defaults to \`false\`.`,
            type: 'boolean',
          },
          useDefaultObjectProperties: {
            description: `Set to \`true\` if you wish to avoid reporting of child property documentation
where instead of destructuring, a whole plain object is supplied as default
value but you wish its keys to be considered as signalling that the properties
are present and can therefore be documented. Defaults to \`false\`.`,
            type: 'boolean',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
