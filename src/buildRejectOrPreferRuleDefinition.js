import iterateJsdoc from './iterateJsdoc.js';
import {
  parseReadOnlyType,
  parseTypeIfValid,
  setArrayBrackets,
} from './jsdocUtils.js';
import {
  generate,
} from '@es-joy/escodegen';
import {
  stringify,
  traverse,
} from '@es-joy/jsdoccomment';

/**
 * Adjusts the parent type node `meta` for generic matches (or type node
 * `type` for `JsdocTypeAny`) and sets the type node `value`.
 * @param {string} type The actual type
 * @param {string} preferred The preferred type
 * @param {boolean} isGenericMatch
 * @param {string} typeNodeName
 * @param {import('jsdoc-type-pratt-parser').NonRootResult} node
 * @param {import('jsdoc-type-pratt-parser').NonRootResult|undefined} parentNode
 * @returns {void}
 */
const adjustNames = (type, preferred, isGenericMatch, typeNodeName, node, parentNode) => {
  let ret = preferred;
  if (isGenericMatch) {
    const parentMeta = /** @type {import('jsdoc-type-pratt-parser').GenericResult} */ (
      parentNode
    ).meta;
    if (preferred === '[]') {
      setArrayBrackets(
        /** @type {import('jsdoc-type-pratt-parser').GenericResult} */ (parentNode),
        'square',
      );
      parentMeta.dot = false;
      ret = 'Array';
    } else {
      const dotBracketEnd = preferred.match(/\.(?:<>)?$/v);
      if (dotBracketEnd) {
        parentMeta.brackets = 'angle';
        parentMeta.dot = true;
        ret = preferred.slice(0, -dotBracketEnd[0].length);
      } else {
        const bracketEnd = preferred.endsWith('<>');
        if (bracketEnd) {
          parentMeta.brackets = 'angle';
          parentMeta.dot = false;
          ret = preferred.slice(0, -2);
        } else if (
          parentMeta?.brackets === 'square' &&
          (typeNodeName === '[]' || typeNodeName === 'Array')
        ) {
          parentMeta.brackets = 'angle';
          parentMeta.dot = false;
        }
      }
    }
  } else if (type === 'JsdocTypeAny') {
    node.type = 'JsdocTypeName';
  }

  /** @type {import('jsdoc-type-pratt-parser').NameResult} */ (
    node
  ).value = ret.replace(/(?:\.|<>|\.<>|\[\])$/v, '');

  // For bare pseudo-types like `<>`
  if (!ret) {
    /** @type {import('jsdoc-type-pratt-parser').NameResult} */ (
      node
    ).value = typeNodeName;
  }
};

/**
 * @param {boolean} [upperCase]
 * @returns {string}
 */
const getMessage = (upperCase) => {
  return 'Use object shorthand or index signatures instead of ' +
  '`' + (upperCase ? 'O' : 'o') + 'bject`, e.g., `{[key: string]: string}`';
};

/**
 * @type {{
 *   message: string,
 *   replacement: false
 * }}
 */
const info = {
  message: getMessage(),
  replacement: false,
};

/**
 * @type {{
 *   message: string,
 *   replacement: false
 * }}
 */
const infoUC = {
  message: getMessage(true),
  replacement: false,
};

/**
 * @param {{
 *   checkNativeTypes?: import('./rules/checkTypes.js').CheckNativeTypes|null
 *   overrideSettings?: import('./iterateJsdoc.js').Settings['preferredTypes']|null,
 *   description?: string,
 *   schema?: import('eslint').Rule.RuleMetaData['schema'],
 *   typeName?: string,
 *   url?: string,
 * }} cfg
 * @returns {import('eslint').Rule.RuleModule}
 */
