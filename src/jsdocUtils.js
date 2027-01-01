import getDefaultTagStructureForMode from './getDefaultTagStructureForMode.js';
import {
  getParsedBlock,
} from './sharedBlocks.js';
import {
  closureTags,
  jsdocTags,
  typeScriptTags,
} from './tagNames.js';
import computedPropertyParser from './utils/computedPropertyParser.js';
import getCached from './utils/getCached.js';
import getFileKey from './utils/getFileKey.js';
import WarnSettings from './WarnSettings.js';
import {
  generate,
} from '@es-joy/escodegen';
import {
  parse,
  stringify,
  traverse,
  tryParse,
} from '@es-joy/jsdoccomment';

/**
 * The types that failed to parse, for each mode: rules parse the same types,
 *   and a failing parse is slow (it throws). Cleared when it gets large, as
 *   an editor may lint many files in one process.
 * @type {Map<string, Set<string>>}
 */
const failedTypes = new Map();

const maxFailedTypes = 10_000;

/**
 * Parses a type as the type rules do (`tryParse` for `permissive`), or
 *   `null` when it does not parse.
 * @param {string} type
 * @param {ParserMode} mode
 * @returns {import('jsdoc-type-pratt-parser').RootResult|null}
 */
const parseTypeIfValid = (type, mode) => {
  let failed = failedTypes.get(mode);
  if (!failed) {
    failed = new Set();
    failedTypes.set(mode, failed);
  }

  if (failed.has(type)) {
    return null;
  }

  try {
    return mode === 'permissive' ?
      tryParse(type, undefined, {
        computedPropertyParser,
      }) :
      parse(type, mode, {
        computedPropertyParser,
      });
  } catch {
    if (failed.size >= maxFailedTypes) {
      failed.clear();
    }

    failed.add(type);
    return null;
  }
};

/**
 * The types parsed for reading only, for each way of parsing (`null` if it
 *   does not parse): the rules, and many tags, have the same few types.
 * @type {Map<string, Map<string, import('jsdoc-type-pratt-parser').RootResult|null>>}
 */
const readOnlyTypes = new Map();

/**
 * Parses a type which is not to be changed, as it is shared: use
 *   `parseTypeIfValid` for one to change.
 * @param {string} type
 * @param {ParserMode} mode
 * @param {"strict"|"classContext"|"try"} kind
 * @returns {import('jsdoc-type-pratt-parser').RootResult|null}
 */
const parseReadOnlyType = (type, mode, kind) => {
  const key = `${kind} ${mode}`;
  let types = readOnlyTypes.get(key);
  if (!types) {
    types = new Map();
    readOnlyTypes.set(key, types);
  }

  return getCached(types, type, () => {
    const options = kind === 'classContext' ? {
      classContext: true,
      computedPropertyParser,
    } : {
      computedPropertyParser,
    };
    try {
      if (mode === 'permissive') {
        return tryParse(type, undefined, options);
      }

      return kind === 'try' ? tryParse(type, [
        mode,
      ], options) : parse(type, mode, options);
    } catch {
      return null;
    }
  });
};

/**
 * @typedef {number} Integer
 */
/**
 * @typedef {import('./utils/hasReturnValue.js').ESTreeOrTypeScriptNode} ESTreeOrTypeScriptNode
 */

/**
 * @typedef {"jsdoc"|"typescript"|"closure"|"permissive"} ParserMode
 */

/**
 * @type {import('./getDefaultTagStructureForMode.js').TagStructure}
 */
let tagStructure;

/**
 * @typedef {undefined|string|{
 *   name: Integer,
 *   restElement: boolean
 * }|{
 *   isRestProperty: boolean|undefined,
 *   name: string,
 *   restElement: boolean
 * }|{
 *   name: string,
 *   restElement: boolean
 * }} ParamCommon
 */
/**
 * @typedef {ParamCommon|[string|undefined, (FlattendRootInfo & {
 *   annotationParamName?: string,
 * })]|NestedParamInfo} ParamNameInfo
 */

/**
 * @typedef {{
 *   hasPropertyRest: boolean,
 *   hasRestElement: boolean,
 *   names: string[],
 *   restElements: boolean[],
 *   rests: boolean[],
 * }} FlattendRootInfo
 */
/**
 * @typedef {[string, (string[]|ParamInfo[])]} NestedParamInfo
 */
/**
 * @typedef {ParamCommon|
 * [string|undefined, (FlattendRootInfo & {
 *   annotationParamName?: string
 * })]|
 * NestedParamInfo} ParamInfo
 */

/**
 * Given a nested array of property names, reduce them to a single array,
 * appending the name of the root element along the way if present.
 * @callback FlattenRoots
 * @param {ParamInfo[]} params
 * @param {string} [root]
 * @returns {FlattendRootInfo}
 */

/** @type {FlattenRoots} */
const flattenRoots = (params, root = '') => {
  let hasRestElement = false;
  let hasPropertyRest = false;

  /**
   * @type {boolean[]}
   */
  const rests = [];

  /**
   * For each name, whether it is the rest element of an array
   * @type {boolean[]}
   */
  const restElements = [];

  const names = params.reduce(
    /**
     * @param {string[]} acc
     * @param {ParamInfo} cur
     * @returns {string[]}
     */
    (acc, cur) => {
      if (Array.isArray(cur)) {
        let nms;
        if (Array.isArray(cur[1])) {
          nms = cur[1];
        } else {
          if (cur[1].hasRestElement) {
            hasRestElement = true;
          }

          if (cur[1].hasPropertyRest) {
            hasPropertyRest = true;
          }

          nms = cur[1].names;
        }

        const flattened = flattenRoots(nms, root ? `${root}.${cur[0]}` : cur[0]);
        if (flattened.hasRestElement) {
          hasRestElement = true;
        }

        if (flattened.hasPropertyRest) {
          hasPropertyRest = true;
        }

        const inner = /** @type {string[]} */ ([
          root ? `${root}.${cur[0]}` : cur[0],
          ...flattened.names,
        ].filter(Boolean));
        rests.push(false, ...flattened.rests);
        restElements.push(false, ...flattened.restElements);

        return acc.concat(inner);
      }

      if (typeof cur === 'object') {
        if ('isRestProperty' in cur && cur.isRestProperty) {
          hasPropertyRest = true;
          rests.push(true);
        } else {
          rests.push(false);
        }

        const isRestElement = Boolean('restElement' in cur && cur.restElement);
        if (isRestElement) {
          hasRestElement = true;
        }

        // An array's rest element, not an object's rest property
        restElements.push(isRestElement && !rests.at(-1));

        acc.push(root ? `${root}.${String(cur.name)}` : String(cur.name));
      } else if (typeof cur !== 'undefined') {
        rests.push(false);
        restElements.push(false);
        acc.push(root ? `${root}.${cur}` : cur);
      }

      return acc;
    }, [],
  );

  return {
    hasPropertyRest,
    hasRestElement,
    names,
    restElements,
    rests,
  };
};

/**
 * The name of a property signature, with its quotes for a quoted key
 *   (`'aria-label'`), as for an object pattern
 * @param {import('@typescript-eslint/types').TSESTree.TSPropertySignature} propSignature
 * @returns {string}
 */
const getPropertySignatureKeyName = ({
  key,
}) => {
  return key.type === 'Literal' ?
    String(key.raw) :
    /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
      key
    ).name;
};

/**
 * @param {import('@typescript-eslint/types').TSESTree.TSIndexSignature|
 *  import('@typescript-eslint/types').TSESTree.TSConstructSignatureDeclaration|
 *  import('@typescript-eslint/types').TSESTree.TSCallSignatureDeclaration|
 *  import('@typescript-eslint/types').TSESTree.TSPropertySignature} propSignature
 * @returns {undefined|string|[string, string[]]}
 */
const getPropertiesFromPropertySignature = (propSignature) => {
  if (
    propSignature.type === 'TSIndexSignature' ||
    propSignature.type === 'TSConstructSignatureDeclaration' ||
    propSignature.type === 'TSCallSignatureDeclaration'
  ) {
    return undefined;
  }

  if (propSignature.typeAnnotation && propSignature.typeAnnotation.typeAnnotation.type === 'TSTypeLiteral') {
    return [
      getPropertySignatureKeyName(propSignature),
      propSignature.typeAnnotation.typeAnnotation.members.map((member) => {
        return /** @type {string} */ (
          getPropertiesFromPropertySignature(
            /** @type {import('@typescript-eslint/types').TSESTree.TSPropertySignature} */ (
              member
            ),
          )
        );
      }),
    ];
  }

  return getPropertySignatureKeyName(propSignature);
};

/**
 * The parameters of a function, or of the function which a method, a property
 * or a property signature holds.
 * @param {ESTreeOrTypeScriptNode} functionNode
 * @returns {import('@typescript-eslint/types').TSESTree.Parameter[]}
 */
const getFunctionParameters = (functionNode) => {
  return /** @type {import('@typescript-eslint/types').TSESTree.TSFunctionType} */ (
    /** @type {import('@typescript-eslint/types').TSESTree.TSPropertySignature} */ (
      functionNode
    ).typeAnnotation?.typeAnnotation
  )?.params ||
  /** @type {import('@typescript-eslint/types').TSESTree.FunctionDeclaration} */ (
    functionNode
  ).params ||
  /** @type {import('@typescript-eslint/types').TSESTree.MethodDefinition} */ (
    functionNode
  ).value?.params || [];
};

/**
 * @param {ESTreeOrTypeScriptNode|null} functionNode
 * @param {boolean} [checkDefaultObjects]
 * @param {boolean} [ignoreInterfacedParameters]
 * @throws {Error}
 * @returns {ParamNameInfo[]}
 */
const getFunctionParameterNames = (
  functionNode, checkDefaultObjects, ignoreInterfacedParameters,
) => {
  /* eslint-disable complexity -- Temporary */
  /**
   * @param {import('estree').Identifier|import('estree').AssignmentPattern|
   *   import('estree').ObjectPattern|import('estree').Property|
   *   import('estree').RestElement|import('estree').ArrayPattern|
   *   import('@typescript-eslint/types').TSESTree.TSParameterProperty|
   *   import('@typescript-eslint/types').TSESTree.Property|
   *   import('@typescript-eslint/types').TSESTree.RestElement|
   *   import('@typescript-eslint/types').TSESTree.Identifier|
   *   import('@typescript-eslint/types').TSESTree.ObjectPattern|
   *   import('@typescript-eslint/types').TSESTree.BindingName|
   *   import('@typescript-eslint/types').TSESTree.Parameter
   * } param
   * @param {boolean} [isProperty]
   * @returns {ParamNameInfo|[string, ParamNameInfo[]]}
   */
  const getParamName = (param, isProperty) => {
    /* eslint-enable complexity -- Temporary */
    // A TypeScript `this` parameter, whatever its type (e.g., `this: {a: T}`),
    //   whose properties are not parameters
    if (param.type === 'Identifier' && param.name === 'this') {
      return 'this';
    }

    const hasLeftTypeAnnotation = 'left' in param && 'typeAnnotation' in param.left;

    if ('typeAnnotation' in param || hasLeftTypeAnnotation) {
      if (ignoreInterfacedParameters && 'typeAnnotation' in param &&
        param.typeAnnotation) {
        // No-op
        return [
          undefined, {
            hasPropertyRest: false,
            hasRestElement: false,
            names: [],
            restElements: [],
            rests: [],
          },
        ];
      }

      const typeAnnotation = hasLeftTypeAnnotation ?
        /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
          param.left
        ).typeAnnotation :
        /** @type {import('@typescript-eslint/types').TSESTree.Identifier|import('@typescript-eslint/types').TSESTree.ObjectPattern} */
        (param).typeAnnotation;

      if (typeAnnotation?.typeAnnotation?.type === 'TSTypeLiteral') {
        const propertyNames = typeAnnotation.typeAnnotation.members.map((member) => {
          return getPropertiesFromPropertySignature(
            /** @type {import('@typescript-eslint/types').TSESTree.TSPropertySignature} */
            (member),
          );
        });

        const flattened = {
          ...flattenRoots(propertyNames),
          annotationParamName: 'name' in param ? param.name : undefined,
        };
        const hasLeftName = 'left' in param && 'name' in param.left;

        if ('name' in param || hasLeftName) {
          return [
            hasLeftName ?
              /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
                param.left
              ).name :
              /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
                param
              ).name,
            flattened,
          ];
        }

        return [
          undefined, flattened,
        ];
      }
    }

    if ('name' in param) {
      return param.name;
    }

    if ('left' in param && 'name' in param.left) {
      return param.left.name;
    }

    if (
      param.type === 'ObjectPattern' ||
      ('left' in param &&
      (
        param
      ).left.type === 'ObjectPattern')
    ) {
      const properties = /** @type {import('@typescript-eslint/types').TSESTree.ObjectPattern} */ (
        param
      ).properties ||
        /** @type {import('estree').ObjectPattern} */
        (
          /** @type {import('@typescript-eslint/types').TSESTree.AssignmentPattern} */ (
            param
          ).left
        )?.properties;
      const roots = properties.map((prop) => {
        return getParamName(prop, true);
      });

      return [
        undefined, flattenRoots(roots),
      ];
    }

    if (param.type === 'Property') {
      // A computed key held in a variable (`{[key]: a}`) is dynamic, so, as
      //   with other dynamic keys below, there is no name to document (the
      //   variable's name is not the property's name)
      if (param.computed && param.key.type === 'Identifier') {
        return undefined;
      }

      switch (param.value.type) {
        case 'ArrayPattern': {
          return [
          /** @type {import('estree').Identifier} */
            (param.key).name,
            /** @type {import('estree').ArrayPattern} */ (
              param.value
            ).elements.map((prop, idx) => {
              return {
                name: idx,
                restElement: prop?.type === 'RestElement',
              };
            }),
          ];
        }

        case 'ObjectPattern': {
          return [
          /** @type {import('estree').Identifier} */ (param.key).name,
            /** @type {import('estree').ObjectPattern} */ (
              param.value
            ).properties.map((prop) => {
              return /** @type {string|[string, string[]]} */ (getParamName(prop, isProperty));
            }),
          ];
        }

        case 'AssignmentPattern': {
          switch (param.value.left.type) {
            case 'ArrayPattern':
              return [
                /** @type {import('estree').Identifier} */
                (param.key).name,
                /** @type {import('estree').ArrayPattern} */ (
                  param.value.left
                ).elements.map((prop, idx) => {
                  return {
                    name: idx,
                    restElement: prop?.type === 'RestElement',
                  };
                }),
              ];
            case 'Identifier':
              // Default parameter
              if (checkDefaultObjects && param.value.right.type === 'ObjectExpression') {
                return [
                  /** @type {import('estree').Identifier} */ (
                    param.key
                  ).name,
                  param.value.right.properties.map((prop) => {
                    return /** @type {string} */ (getParamName(
                      /** @type {import('estree').Property} */
                      (prop),
                      isProperty,
                    ));
                  }),
                ];
              }

              break;
            case 'ObjectPattern':
              return [
                /** @type {import('estree').Identifier} */
                (param.key).name,
                /** @type {import('estree').ObjectPattern} */ (
                  param.value.left
                ).properties.map((prop) => {
                  return getParamName(prop, isProperty);
                }),
              ];
          }
        }
      }

      switch (param.key.type) {
        case 'Identifier':
          return param.key.name;

          // The key of an object could also be a string or number
        case 'Literal':
        /* c8 ignore next 2 -- `raw` may not be present in all parsers */
          return /** @type {string} */ (param.key.raw ||
          param.key.value);

          // case 'MemberExpression':
        default:
        // Todo: We should really create a structure (and a corresponding
        //   option analogous to `checkRestProperty`) which allows for
        //   (and optionally requires) dynamic properties to have a single
        //   line of documentation
          return undefined;
      }
    }

    if (
      param.type === 'ArrayPattern' ||
      /** @type {import('estree').AssignmentPattern} */ (
        param
      ).left?.type === 'ArrayPattern'
    ) {
      const elements = /** @type {import('estree').ArrayPattern} */ (
        param
      ).elements || /** @type {import('estree').ArrayPattern} */ (
        /** @type {import('estree').AssignmentPattern} */ (
          param
        ).left
      )?.elements;
      const roots = elements.map((prop, idx) => {
        return {
          name: `"${idx}"`,
          restElement: prop?.type === 'RestElement',
        };
      });

      return [
        undefined, flattenRoots(roots),
      ];
    }

    if ([
      'ExperimentalRestProperty', 'RestElement',
    ].includes(param.type)) {
      return {
        isRestProperty: isProperty,
        name: /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
          /** @type {import('@typescript-eslint/types').TSESTree.RestElement} */ (
            param
          // @ts-expect-error Ok
          ).argument).name ?? (param.argument.elements ?? []).flatMap((element) => {
          // `a`, `a = 1` or `...a`; a hole or a nested pattern has no name
          return (element?.left ?? element?.argument ?? element)?.name ?? [];
        }),
        restElement: true,
      };
    }

    if (param.type === 'TSParameterProperty') {
      return getParamName(
        /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
          /** @type {import('@typescript-eslint/types').TSESTree.TSParameterProperty} */ (
            param
          ).parameter
        ),
        true,
      );
    }

    throw new Error(`Unsupported function signature format: \`${param.type}\`.`);
  };

  if (!functionNode) {
    return [];
  }

  return getFunctionParameters(functionNode).map((param) => {
    return getParamName(param);
  });
};

/**
 * @param {ESTreeOrTypeScriptNode} functionNode
 * @returns {Integer}
 */
const hasParams = (functionNode) => {
  // Should also check `functionNode.value.params` if supporting `MethodDefinition`
  return /** @type {import('@typescript-eslint/types').TSESTree.FunctionDeclaration} */ (
    functionNode
  ).params.length;
};

/**
 * Gets all names of the target type, including those that refer to a path, e.g.
 * `foo` or `foo.bar`.
 * @param {import('comment-parser').Block} jsdoc
 * @param {string} targetTagName
 * @returns {{
 *   idx: Integer,
 *   name: string,
 *   type: string
 * }[]}
 */
const getJsdocTagsDeep = (jsdoc, targetTagName) => {
  const ret = [];
  for (const [
    idx,
    {
      name,
      tag,
      type,
    },
  ] of jsdoc.tags.entries()) {
    if (tag !== targetTagName) {
      continue;
    }

    ret.push({
      idx,
      name,
      type,
    });
  }

  return ret;
};

const modeWarnSettings = WarnSettings();

/**
 * @param {ParserMode|undefined} mode
 * @param {import('eslint').Rule.RuleContext} context
 * @returns {import('./tagNames.js').AliasedTags}
 */
const getTagNamesForMode = (mode, context) => {
  switch (mode) {
    case 'closure':
    case 'permissive':
      return closureTags;
    case 'jsdoc':
      return jsdocTags;
    case 'typescript':
      return typeScriptTags;
    default:
      if (!modeWarnSettings.hasBeenWarned(context, 'mode')) {
        context.report({
          loc: {
            end: {
              column: 1,
              line: 1,
            },
            start: {
              column: 1,
              line: 1,
            },
          },
          message: `Unrecognized value \`${mode}\` for \`settings.jsdoc.mode\`.`,
        });
        modeWarnSettings.markSettingAsWarned(context, 'mode');
      }

      // We'll avoid breaking too many other rules
      return jsdocTags;
  }
};