export const buildRejectOrPreferRuleDefinition = ({
  checkNativeTypes = null,
  typeName,
  description = typeName ?? 'Reports types deemed invalid (customizable and with defaults, for preventing and/or recommending replacements).',
  overrideSettings = null,
  schema = [],
  url = 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-types.md#repos-sticky-header',
}) => {
  return iterateJsdoc(
    ({
      context,
      jsdocNode,
      report,
      settings,
      sourceCode,
      utils,
    }) => {
      const jsdocTagsWithPossibleType = utils.filterTags((tag) => {
        return Boolean(utils.tagMightHaveTypePosition(tag.tag));
      });

      const
        /**
         * @type {{
         *   preferredTypes: import('./iterateJsdoc.js').PreferredTypes,
         *   structuredTags: import('./iterateJsdoc.js').StructuredTags,
         *   mode: import('./jsdocUtils.js').ParserMode
         * }}
         */
        {
          mode,
          preferredTypes: preferredTypesOriginal,
          structuredTags,
        } = overrideSettings ? {
          mode: settings.mode,
          preferredTypes: overrideSettings,
          structuredTags: {},
        } : settings;

      const injectObjectPreferredTypes = !overrideSettings &&
        !('Object' in preferredTypesOriginal ||
        'object' in preferredTypesOriginal ||
        'object.<>' in preferredTypesOriginal ||
        'Object.<>' in preferredTypesOriginal ||
        'object<>' in preferredTypesOriginal);

      /** @type {import('./iterateJsdoc.js').PreferredTypes} */
      const typeToInject = mode === 'typescript' ?
        {
          Object: 'object',
          'object.<>': info,
          'Object.<>': infoUC,
          'object<>': info,
          'Object<>': infoUC,
        } :
        {
          Object: 'object',
          'object.<>': 'Object<>',
          'Object.<>': 'Object<>',
          'object<>': 'Object<>',
        };

      /** @type {import('./iterateJsdoc.js').PreferredTypes} */
      const preferredTypes = {
        ...injectObjectPreferredTypes ?
          typeToInject :
          {},
        ...preferredTypesOriginal,
      };

      /**
       * @param {string} preferredTypeName
       * @returns {import('./iterateJsdoc.js').PreferredTypes[string]|undefined}
       */
      const getPreferredType = (preferredTypeName) => {
        // An own setting only, not a member of `Object.prototype` such as
        //   `constructor`
        return Object.hasOwn(preferredTypes, preferredTypeName) ?
          preferredTypes[preferredTypeName] :
          undefined;
      };

      const
        /**
         * @type {{
         *   noDefaults: boolean,
         *   unifyParentAndChildTypeChecks: boolean,
         *   exemptTagContexts: ({
         *     tag: string,
         *     types: true|string[]
         *   })[]
         * }}
         */ {
          exemptTagContexts = [],
          noDefaults,
          unifyParentAndChildTypeChecks,
        } = context.options[0] || {};

      /**
       * Gets information about the preferred type: whether there is a matching
       * preferred type, what the type is, and whether it is a match to a generic.
       * @param {string} _type Not currently in use
       * @param {string} typeNodeName
       * @param {import('jsdoc-type-pratt-parser').NonRootResult|undefined} parentNode
       * @param {string|undefined} property
       * @returns {[hasMatchingPreferredType: boolean, typeName: string, isGenericMatch: boolean]}
       */
      const getPreferredTypeInfo = (_type, typeNodeName, parentNode, property) => {
        let hasMatchingPreferredType = false;
        let isGenericMatch = false;
        let typName = typeNodeName;

        const isNameOfGeneric = parentNode !== undefined && parentNode.type === 'JsdocTypeGeneric' && property === 'left';

        const brackets = /** @type {import('jsdoc-type-pratt-parser').GenericResult} */ (
          parentNode
        )?.meta?.brackets;
        const dot = /** @type {import('jsdoc-type-pratt-parser').GenericResult} */ (
          parentNode
        )?.meta?.dot;

        if (brackets === 'angle') {
          const checkPostFixes = dot ? [
            '.', '.<>',
          ] : [
            '<>',
          ];
          isGenericMatch = checkPostFixes.some((checkPostFix) => {
            const preferredType = getPreferredType(typeNodeName + checkPostFix);

            // Does `unifyParentAndChildTypeChecks` need to be checked here?
            if (
              (unifyParentAndChildTypeChecks || isNameOfGeneric ||
                /* c8 ignore next 2 -- If checking `unifyParentAndChildTypeChecks` */
                (typeof preferredType === 'object' &&
                  preferredType?.unifyParentAndChildTypeChecks)
              ) &&
              preferredType !== undefined
            ) {
              typName += checkPostFix;

              return true;
            }

            return false;
          });
        }

        if (
          !isGenericMatch && property &&
          /** @type {import('jsdoc-type-pratt-parser').NonRootResult} */ (
            parentNode
          ).type === 'JsdocTypeGeneric'
        ) {
          const checkPostFixes = dot ? [
            '.', '.<>',
          ] : [
            brackets === 'angle' ? '<>' : '[]',
          ];

          isGenericMatch = checkPostFixes.some((checkPostFix) => {
            const preferredType = getPreferredType(checkPostFix);
            if (
              // Does `unifyParentAndChildTypeChecks` need to be checked here?
              (unifyParentAndChildTypeChecks || isNameOfGeneric ||
                /* c8 ignore next 2 -- If checking `unifyParentAndChildTypeChecks` */
                (typeof preferredType === 'object' &&
                preferredType?.unifyParentAndChildTypeChecks)) &&
                preferredType !== undefined
            ) {
              typName = checkPostFix;

              return true;
            }

            return false;
          });
        }

        const prefType = getPreferredType(typeNodeName);
        const directNameMatch = prefType !== undefined &&
          !Object.values(preferredTypes).includes(typeNodeName);
        const specificUnify = typeof prefType === 'object' &&
          prefType?.unifyParentAndChildTypeChecks;
        const unifiedSyntaxParentMatch = property && directNameMatch && (unifyParentAndChildTypeChecks || specificUnify);
        isGenericMatch = isGenericMatch || Boolean(unifiedSyntaxParentMatch);

        hasMatchingPreferredType = isGenericMatch ||
          directNameMatch && !property;

        return [
          hasMatchingPreferredType, typName, isGenericMatch,
        ];
      };

      /**
       * Collect invalid type info.
       * @param {string} type
       * @param {string} value
       * @param {string} tagName
       * @param {string} nameInTag
       * @param {number} idx
       * @param {string|undefined} property
       * @param {import('jsdoc-type-pratt-parser').NonRootResult} node
       * @param {import('jsdoc-type-pratt-parser').NonRootResult|undefined} parentNode
       * @param {(string|false|undefined)[][]} invalidTypes
       * @param {boolean} [readOnly] Whether only to find out if there is
       *   something to report or fix
       * @returns {boolean} Whether there is, if `readOnly`
       */
      const getInvalidTypes = (type, value, tagName, nameInTag, idx, property, node, parentNode, invalidTypes, readOnly) => {
        let typeNodeName = type === 'JsdocTypeAny' ? '*' : value;

        const [
          hasMatchingPreferredType,
          typName,
          isGenericMatch,
        ] = getPreferredTypeInfo(type, typeNodeName, parentNode, property);

        let preferred;
        let types;
        if (hasMatchingPreferredType) {
          const preferredSetting = preferredTypes[typName];
          typeNodeName = typName === '[]' ? typName : typeNodeName;

          if (!preferredSetting) {
            invalidTypes.push([
              typeNodeName,
            ]);
          } else if (typeof preferredSetting === 'string') {
            preferred = preferredSetting;
            invalidTypes.push([
              typeNodeName, preferred,
            ]);
          } else if (preferredSetting && typeof preferredSetting === 'object') {
            const nextItem = preferredSetting.skipRootChecking && jsdocTagsWithPossibleType[idx + 1];

            if (!nextItem || !nextItem.name.startsWith(`${nameInTag}.`)) {
              preferred = preferredSetting.replacement;
              invalidTypes.push([
                typeNodeName,
                preferred,
                preferredSetting.message,
              ]);
            }
          } else {
            if (readOnly) {
              return true;
            }

            utils.reportSettings(
              'Invalid `settings.jsdoc.preferredTypes`. Values must be falsy, a string, or an object.',
            );

            return false;
          }
        } else if (Object.entries(structuredTags).some(([
          tag,
          {
            type: typs,
          },
        ]) => {
          types = typs;

          return tag === tagName &&
            Array.isArray(types) &&
            !types.includes(typeNodeName);
        })) {
          invalidTypes.push([
            typeNodeName, types,
          ]);
        } else if (checkNativeTypes && !noDefaults && type === 'JsdocTypeName') {
          preferred = checkNativeTypes(
            preferredTypes, typeNodeName, preferred, parentNode, invalidTypes,
          );
        }

        if (readOnly) {
          return Boolean(preferred || invalidTypes.length);
        }

        // For fixer
        if (preferred) {
          adjustNames(type, preferred, isGenericMatch, typeNodeName, node, parentNode);
        }

        return false;
      };

      /**
       * Whether a type needs a check with a copy of its own (as `adjustNames`
       *   changes it): most types have nothing to report.
       * @param {import('jsdoc-type-pratt-parser').RootResult} typeAst
       * @param {string} tagName
       * @param {string} nameInTag
       * @param {number} idx
       * @returns {boolean}
       */
      const mayBeInvalid = (typeAst, tagName, nameInTag, idx) => {
        let found = false;
        /** @type {(string|false|undefined)[][]} */
        const invalidTypes = [];
        traverse(typeAst, (node, parentNode, property) => {
          if (!found && (node.type === 'JsdocTypeAny' || node.type === 'JsdocTypeName')) {
            const {
              value,
            } = /** @type {import('jsdoc-type-pratt-parser').NameResult} */ (node);
            found = getInvalidTypes(node.type, value, tagName, nameInTag, idx, property, node, parentNode, invalidTypes, true);
          }
        });
        return found;
      };

      for (const [
        idx,
        jsdocTag,
      ] of jsdocTagsWithPossibleType.entries()) {
        /** @type {(string|false|undefined)[][]} */
        const invalidTypes = [];
        const sharedAst = parseReadOnlyType(jsdocTag.type, mode, 'strict');
        if (!sharedAst) {
          continue;
        }

        const {
          name: nameInTag,
          tag: tagName,
        } = jsdocTag;
        if (!mayBeInvalid(sharedAst, tagName, nameInTag, idx)) {
          continue;
        }

        const typeAst = /** @type {import('jsdoc-type-pratt-parser').RootResult} */ (
          parseTypeIfValid(jsdocTag.type, mode)
        );

        // The arrays of `readonly T[]`, which cannot have angle brackets
        //   (`readonly Array<T>` is invalid)
        /** @type {Set<import('jsdoc-type-pratt-parser').NonRootResult>} */
        const readonlyArrays = new Set();
        traverse(typeAst, (node) => {
          if (node.type === 'JsdocTypeReadonlyArray') {
            readonlyArrays.add(node.element);
          }
        });

        traverse(typeAst, (node, parentNode, property) => {
          const {
            type,
            value,
          } =
            /**
             * @type {import('jsdoc-type-pratt-parser').NameResult}
             */ (node);
          if (![
            'JsdocTypeAny', 'JsdocTypeName',
          ].includes(type) || (
            // The `Array` of such an array, whose brackets are kept
            property === 'left' &&
            readonlyArrays.has(/** @type {import('jsdoc-type-pratt-parser').NonRootResult} */ (parentNode))
          )) {
            return;
          }

          getInvalidTypes(type, value, tagName, nameInTag, idx, property, node, parentNode, invalidTypes);
        });

        if (invalidTypes.length) {
          const fixedType = stringify(typeAst, generate);

          // Replace within the tag's own lines only, as the description or
          //   another tag (e.g., an exempted one) may hold the same text
          const lines = sourceCode.getText(jsdocNode).split('\n');
          const firstLine = jsdocTag.source[0].number;
          const lastLine = /** @type {import('comment-parser').Line} */ (
            jsdocTag.source.at(-1)
          ).number;
          const tagText = lines.slice(firstLine, lastLine + 1).join('\n');
          const typeText = `{${jsdocTag.type}}`;

          /**
           * A type over several lines is not found as one text (the lines
           * have their own `*`), so it is not fixable.
           * @type {import('eslint').Rule.ReportFixer|null}
           */
          const fix = tagText.includes(typeText) ?
            (fixer) => {
              return fixer.replaceText(
                jsdocNode,
                [
                  ...lines.slice(0, firstLine),
                  // A function, as `$'` has a special meaning in a string
                  tagText.replace(typeText, () => {
                    return `{${fixedType}}`;
                  }),
                  ...lines.slice(lastLine + 1),
                ].join('\n'),
              );
            } :
            null;

          for (const [
            badType,
            preferredType = '',
            msg,
          ] of invalidTypes) {
            const tagValue = jsdocTag.name ? ` "${jsdocTag.name}"` : '';
            if (exemptTagContexts.some(({
              tag,
              types,
            }) => {
              return tag === tagName &&
                (types === true || types.includes(jsdocTag.type));
            })) {
              continue;
            }

            report(
              msg ||
                `Invalid JSDoc @${tagName}${tagValue} type "${badType}"` +
                (preferredType ? '; ' : '.') +
                (preferredType ? `prefer: ${JSON.stringify(preferredType)}.` : ''),
              preferredType ? fix : null,
              jsdocTag,
              msg ? {
                tagName,
                tagValue,
              } : undefined,
              undefined,
              /** @type {string} */ (badType),
            );
          }
        }
      }
    },
    {
      iterateAllJsdocs: true,
      meta: {
        docs: {
          description,
          url,
        },
        ...(!overrideSettings || (Object.values(overrideSettings).some((os) => {
          return os && typeof os === 'object' ?
            /* c8 ignore next -- Ok */
            os.replacement :
            typeof os === 'string';
        })) ?
          {
            fixable: 'code',
          } :
          {}
        ),
        schema,
        type: 'suggestion',
      },
      reportPart: 'type',
    },
  );
};