/**
 * @param {import('comment-parser').Spec} tg
 * @param {boolean} [returnArray]
 * @returns {string[]|string}
 */
const getTagDescription = (tg, returnArray) => {
  /**
   * @type {string[]}
   */
  const descriptions = [];
  tg.source.some(({
    tokens: {
      description,
      end,
      lineEnd,
      name,
      postDelimiter,
      postTag,
      tag,
      type,
    },
  }) => {
    // The space after the tag only belongs to the description when no type or
    //   name follows (otherwise it may be there to align these)
    const desc = (
      !name && !type && (tag ? postTag : postDelimiter) || ''

    // Remove space
    ).slice(1) +
        (description || '') + (lineEnd || '');

    if (end) {
      if (desc) {
        descriptions.push(desc);
      }

      return true;
    }

    descriptions.push(desc);

    return false;
  });

  return returnArray ? descriptions : descriptions.join('\n');
};

/**
 * @typedef {{
 *   report: (descriptor: import('eslint').Rule.ReportDescriptor) => void
 * }} Reporter
 */

/**
 * @param {string} name
 * @param {ParserMode|undefined} mode
 * @param {TagNamePreference} tagPreference
 * @param {import('eslint').Rule.RuleContext} context
 * @returns {string|false|{
 *   message: string;
 *   replacement?: string|undefined;
 * }}
 */
const findPreferredTagName = (
  name,
  mode,
  tagPreference = {},
  // @ts-expect-error Just a no-op
  // eslint-disable-next-line unicorn/no-object-as-default-parameter -- Ok
  context = {
    report () {
      // No-op
    },
  },
) => {
  const prefValues = Object.values(tagPreference);
  if (prefValues.includes(name) || prefValues.some((prefVal) => {
    return prefVal && typeof prefVal === 'object' && prefVal.replacement === name;
  })) {
    return name;
  }

  // Allow keys to have a 'tag ' prefix to avoid upstream bug in ESLint
  // that disallows keys that conflict with Object.prototype,
  // e.g. 'tag constructor' for 'constructor':
  // https://github.com/eslint/eslint/issues/13289
  // https://github.com/gajus/eslint-plugin-jsdoc/issues/537
  const tagPreferenceFixed = Object.fromEntries(
    Object
      .entries(tagPreference)
      .map(([
        key,
        value,
      ]) => {
        return [
          key.replace(/^tag /v, ''), value,
        ];
      }),
  );

  if (Object.hasOwn(tagPreferenceFixed, name)) {
    return tagPreferenceFixed[name];
  }

  const tagNames = getTagNamesForMode(mode, context);

  const preferredTagName = Object.entries(tagNames).find(([
    , aliases,
  ]) => {
    return aliases.includes(name);
  })?.[0];
  if (preferredTagName) {
    // An alias is the same tag, so a preference for that tag (e.g., blocking
    //   it) applies to the alias too
    if (Object.hasOwn(tagPreferenceFixed, preferredTagName)) {
      return tagPreferenceFixed[preferredTagName];
    }

    return preferredTagName;
  }

  return name;
};

/** @type {TagNamePreference} */
const noPreference = {};
const knownModes = new Set([
  'closure', 'jsdoc', 'permissive', 'typescript',
]);

/**
 * The preferred names found, for each `tagNamePreference` setting and mode.
 * @type {WeakMap<object, Map<string, Map<string, any>>>}
 */
const preferredTagNames = new WeakMap();

/** @type {typeof findPreferredTagName} */
const getPreferredTagNameSimple = (name, mode, tagNamePreference, context) => {
  const tagPreference = tagNamePreference ?? noPreference;
  // An unknown mode is reported each time
  if (!mode || !knownModes.has(mode)) {
    return findPreferredTagName(name, mode, tagPreference, context);
  }

  let byMode = preferredTagNames.get(tagPreference);
  if (!byMode) {
    byMode = new Map();
    preferredTagNames.set(tagPreference, byMode);
  }

  let byName = byMode.get(mode);
  if (!byName) {
    byName = new Map();
    byMode.set(mode, byName);
  }

  let preferred = byName.get(name);
  if (preferred === undefined) {
    preferred = findPreferredTagName(name, mode, tagPreference, context);
    byName.set(name, preferred);
  }

  return preferred;
};

/** @type {WeakMap<object, Set<string>>} */
const validTagNamesCache = new WeakMap();

/**
 * @param {import('eslint').Rule.RuleContext} context
 * @param {ParserMode|undefined} mode
 * @param {string} name
 * @param {string[]} definedTags
 * @returns {boolean}
 */
const isValidTag = (
  context,
  mode,
  name,
  definedTags,
) => {
  const tagNames = getTagNamesForMode(mode, context);

  let validTagNames = validTagNamesCache.get(tagNames);
  if (!validTagNames) {
    validTagNames = new Set(Object.keys(tagNames).concat(Object.values(tagNames).flat()));
    validTagNamesCache.set(tagNames, validTagNames);
  }

  return validTagNames.has(name) || definedTags.includes(name);
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {string} targetTagName
 * @returns {boolean}
 */
const hasTag = (jsdoc, targetTagName) => {
  const targetTagLower = targetTagName.toLowerCase();

  return jsdoc.tags.some((doc) => {
    return doc.tag.toLowerCase() === targetTagLower;
  });
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {(tag: import('@es-joy/jsdoccomment').JsdocTagWithInline) => boolean} filter
 * @returns {import('@es-joy/jsdoccomment').JsdocTagWithInline[]}
 */
const filterTags = (jsdoc, filter) => {
  return jsdoc.tags.filter((tag) => {
    return filter(tag);
  });
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {string} tagName
 * @returns {import('comment-parser').Spec[]}
 */
const getTags = (jsdoc, tagName) => {
  return filterTags(jsdoc, (item) => {
    return item.tag === tagName;
  });
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {{
 *   tagName: string,
 *   context?: import('eslint').Rule.RuleContext,
 *   mode?: ParserMode,
 *   report?: import('./iterateJsdoc.js').Report
 *   tagNamePreference?: TagNamePreference
 *   skipReportingBlockedTag?: boolean,
 *   allowObjectReturn?: boolean,
 *   defaultMessage?: string,
 * }} cfg
 * @returns {string|undefined|false|{
 *   message: string;
 *   replacement?: string|undefined;
 * }|{
 *   blocked: true,
 *   tagName: string
 * }}
 */
const getPreferredTagName = (jsdoc, {
  allowObjectReturn = false,
  context,
  tagName,
  defaultMessage = `Unexpected tag \`@${tagName}\``,
  mode,
  report = () => {},
  skipReportingBlockedTag = false,
  tagNamePreference,
}) => {
  const ret = getPreferredTagNameSimple(tagName, mode, tagNamePreference, context);
  const isObject = ret && typeof ret === 'object';
  if (hasTag(jsdoc, tagName) && (ret === false || isObject && !ret.replacement)) {
    if (skipReportingBlockedTag) {
      return {
        blocked: true,
        tagName,
      };
    }

    const message = isObject && ret.message || defaultMessage;
    report(message, null, getTags(jsdoc, tagName)[0]);

    return false;
  }

  return isObject && !allowObjectReturn ? ret.replacement : ret;
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {string} tagName
 * @param {(
 *   matchingJsdocTag: import('@es-joy/jsdoccomment').JsdocTagWithInline,
 *   targetTagName: string
 * ) => void} arrayHandler
 * @param {object} cfg
 * @param {import('eslint').Rule.RuleContext} [cfg.context]
 * @param {ParserMode} [cfg.mode]
 * @param {import('./iterateJsdoc.js').Report} [cfg.report]
 * @param {TagNamePreference} [cfg.tagNamePreference]
 * @param {boolean} [cfg.skipReportingBlockedTag]
 * @returns {void}
 */
const forEachPreferredTag = (
  jsdoc, tagName, arrayHandler,
  {
    context,
    mode,
    report,
    skipReportingBlockedTag = false,
    tagNamePreference,
  } = {},
) => {
  const targetTagName = /** @type {string|false} */ (
    getPreferredTagName(jsdoc, {
      context,
      mode,
      report,
      skipReportingBlockedTag,
      tagName,
      tagNamePreference,
    })
  );
  if (!targetTagName ||
    skipReportingBlockedTag && targetTagName && typeof targetTagName === 'object'
  ) {
    return;
  }

  const matchingJsdocTags = jsdoc.tags.filter(({
    tag,
  }) => {
    return tag === targetTagName;
  });

  for (const matchingJsdocTag of matchingJsdocTags) {
    arrayHandler(
      /**
       * @type {import('@es-joy/jsdoccomment').JsdocTagWithInline}
       */ (
        matchingJsdocTag
      ), targetTagName,
    );
  }
};

/**
 * Get all inline tags and inline tags in tags
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @returns {(import('comment-parser').Spec|
 *   import('@es-joy/jsdoccomment').JsdocInlineTagNoType & {
 *     line?: number | undefined; column?: number | undefined;
 *   })[]}
 */
const getInlineTags = (jsdoc) => {
  return [
    ...jsdoc.inlineTags.map((inlineTag) => {
      // Tags don't have source or line numbers, so add before returning
      let line = -1;
      for (const {
        tokens: {
          description,
        },
      } of jsdoc.source) {
        line++;
        if (description && description.includes(`{@${inlineTag.tag}`)) {
          break;
        }
      }

      return {
        ...inlineTag,
        line,
      };
    }),
    ...jsdoc.tags.flatMap((tag) => {
      return tag.inlineTags.map((inlineTag) => {
        /** @type {import('./iterateJsdoc.js').Integer} */
        let line = 0;
        for (const {
          number,
          tokens: {
            description,
          },
        } of tag.source) {
          if (description && description.includes(`{@${inlineTag.tag}`)) {
            line = number;
            break;
          }
        }

        return {
          ...inlineTag,
          line,
        };
      });
    }),
  ];
};

/**
 * Get all tags, inline tags and inline tags in tags
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @returns {(import('comment-parser').Spec|
 *   import('@es-joy/jsdoccomment').JsdocInlineTagNoType & {
 *     line?: number | undefined; column?: number | undefined;
 *   })[]}
 */
const getAllTags = (jsdoc) => {
  return [
    ...jsdoc.tags,
    ...getInlineTags(jsdoc),
  ];
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {string[]} targetTagNames
 * @returns {boolean}
 */
const hasATag = (jsdoc, targetTagNames) => {
  return targetTagNames.some((targetTagName) => {
    return hasTag(jsdoc, targetTagName);
  });
};

/**
 * Collect union members through parentheses without descending into other
 * types such as `Array<undefined>`.
 * @param {import('jsdoc-type-pratt-parser').RootResult} type
 * @returns {import('jsdoc-type-pratt-parser').RootResult[]}
 */
const getTopLevelUnionMembers = (type) => {
  if (type.type === 'JsdocTypeParenthesis') {
    return getTopLevelUnionMembers(type.element);
  }

  if (type.type === 'JsdocTypeUnion') {
    return type.elements.flatMap(getTopLevelUnionMembers);
  }

  return [
    type,
  ];
};

/**
 * Checks if the JSDoc comment has an undefined type.
 * @param {import('comment-parser').Spec|null|undefined} tag
 *   the tag which should be checked.
 * @param {ParserMode} mode
 * @returns {boolean}
 *   true in case a defined type is undeclared; otherwise false.
 */
const mayBeUndefinedTypeTag = (tag, mode) => {
  // The function should not continue in the event the type is not defined...
  if (typeof tag === 'undefined' || tag === null) {
    return true;
  }

  // .. same applies if it declares an `{undefined}` or `{void}` type
  const tagType = tag.type.trim();

  // Exit early if matching
  if (
    tagType === 'undefined' || tagType === 'void' ||
    tagType === '*' || tagType === 'any'
  ) {
    return true;
  }

  // Only a union or a type in parentheses needs a look inside
  if (!(/[\(\|]/v).test(tagType)) {
    return false;
  }

  const parsedTypes = parseReadOnlyType(tagType, mode, 'try');

  // We do not traverse deeply as it could be, e.g., `Promise<void>`
  return Boolean(parsedTypes && getTopLevelUnionMembers(parsedTypes).some((elem) => {
    return elem.type === 'JsdocTypeUndefined' ||
      elem.type === 'JsdocTypeName' && elem.value === 'void';
  }));
};

/**
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} map
 * @param {string} tag
 * @returns {Map<string, string|string[]|boolean|undefined>}
 */
const ensureMap = (map, tag) => {
  if (!map.has(tag)) {
    map.set(tag, new Map());
  }

  return /** @type {Map<string, string | boolean>} */ (map.get(tag));
};

/**
 * @param {import('./iterateJsdoc.js').StructuredTags} structuredTags
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {void}
 */
const overrideTagStructure = (structuredTags, tagMap = tagStructure) => {
  for (const [
    tag,
    {
      name,
      required = [],
      type,
    },
  ] of Object.entries(structuredTags)) {
    const tagStruct = ensureMap(tagMap, tag);

    tagStruct.set('namepathRole', name);
    tagStruct.set('typeAllowed', type);

    const requiredName = required.includes('name');
    if (requiredName && name === false) {
      throw new Error('Cannot add "name" to `require` with the tag\'s `name` set to `false`');
    }

    tagStruct.set('nameRequired', requiredName);

    const requiredType = required.includes('type');
    if (requiredType && type === false) {
      throw new Error('Cannot add "type" to `require` with the tag\'s `type` set to `false`');
    }

    tagStruct.set('typeRequired', requiredType);

    const typeOrNameRequired = required.includes('typeOrNameRequired');
    if (typeOrNameRequired && name === false) {
      throw new Error('Cannot add "typeOrNameRequired" to `require` with the tag\'s `name` set to `false`');
    }

    if (typeOrNameRequired && type === false) {
      throw new Error('Cannot add "typeOrNameRequired" to `require` with the tag\'s `type` set to `false`');
    }

    tagStruct.set('typeOrNameRequired', typeOrNameRequired);
  }
};

/**
 * The tag structures built, for each mode and `structuredTags` setting: they
 *   are read-only once built, and rules would otherwise rebuild the same
 *   table for every rule and file.
 * @type {Map<ParserMode, {
 *   byStructuredTags: WeakMap<object, import('./getDefaultTagStructureForMode.js').TagStructure>,
 *   plain?: import('./getDefaultTagStructureForMode.js').TagStructure
 * }>}
 */
const tagStructureCache = new Map();

/**
 * @param {ParserMode} mode
 * @param {import('./iterateJsdoc.js').StructuredTags|undefined} structuredTags
 * @param {(tagStruct: import('./getDefaultTagStructureForMode.js').TagStructure) => void} onBuild
 *   Gets the new table before the settings are applied (they may throw)
 * @returns {import('./getDefaultTagStructureForMode.js').TagStructure}
 */
const getCachedTagStructure = (mode, structuredTags, onBuild) => {
  let entry = tagStructureCache.get(mode);
  if (!entry) {
    entry = {
      byStructuredTags: new WeakMap(),
    };
    tagStructureCache.set(mode, entry);
  }

  const plain = !structuredTags || !Object.keys(structuredTags).length;
  const cached = plain ?
    entry.plain :
    entry.byStructuredTags.get(/** @type {object} */ (structuredTags));
  if (cached) {
    return cached;
  }

  const tagStruct = getDefaultTagStructureForMode(mode);
  onBuild(tagStruct);
  // A setting that throws is not cached, so it is reported every time
  /* c8 ignore next -- Guard: the settings always give an object */
  overrideTagStructure(structuredTags ?? {}, tagStruct);
  if (plain) {
    entry.plain = tagStruct;
  } else {
    entry.byStructuredTags.set(/** @type {object} */ (structuredTags), tagStruct);
  }

  return tagStruct;
};

/**
 * @param {ParserMode} mode
 * @param {import('./iterateJsdoc.js').StructuredTags} [structuredTags]
 * @returns {void}
 */
const setTagStructure = (mode, structuredTags) => {
  tagStructure = getCachedTagStructure(mode, structuredTags, (tagStruct) => {
    tagStructure = tagStruct;
  });
};

/**
 * @param {ParserMode} mode
 * @param {import('./iterateJsdoc.js').StructuredTags} structuredTags
 * @returns {import('./getDefaultTagStructureForMode.js').TagStructure}
 */
const getTagStructureForMode = (mode, structuredTags) => {
  /** @type {import('./getDefaultTagStructureForMode.js').TagStructure|undefined} */
  let built;
  try {
    return getCachedTagStructure(mode, structuredTags, (tagStruct) => {
      built = tagStruct;
    });
  /* c8 ignore next 3 */
  } catch {
    return /** @type {import('./getDefaultTagStructureForMode.js').TagStructure} */ (built);
  }
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const isNameOrNamepathDefiningTag = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  return /** @type {(string|boolean|undefined)[]} */ ([
    'name-defining',
    'namepath-defining',
  ]).includes(/** @type {string|boolean|undefined} */ (
    tagStruct.get('namepathRole')));
};

/**
 * The JSDoc comments of each file (and fix pass), as rules such as `no-undefined-types` ask for all blocks of the
 *   file once per JSDoc block they check.
 * @type {WeakMap<object, import('estree').Comment[]>}
 */
const jsdocCommentsCache = new WeakMap();

/**
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {import('@es-joy/jsdoccomment').JsdocBlockWithInline[]} Not to be
 *   changed, as the rules share them
 */
const getJSDocCommentBlocks = (sourceCode) => {
  let comments = jsdocCommentsCache.get(getFileKey(sourceCode));
  if (!comments) {
    comments = sourceCode.getAllComments().filter((comment) => {
      return (/^\*[^*]/v).test(comment.value);
    });
    jsdocCommentsCache.set(getFileKey(sourceCode), comments);
  }

  return comments.map((comment) => {
    return getParsedBlock(comment);
  });
};

/**
 * Whether a tag defines a name of the document (e.g., `@typedef`), unlike
 *   `@param` and `@property`, which define names within their block.
 * @param {string} tag
 * @returns {boolean}
 */
const isDocumentNamepathDefiningTag = (tag) => {
  return isNameOrNamepathDefiningTag(tag) && ![
    'arg',
    'argument',
    'param',
    'prop',
    'property',
  ].includes(tag);
};

/**
 * @type {WeakMap<object, Map<import('./getDefaultTagStructureForMode.js').TagStructure, import('comment-parser').Spec[]>>}
 */
const documentTagsCache = new WeakMap();

/**
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {import('comment-parser').Spec[]}
 */
const getDocumentNamepathDefiningTags = (sourceCode) => {
  let byStructure = documentTagsCache.get(getFileKey(sourceCode));
  if (!byStructure) {
    byStructure = new Map();
    documentTagsCache.set(getFileKey(sourceCode), byStructure);
  }

  let tags = byStructure.get(tagStructure);
  if (!tags) {
    // Copies, as a fixer may change the block later
    tags = getJSDocCommentBlocks(sourceCode)
      .flatMap((doc) => {
        return doc.tags.filter(({
          tag,
        }) => {
          return isDocumentNamepathDefiningTag(tag);
        }).map((tag) => {
          return {
            ...tag,
          };
        });
      });
    byStructure.set(tagStructure, tags);
  }

  return tags;
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const isNamepathReferencingTag = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);
  return tagStruct.get('namepathRole') === 'namepath-referencing';
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const isNamepathOrUrlReferencingTag = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);
  return tagStruct.get('namepathRole') === 'namepath-or-url-referencing';
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean|undefined}
 */
const tagMustHaveTypePosition = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  return /** @type {boolean|undefined} */ (tagStruct.get('typeRequired'));
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean|string}
 */
const tagMightHaveTypePosition = (tag, tagMap = tagStructure) => {
  if (tagMustHaveTypePosition(tag, tagMap)) {
    return true;
  }

  const tagStruct = ensureMap(tagMap, tag);

  const ret = /** @type {boolean|undefined} */ (tagStruct.get('typeAllowed'));

  return ret === undefined ? true : ret;
};

const namepathTypes = new Set([
  'name-defining', 'namepath-defining',
  'namepath-referencing',
]);

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const tagMightHaveNamePosition = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  const ret = tagStruct.get('namepathRole');

  return ret === undefined ? true : Boolean(ret);
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const tagMightHaveNameOrNamepath = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  const nampathRole = tagStruct.get('namepathRole');

  return nampathRole !== false &&
    namepathTypes.has(/** @type {string} */ (nampathRole));
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const tagMightHaveNamepath = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  const nampathRole = tagStruct.get('namepathRole');

  return nampathRole !== false &&
    [
      'namepath-defining',
      'namepath-referencing',
    ].includes(/** @type {string} */ (nampathRole));
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const tagMightHaveName = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  const nampathRole = tagStruct.get('namepathRole');

  return nampathRole !== false &&
    nampathRole === 'name-defining';
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean|undefined}
 */
const tagMustHaveNamePosition = (tag, tagMap = tagStructure) => {
  const tagStruct = ensureMap(tagMap, tag);

  return /** @type {boolean|undefined} */ (tagStruct.get('nameRequired'));
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean}
 */
const tagMightHaveEitherTypeOrNamePosition = (tag, tagMap) => {
  return Boolean(tagMightHaveTypePosition(tag, tagMap)) || tagMightHaveNameOrNamepath(tag, tagMap);
};

/**
 * @param {string} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean|undefined}
 */
const tagMustHaveEitherTypeOrNamePosition = (tag, tagMap) => {
  const tagStruct = ensureMap(tagMap, tag);

  return /** @type {boolean} */ (tagStruct.get('typeOrNameRequired'));
};

/**
 * @param {import('comment-parser').Spec} tag
 * @param {import('./getDefaultTagStructureForMode.js').TagStructure} tagMap
 * @returns {boolean|undefined}
 */
const tagMissingRequiredTypeOrNamepath = (tag, tagMap = tagStructure) => {
  const mustHaveTypePosition = tagMustHaveTypePosition(tag.tag, tagMap);
  const mightHaveTypePosition = tagMightHaveTypePosition(tag.tag, tagMap);
  const hasTypePosition = mightHaveTypePosition && Boolean(tag.type);
  const hasNameOrNamepathPosition = (
    tagMustHaveNamePosition(tag.tag, tagMap) ||
    tagMightHaveNameOrNamepath(tag.tag, tagMap)
  ) && Boolean(tag.name);
  const mustHaveEither = tagMustHaveEitherTypeOrNamePosition(tag.tag, tagMap);
  const hasEither = tagMightHaveEitherTypeOrNamePosition(tag.tag, tagMap) &&
    (hasTypePosition || hasNameOrNamepathPosition);

  return mustHaveEither && !hasEither && !mustHaveTypePosition;
};

/* eslint-disable complexity -- Temporary */
/**
 * @param {ESTreeOrTypeScriptNode|null|undefined} node
 * @param {boolean} [checkYieldReturnValue]
 * @returns {boolean}
 */
const hasNonFunctionYield = (node, checkYieldReturnValue) => {
  /* eslint-enable complexity -- Temporary */
  if (!node) {
    return false;
  }

  switch (node.type) {
    case 'ArrayExpression':

    case 'ArrayPattern':
      return node.elements.some((element) => {
        return hasNonFunctionYield(element, checkYieldReturnValue);
      });
    case 'AssignmentExpression':
    case 'BinaryExpression':
    case 'LogicalExpression': {
      return hasNonFunctionYield(node.left, checkYieldReturnValue) ||
      hasNonFunctionYield(node.right, checkYieldReturnValue);
    }

    case 'AssignmentPattern':
      return hasNonFunctionYield(node.right, checkYieldReturnValue);
    case 'AwaitExpression':
      return hasNonFunctionYield(node.argument, checkYieldReturnValue);
    case 'BlockStatement': {
      return node.body.some((bodyNode) => {
        return ![
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ].includes(bodyNode.type) && hasNonFunctionYield(
          bodyNode, checkYieldReturnValue,
        );
      });
    }

    /* c8 ignore next 2 -- In Babel? */
    case 'CallExpression':
    case 'NewExpression':
    // @ts-expect-error In Babel?
    case 'OptionalCallExpression':
      // The callee too: `(yield getHandler())(event)`
      return hasNonFunctionYield(node.callee, checkYieldReturnValue) ||
        node.arguments.some((element) => {
          return hasNonFunctionYield(element, checkYieldReturnValue);
        });
    case 'ChainExpression':
    case 'ExpressionStatement':
    // A type around the value: `(yield call()) as User`
    case 'TSAsExpression':
    case 'TSNonNullExpression':
    case 'TSSatisfiesExpression':
    case 'TSTypeAssertion': {
      return hasNonFunctionYield(node.expression, checkYieldReturnValue);
    }

    /* c8 ignore next 2 -- In Babel? */
    // @ts-expect-error In Babel?
    case 'ClassProperty':

    /* c8 ignore next 2 -- In Babel? */
      // @ts-expect-error In Babel?
    case 'ObjectProperty':
    /* c8 ignore next 2 -- In Babel? */
    case 'Property':

    case 'PropertyDefinition':
      return node.computed && hasNonFunctionYield(node.key, checkYieldReturnValue) ||
      hasNonFunctionYield(node.value, checkYieldReturnValue);

    case 'ConditionalExpression':

    case 'IfStatement': {
      return hasNonFunctionYield(node.test, checkYieldReturnValue) ||
      hasNonFunctionYield(node.consequent, checkYieldReturnValue) ||
      hasNonFunctionYield(node.alternate, checkYieldReturnValue);
    }

    case 'DoWhileStatement':
    case 'WhileStatement': {
      return hasNonFunctionYield(node.test, checkYieldReturnValue) ||
        hasNonFunctionYield(node.body, checkYieldReturnValue);
    }

    case 'ForInStatement':
    case 'ForOfStatement': {
      return hasNonFunctionYield(node.right, checkYieldReturnValue) ||
        hasNonFunctionYield(node.body, checkYieldReturnValue);
    }

    case 'ForStatement': {
      return hasNonFunctionYield(node.init, checkYieldReturnValue) ||
        hasNonFunctionYield(node.test, checkYieldReturnValue) ||
        hasNonFunctionYield(node.update, checkYieldReturnValue) ||
        hasNonFunctionYield(node.body, checkYieldReturnValue);
    }

    /* c8 ignore next 2 -- In Babel? */
    // @ts-expect-error In Babel?
    case 'Import':
    case 'ImportExpression':
      return hasNonFunctionYield(node.source, checkYieldReturnValue);

    case 'LabeledStatement':
    case 'WithStatement': {
      return hasNonFunctionYield(node.body, checkYieldReturnValue);
    }

    // ?.
    /* c8 ignore next 2 -- In Babel? */
    case 'MemberExpression':
    // @ts-expect-error In Babel?
    case 'OptionalMemberExpression':
      return hasNonFunctionYield(node.object, checkYieldReturnValue) ||
      hasNonFunctionYield(node.property, checkYieldReturnValue);

    case 'ObjectExpression':
    case 'ObjectPattern':
      return node.properties.some((property) => {
        return hasNonFunctionYield(property, checkYieldReturnValue);
      });
      /* c8 ignore next 2 -- In Babel? */
      // @ts-expect-error In Babel?
    case 'ObjectMethod':
    /* c8 ignore next 6 -- In Babel? */
    // @ts-expect-error In Babel?
      return node.computed && hasNonFunctionYield(node.key, checkYieldReturnValue) ||
      // @ts-expect-error In Babel?
      node.arguments.some((nde) => {
        return hasNonFunctionYield(nde, checkYieldReturnValue);
      });
    case 'ReturnStatement': {
      if (node.argument === null) {
        return false;
      }

      return hasNonFunctionYield(node.argument, checkYieldReturnValue);
    }

    // Comma
    case 'SequenceExpression':

    case 'TemplateLiteral':
      return node.expressions.some((subExpression) => {
        return hasNonFunctionYield(subExpression, checkYieldReturnValue);
      });
    case 'SpreadElement':
    case 'ThrowStatement':
    case 'UnaryExpression':
      return hasNonFunctionYield(node.argument, checkYieldReturnValue);

    case 'SwitchStatement': {
      return hasNonFunctionYield(node.discriminant, checkYieldReturnValue) ||
        node.cases.some((someCase) => {
          return someCase.consequent.some((nde) => {
            return hasNonFunctionYield(nde, checkYieldReturnValue);
          });
        });
    }

    case 'TaggedTemplateExpression':
      return hasNonFunctionYield(node.quasi, checkYieldReturnValue);

    case 'TryStatement': {
      return hasNonFunctionYield(node.block, checkYieldReturnValue) ||
      hasNonFunctionYield(
        node.handler && node.handler.body, checkYieldReturnValue,
      ) ||
      hasNonFunctionYield(
        /** @type {import('@typescript-eslint/types').TSESTree.BlockStatement} */
        (node.finalizer),
        checkYieldReturnValue,
      );
    }

    case 'VariableDeclaration': {
      return node.declarations.some((nde) => {
        return hasNonFunctionYield(nde, checkYieldReturnValue);
      });
    }

    case 'VariableDeclarator': {
      return hasNonFunctionYield(node.id, checkYieldReturnValue) ||
      hasNonFunctionYield(node.init, checkYieldReturnValue);
    }

    case 'YieldExpression': {
      if (checkYieldReturnValue) {
        if (
        /** @type {import('eslint').Rule.Node} */ (
            node
          ).parent?.type === 'VariableDeclarator'
        ) {
          return true;
        }

        return false;
      }

      // void return does not count.
      if (node.argument === null) {
        return false;
      }

      return true;
    }

    default: {
      return false;
    }
  }
};

/**
 * Checks if a node has a return statement. Void return does not count.
 * @param {ESTreeOrTypeScriptNode} node
 * @param {boolean} [checkYieldReturnValue]
 * @returns {boolean}
 */
const hasYieldValue = (node, checkYieldReturnValue) => {
  return /** @type {import('@typescript-eslint/types').TSESTree.FunctionDeclaration} */ (
    node
  ).generator && (
    /** @type {import('@typescript-eslint/types').TSESTree.FunctionDeclaration} */ (
      node
    ).expression || hasNonFunctionYield(
      /** @type {import('@typescript-eslint/types').TSESTree.FunctionDeclaration} */
      (node).body,
      checkYieldReturnValue,
    )
  );
};

/**
 * Checks if a node has a throws statement.
 * @param {ESTreeOrTypeScriptNode|null|undefined} node
 * @param {boolean} [innerFunction]
 * @returns {boolean}
 */
const hasThrowValue = (node, innerFunction) => {
  if (!node) {
    return false;
  }

  // There are cases where a function may execute its inner function which
  //   throws, but we're treating functions atomically rather than trying to
  //   follow them
  switch (node.type) {
    case 'ArrowFunctionExpression':
    case 'FunctionDeclaration':
    case 'FunctionExpression': {
      return !innerFunction && !node.async && hasThrowValue(node.body, true);
    }

    case 'BlockStatement': {
      return node.body.some((bodyNode) => {
        return bodyNode.type !== 'FunctionDeclaration' && hasThrowValue(bodyNode);
      });
    }

    // A function called right where it is defined runs its body here; an
    //   `async` one rejects instead, and a generator only runs when iterated.
    case 'CallExpression': {
      const {
        callee,
      } = node;

      return (callee.type === 'ArrowFunctionExpression' || callee.type === 'FunctionExpression') &&
        !callee.async && !callee.generator && hasThrowValue(callee.body);
    }

    case 'DoWhileStatement':
    case 'ForInStatement':
    case 'ForOfStatement':
    case 'ForStatement':
    case 'LabeledStatement':
    case 'WhileStatement':
    case 'WithStatement': {
      return hasThrowValue(node.body);
    }

    case 'ExpressionStatement': {
      return hasThrowValue(node.expression);
    }

    case 'IfStatement': {
      return hasThrowValue(node.consequent) || hasThrowValue(node.alternate);
    }

    case 'SwitchStatement': {
      return node.cases.some(
        (someCase) => {
          return someCase.consequent.some((nde) => {
            return hasThrowValue(nde);
          });
        },
      );
    }

    case 'ThrowStatement': {
      return true;
    }

    // A throw in the `try` block escapes only when there is no `catch`; one in
    //   the `catch` or `finally` block always does.
    case 'TryStatement': {
      return (!node.handler && hasThrowValue(node.block)) ||
        hasThrowValue(node.handler && node.handler.body) ||
        hasThrowValue(node.finalizer);
    }

    default: {
      return false;
    }
  }
};

/**
 * @param {string} tag
 */
/*
const isInlineTag = (tag) => {
  return /^(@link|@linkcode|@linkplain|@tutorial) /v.test(tag);
};
*/

/**
 * Splits a `@template` tag's names on commas that separate template entries,
 * ignoring commas nested within a type expression so that default values such
 * as `[T=Record<string, unknown>]` are not split apart.
 *
 * Only `<`, `(` and `{` are treated as nesting: a comma within them is part of
 * a type (generic arguments, function params, object type). Square brackets are
 * deliberately not counted, since `[...]` is the optional/default wrapper in
 * which commas do separate entries, e.g. `[T=string, U=number]`.
 * @param {string} str
 * @returns {string[]}
 */
const splitTopLevelCommas = (str) => {
  const parts = [];
  let depth = 0;
  let current = '';
  for (const char of str) {
    if (char === '<' || char === '{' || char === '(') {
      depth++;
    } else if (char === '>' || char === '}' || char === ')') {
      depth = Math.max(0, depth - 1);
    }

    if (char === ',' && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  parts.push(current);

  return parts;
};

/**
 * Parses GCC Generic/Template types
 * @see {@link https://github.com/google/closure-compiler/wiki/Generic-Types}
 * @see {@link https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html#template}
 * @param {import('comment-parser').Spec} tag
 * @returns {string[]}
 */
const parseClosureTemplateTag = (tag) => {
  return splitTopLevelCommas(tag.name)
    .map((type) => {
      const trimmed = type.trim();
      const defaultIndex = trimmed.indexOf('=');

      // Without a default, the name is kept as is
      return defaultIndex === -1 ?
        trimmed :
        trimmed.slice(0, defaultIndex).replace(/^\[/v, '').trim();
    });
};

/**
 * Gets the default types of GCC Generic/Template types, e.g., `T[]` for
 *   `@template [U=T[]]`
 * @param {import('comment-parser').Spec} tag
 * @returns {string[]}
 */
const getClosureTemplateTagDefaults = (tag) => {
  return splitTopLevelCommas(tag.name)
    .map((type) => {
      return type.trim().replace(/^\[?[^=]*(?:=(?<dflt>.*?)\]?)?$/v, '$<dflt>').trim();
    })
    .filter(Boolean);
};

/**
 * @typedef {true|string[]} DefaultContexts
 */

/**
 * Checks user option for `contexts` array, defaulting to
 * contexts designated by the rule. Returns an array of
 * ESTree AST types, indicating allowable contexts.
 * @param {import('eslint').Rule.RuleContext} context
 * @param {DefaultContexts|undefined} defaultContexts
 * @param {{
 *   contexts?: import('./iterateJsdoc.js').Context[]
 * }} settings
 * @returns {(string|import('./iterateJsdoc.js').ContextObject)[]}
 */
const enforcedContexts = (context, defaultContexts, settings) => {
  const contexts = context.options[0]?.contexts || settings.contexts || (defaultContexts === true ? [
    'ArrowFunctionExpression',
    'FunctionDeclaration',
    'FunctionExpression',
    'TSDeclareFunction',
  ] : defaultContexts);

  return contexts;
};

/**
 * @param {import('./iterateJsdoc.js').Context[]} contexts
 * @param {import('./iterateJsdoc.js').CheckJsdoc} checkJsdoc
 * @param {import('@es-joy/jsdoccomment').CommentHandler} [handler]
 * @param {boolean} [convertAny]
 * @returns {import('eslint').Rule.RuleListener}
 */
const getContextObject = (contexts, checkJsdoc, handler, convertAny) => {
  /** @type {import('eslint').Rule.RuleListener} */
  const properties = {};

  for (const [
    idx,
    prop,
  ] of contexts.entries()) {
    /** @type {string} */
    let property;

    /** @type {(node: import('eslint').Rule.Node) => void} */
    let value;

    if (typeof prop === 'object') {
      const selInfo = {
        lastIndex: idx,
        selector: prop.context,
      };
      if (prop.comment && !handler) {
        throw new Error(
          'The `comment` property of a `contexts` entry (e.g., one from ' +
          '`settings.jsdoc.contexts`) is not supported by this rule; give the ' +
          'rule its own `contexts` option instead.',
        );
      }

      if (prop.comment) {
        property = /** @type {string} */ (prop.context);
        value = checkJsdoc.bind(
          null,
          {
            ...selInfo,
            comment: prop.comment,
          },
          /**
           * @type {(jsdoc: import('@es-joy/jsdoccomment').JsdocBlockWithInline) => boolean}
           */
          (/** @type {import('@es-joy/jsdoccomment').CommentHandler} */ (
            handler
          ).bind(null, prop.comment)),
        );
      } else {
        property = /** @type {string} */ (prop.context);
        value = checkJsdoc.bind(null, selInfo, null);
      }
    } else {
      property = prop;

      if (convertAny && property === 'any') {
        property = ':not(Program)';
      }

      const selInfo = {
        lastIndex: idx,
        selector: property,
      };
      value = checkJsdoc.bind(null, selInfo, null);
    }

    const old = /**
                 * @type {((node: import('eslint').Rule.Node) => void)}
                 */ (properties[property]);
    properties[property] = old ?
      /**
       * @type {((node: import('eslint').Rule.Node) => void)}
       */
      function (node) {
        old(node);
        value(node);
      } :
      value;
  }

  return properties;
};

const tagsWithNamesAndDescriptions = new Set([
  'arg', 'argument', 'param', 'prop', 'property',
  'return',

  // These two are parsed by our custom parser as though having a `name`
  'returns', 'template',
]);

/**
 * @typedef {{
 *   [key: string]: false|string|
 *     {message: string, replacement?: string}
 * }} TagNamePreference
 */

/**
 * @param {import('eslint').Rule.RuleContext} context
 * @param {ParserMode|undefined} mode
 * @param {import('comment-parser').Spec[]} tags
 * @returns {{
 *   tagsWithNames: import('comment-parser').Spec[],
 *   tagsWithoutNames: import('comment-parser').Spec[]
 * }}
 */
const getTagsByType = (context, mode, tags) => {
  /**
   * @type {import('comment-parser').Spec[]}
   */
  const tagsWithoutNames = [];
  const tagsWithNames = tags.filter((tag) => {
    const {
      tag: tagName,
    } = tag;
    const tagWithName = tagsWithNamesAndDescriptions.has(tagName);
    if (!tagWithName) {
      tagsWithoutNames.push(tag);
    }

    return tagWithName;
  });

  return {
    tagsWithNames,
    tagsWithoutNames,
  };
};

/**
 * Whether a file uses CRLF line breaks, found once per file: rules ask for
 *   every block, and searching the whole text each time takes quadratic time
 *   in the size of the file.
 * @type {WeakMap<object, boolean>}
 */
const crlfByFile = new WeakMap();

/**
 * @param {{ast?: object, text: string}} sourceCode
 * @returns {boolean}
 */
const usesCrlf = (sourceCode) => {
  let crlf = crlfByFile.get(getFileKey(sourceCode));
  if (crlf === undefined) {
    crlf = sourceCode.text.includes('\r\n');
    crlfByFile.set(getFileKey(sourceCode), crlf);
  }

  return crlf;
};

/**
 * The position of the line break (its `\r` when it is `\r\n`) right before
 *   `start` when only spaces and tabs are between them, else -1. Same as
 *   `text.slice(0, start).search(/\r?\n[ \t]*$/v)`, without copying the text
 *   before `start`.
 * @param {string} text
 * @param {number} start
 * @returns {number}
 */
const getLineBreakBefore = (text, start) => {
  let pos = start;
  while (pos > 0 && (text[pos - 1] === ' ' || text[pos - 1] === '\t')) {
    pos--;
  }

  if (text[pos - 1] !== '\n') {
    return -1;
  }

  return text[pos - 2] === '\r' ? pos - 2 : pos - 1;
};

/**
 * @param {import('eslint').SourceCode|{
 *   text: string
 * }} sourceCode
 * @returns {string}
 */
const getIndent = (sourceCode) => {
  return (sourceCode.text.match(/^\n*([ \t]+)/v)?.[1] ?? '') + ' ';
};

/**
 * @param {import('eslint').Rule.Node|null} node
 * @returns {boolean}
 */
const isConstructor = (node) => {
  return node?.type === 'MethodDefinition' && node.kind === 'constructor' ||
  /** @type {import('@typescript-eslint/types').TSESTree.MethodDefinition} */ (
    node?.parent
  )?.kind === 'constructor';
};

/**
 * @param {import('eslint').Rule.Node} node A method or property, or its
 *   function
 * @returns {import('eslint').Rule.Node} The method or property
 */
const getMethodOrProperty = (node) => {
  return [
    'MethodDefinition',
    'Property',
    'TSAbstractMethodDefinition',
    'TSMethodSignature',
  ].includes(node.type) ?
    node :
    /** @type {import('eslint').Rule.Node} */ (node.parent);
};

/**
 * @param {import('eslint').Rule.Node|null} node
 * @returns {boolean}
 */
const isGetter = (node) => {
  return node !== null &&
  /**
   * @type {import('@typescript-eslint/types').TSESTree.MethodDefinition|
   *   import('@typescript-eslint/types').TSESTree.Property}
   */ (
    getMethodOrProperty(node)
  )?.kind === 'get';
};

/**
 * @param {import('eslint').Rule.Node|null} node
 * @returns {boolean}
 */
const isSetter = (node) => {
  return node !== null &&
  /**
   * @type {import('@typescript-eslint/types').TSESTree.MethodDefinition|
   *   import('@typescript-eslint/types').TSESTree.Property}
   */(
    getMethodOrProperty(node)
  )?.kind === 'set';
};

/**
 * @param {import('eslint').Rule.Node} node
 * @returns {boolean}
 */
const hasAccessorPair = (node) => {
  const {
    key,
    kind: sourceKind,
  } =
    /**
     * @type {import('@typescript-eslint/types').TSESTree.MethodDefinition|
     *   import('@typescript-eslint/types').TSESTree.Property}
     */ (node);

  const sourceName =
    /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
      key
    ).name;

  const oppositeKind = sourceKind === 'get' ? 'set' : 'get';

  const parent =
    /**
     * @type {import('@typescript-eslint/types').TSESTree.ObjectExpression|
     *   import('@typescript-eslint/types').TSESTree.ClassBody|
     *   import('@typescript-eslint/types').TSESTree.TSInterfaceBody|
     *   import('@typescript-eslint/types').TSESTree.TSTypeLiteral}
     */ (
      /** @type {unknown} */ (node.parent)
    );
  // A type literal (`type T = {get x(): number}`) keeps its signatures in
  //   `members`
  const sibling = parent.type === 'ObjectExpression' ?
    parent.properties :
    (parent.type === 'TSTypeLiteral' ? parent.members : parent.body);

  return (
    sibling.some((child) => {
      const {
        key: ky,
        kind,
      } = /**
           * @type {import('@typescript-eslint/types').TSESTree.MethodDefinition|
           *   import('@typescript-eslint/types').TSESTree.Property}
           */ (child);

      const name =
        /** @type {import('@typescript-eslint/types').TSESTree.Identifier} */ (
          ky
        )?.name;

      return kind === oppositeKind && name === sourceName;
    })
  );
};

/**
 * @param {import('./iterateJsdoc.js').JsdocBlockWithInline} jsdoc
 * @param {import('eslint').Rule.Node|null} node
 * @param {import('eslint').Rule.RuleContext} context
 * @param {import('json-schema').JSONSchema4} schema
 * @returns {boolean}
 */
const exemptSpeciaMethods = (jsdoc, node, context, schema) => {
  /**
   * @param {"checkGetters"|"checkSetters"|"checkConstructors"} prop
   * @returns {boolean|"no-setter"|"no-getter"}
   */
  const hasSchemaOption = (prop) => {
    const schemaProperties = schema[0].properties;

    return context.options[0]?.[prop] ??
      (schemaProperties[prop] && schemaProperties[prop].default);
  };

  const checkGetters = hasSchemaOption('checkGetters');
  const checkSetters = hasSchemaOption('checkSetters');

  return !hasSchemaOption('checkConstructors') &&
    (
      isConstructor(node) ||
      hasATag(jsdoc, [
        'class',
        'constructor',
      ])) ||
  isGetter(node) && (
    !checkGetters ||
    checkGetters === 'no-setter' && hasAccessorPair(
      getMethodOrProperty(/** @type {import('./iterateJsdoc.js').Node} */ (node)),
    )
  ) ||
  isSetter(node) && (
    !checkSetters ||
    checkSetters === 'no-getter' && hasAccessorPair(
      getMethodOrProperty(/** @type {import('./iterateJsdoc.js').Node} */ (node)),
    )
  );
};

/**
 * Since path segments may be unquoted (if matching a reserved word,
 * identifier or numeric literal) or single or double quoted, in either
 * the `@param` or in source, we need to strip the quotes to give a fair
 * comparison.
 * @param {string} str
 * @returns {string}
 */
const dropPathSegmentQuotes = (str) => {
  return str.replaceAll(/\.(['"])(.*)\1/gv, '.$2');
};

/**
 * @param {string} name
 * @returns {(otherPathName: string) => boolean}
 */
const comparePaths = (name) => {
  return (otherPathName) => {
    return otherPathName === name ||
      dropPathSegmentQuotes(otherPathName) === dropPathSegmentQuotes(name);
  };
};

/**
 * @callback PathDoesNotBeginWith
 * @param {string} name
 * @param {string} otherPathName
 * @returns {boolean}
 */

/** @type {PathDoesNotBeginWith} */
const pathDoesNotBeginWith = (name, otherPathName) => {
  return !name.startsWith(otherPathName) &&
    !dropPathSegmentQuotes(name).startsWith(dropPathSegmentQuotes(otherPathName));
};

/**
 * @param {string} regexString
 * @param {string} [requiredFlags]
 * @returns {RegExp}
 */
const getRegexFromString = (regexString, requiredFlags) => {
  const match = regexString.match(/^\/(.*)\/([gimyvus]*)$/vs);
  let flags = 'v';
  let regex = regexString;
  if (match) {
    [
      , regex,
      flags,
    ] = match;
    if (!flags) {
      flags = 'v';
    }
  }

  const uniqueFlags = [
    ...new Set(flags + (requiredFlags || '')),
  ];
  flags = uniqueFlags.join('');

  return new RegExp(regex, flags);
};

const strictNativeTypes = [
  'undefined',
  'null',
  'boolean',
  'number',
  'bigint',
  'string',
  'symbol',
  'object',
  'Array',
  'Function',
  'Date',
  'RegExp',
];

/**
 * The space between a tag and its type, which may start on the next line
 * @param {import('@es-joy/jsdoccomment').JsdocTagWithInline} tag
 * @returns {string}
 */
const getPostTag = (tag) => {
  return tag.source[0].tokens.postTag || ' ';
};

/**
 * @param {import('@es-joy/jsdoccomment').JsdocBlockWithInline} jsdoc
 * @param {import('@es-joy/jsdoccomment').JsdocTagWithInline} tag
 * @param {import('jsdoc-type-pratt-parser').RootResult} parsedType
 * @param {string} indent
 * @param {string} typeBracketSpacing
 * @param {string} newLineEnd The `lineEnd` of an added line (`\r` in a CRLF file)
 */
const rewireByParsedType = (jsdoc, tag, parsedType, indent, typeBracketSpacing = '', newLineEnd = '') => {
  const typeLines = stringify(parsedType, generate).split('\n');
  const firstTypeLine = typeLines.shift();
  const lastTypeLine = typeLines.pop();

  const beginNameOrDescIdx = tag.source.findIndex(({
    tokens,
  }) => {
    return tokens.name || tokens.description;
  });

  const nameAndDesc = beginNameOrDescIdx === -1 ?
    null :
    tag.source.slice(beginNameOrDescIdx);

  const initialNumber = tag.source[0].number;

  const src = [
    // Get inevitably present tag from first `tag.source`
    {
      number: initialNumber,
      source: '',
      tokens: {
        ...tag.source[0].tokens,
        ...(typeLines.length || lastTypeLine ? {
          // The name and description go on the last type line
          description: '',
          end: '',
          name: '',
          postName: '',
          postType: '',
        } : (nameAndDesc ? {
          // The name and description may start on a later line
          description: nameAndDesc[0].tokens.description,
          end: nameAndDesc[0].tokens.end,
          lineEnd: nameAndDesc[0].tokens.lineEnd,
          name: nameAndDesc[0].tokens.name,
          postName: nameAndDesc[0].tokens.postName,
          postType: ' ',
        } : {})),
        postTag: getPostTag(tag),
        type: '{' + typeBracketSpacing + firstTypeLine + (!typeLines.length && lastTypeLine === undefined ? typeBracketSpacing + '}' : ''),
      },
    },
    // Get any intervening type lines
    ...(typeLines.length ? typeLines.map((typeLine, idx) => {
      return {
        number: initialNumber + idx + 1,
        source: '',
        tokens: {
          // Grab any delimiter info from first item
          ...tag.source[0].tokens,
          delimiter: tag.source[0].tokens.delimiter === '/**' ? '*' : tag.source[0].tokens.delimiter,
          description: '',
          end: '',
          name: '',
          postName: '',
          postTag: '',
          postType: '',
          start: indent + ' ',
          tag: '',
          type: typeLine,
        },
      };
    }) : []),
  ];

  // Merge any final type line and name and description
  if (
    // Name and description may be already included if present with the tag
    nameAndDesc && beginNameOrDescIdx > 0
  ) {
    if (typeLines.length || lastTypeLine !== undefined) {
      src.push({
        number: src.length + 1,
        source: '',
        tokens: {
          ...nameAndDesc[0].tokens,
          type: lastTypeLine + typeBracketSpacing + '}',
        },
      });
    }

    if (
      // Get any remaining description lines
      nameAndDesc.length > 1
    ) {
      src.push(
        ...nameAndDesc.slice(1).map(({
          source,
          tokens,
        }, idx) => {
          return {
            number: src.length + idx + 2,
            source,
            tokens,
          };
        }),
      );
    }
  } else if (nameAndDesc) {
    if ((typeLines.length || lastTypeLine !== undefined) && lastTypeLine) {
      src.push({
        number: src.length + 1,
        source: '',
        tokens: {
          ...nameAndDesc[0].tokens,
          delimiter: nameAndDesc[0].tokens.delimiter === '/**' ? '*' : nameAndDesc[0].tokens.delimiter,
          postTag: '',
          start: indent + ' ',
          tag: '',
          type: lastTypeLine + typeBracketSpacing + '}',
        },
      });
    }

    if (
      // Get any remaining description lines
      nameAndDesc.length > 1
    ) {
      src.push(
        ...nameAndDesc.slice(1).map(({
          source,
          tokens,
        }, idx) => {
          return {
            number: src.length + idx + 2,
            source,
            tokens,
          };
        }),
      );
    }
  } else if (lastTypeLine) {
    src.push({
      number: src.length + 1,
      source: '',
      tokens: {
        ...tag.source[0].tokens,
        delimiter: tag.source[0].tokens.delimiter === '/**' ? '*' : tag.source[0].tokens.delimiter,
        postTag: '',
        start: indent + ' ',
        tag: '',
        type: lastTypeLine + typeBracketSpacing + '}',
      },
    });
  }

  // A type split out of a one-line block has no line break to copy
  if (newLineEnd) {
    for (const {
      tokens,
    } of src) {
      if (!tokens.end) {
        tokens.lineEnd = newLineEnd;
      }
    }
  }

  tag.source = src;

  // Properly rewire `jsdoc.source`
  const firstTagIdx = jsdoc.source.findIndex(({
    tokens: {
      tag: tg,
    },
  }) => {
    return tg;
  });

  const initialEndSource = jsdoc.source.find(({
    tokens: {
      end,
    },
  }) => {
    return end;
  });

  jsdoc.source = [
    ...jsdoc.source.slice(0, firstTagIdx),
    ...jsdoc.tags.flatMap(({
      source,
    }) => {
      return source;
    }),
  ];

  if (initialEndSource && !jsdoc.source.at(-1)?.tokens?.end) {
    // The type was rewritten above, so the closing line keeps only the `*/`,
    //   not the end of the old type which may be on it (`* }} */`)
    jsdoc.source.push({
      ...initialEndSource,
      tokens: {
        ...initialEndSource.tokens,
        delimiter: '',
        description: '',
        name: '',
        postDelimiter: '',
        postName: '',
        postTag: '',
        postType: '',
        tag: '',
        type: '',
      },
    });
  }
};

/**
 * Element types of an array type that need no parentheses before `[]`
 * (`stringify` adds them itself for unions and intersections).
 */
const squareBracketElementTypes = new Set([
  'JsdocTypeAny',
  'JsdocTypeGeneric',
  'JsdocTypeImport',
  'JsdocTypeIntersection',
  'JsdocTypeName',
  'JsdocTypeNamePath',
  'JsdocTypeNull',
  'JsdocTypeNumber',
  'JsdocTypeObject',
  'JsdocTypeParenthesis',
  'JsdocTypeSpecialNamePath',
  'JsdocTypeStringValue',
  'JsdocTypeSymbol',
  'JsdocTypeTemplateLiteral',
  'JsdocTypeTuple',
  'JsdocTypeUndefined',
  'JsdocTypeUnion',
  'JsdocTypeUnknown',
]);

/**
 * Sets the brackets of an `Array` type. With square brackets, an element type
 * that would otherwise bind differently is put in parentheses, so that, e.g.,
 * `Array<() => void>` becomes `(() => void)[]`, not `() => void[]`.
 * @param {import('jsdoc-type-pratt-parser').GenericResult} typeNode
 * @param {'angle'|'square'} brackets
 * @returns {void}
 */
const setArrayBrackets = (typeNode, brackets) => {
  typeNode.meta.brackets = brackets;
  const [
    element,
  ] = typeNode.elements;
  if (brackets === 'square' && !squareBracketElementTypes.has(element.type)) {
    typeNode.elements[0] = {
      element,
      type: 'JsdocTypeParenthesis',
    };
  }
};

/**
 * Gets the `Array` types whose brackets have to stay as they are:
 * - that of `readonly type[]`, as `readonly Array<type>` is invalid
 * - those directly after `typeof`, as `typeof value[][]` has arrays of
 *   `typeof value`, but `typeof Array<value>` is the type of the `Array`
 *   constructor
 * @param {import('jsdoc-type-pratt-parser').RootResult} typeAst
 * @returns {Set<import('jsdoc-type-pratt-parser').NonRootResult>}
 */
const getArraysWithFixedBrackets = (typeAst) => {
  /** @type {Set<import('jsdoc-type-pratt-parser').NonRootResult>} */
  const arrays = new Set();
  traverse(typeAst, (node) => {
    if (node.type === 'JsdocTypeReadonlyArray') {
      arrays.add(node.element);
    } else if (node.type === 'JsdocTypeTypeof') {
      /** @type {import('jsdoc-type-pratt-parser').NonRootResult} */
      let type = node.element;
      while (type.type === 'JsdocTypeGeneric' && 'value' in type.left && type.left.value === 'Array') {
        arrays.add(type);
        // `typeof Array<type[]>` has an ordinary type in its brackets
        if (type.meta.brackets !== 'square') {
          break;
        }

        type = type.elements[0];
      }
    }
  });
  return arrays;
};

export {
  comparePaths,
  dropPathSegmentQuotes,
  enforcedContexts,
  exemptSpeciaMethods,
  filterTags,
  flattenRoots,
  forEachPreferredTag,
  getAllTags,
  getArraysWithFixedBrackets,
  getClosureTemplateTagDefaults,
  getContextObject,
  getDocumentNamepathDefiningTags,
  getFunctionParameterNames,
  getFunctionParameters,
  getIndent,
  getInlineTags,
  getJSDocCommentBlocks,
  getJsdocTagsDeep,
  getLineBreakBefore,
  getPreferredTagName,
  getPreferredTagNameSimple,
  getRegexFromString,
  getTagDescription,
  getTags,
  getTagsByType,
  getTagStructureForMode,
  getTopLevelUnionMembers,
  hasATag,
  hasParams,

  hasTag,
  hasThrowValue,

  hasYieldValue,
  isConstructor,
  isDocumentNamepathDefiningTag,
  isGetter,
  isNameOrNamepathDefiningTag,
  isNamepathOrUrlReferencingTag,
  isNamepathReferencingTag,
  isSetter,
  isValidTag,
  mayBeUndefinedTypeTag,
  noPreference,
  overrideTagStructure,
  parseClosureTemplateTag,
  parseReadOnlyType,
  parseTypeIfValid,
  pathDoesNotBeginWith,
  rewireByParsedType,
  setArrayBrackets,
  setTagStructure,
  strictNativeTypes,
  tagMightHaveEitherTypeOrNamePosition,
  tagMightHaveName,
  tagMightHaveNameOrNamepath,
  tagMightHaveNamepath,
  tagMightHaveNamePosition,
  tagMightHaveTypePosition,
  tagMissingRequiredTypeOrNamepath,
  tagMustHaveNamePosition,
  tagMustHaveTypePosition,
  usesCrlf,
};
export {
  hasReturnValue,
  hasValueOrExecutorHasNonEmptyResolveValue,
} from './utils/hasReturnValue.js';
