import iterateJsdoc, {
  parseComment,
} from '../iterateJsdoc.js';
import {
  getClosureTemplateTagDefaults,
  getTags,
} from '../jsdocUtils.js';
import computedPropertyParser from '../utils/computedPropertyParser.js';
import {
  parse as parseType,
  traverse,
  tryParse as tryParseType,
} from '@es-joy/jsdoccomment';

export default iterateJsdoc(({
  jsdoc,
  node,
  report,
  settings,
  sourceCode,
  utils,
}) => {
  const {
    mode,
  } = settings;

  const tgName = /** @type {string} */ (utils.getPreferredTagName({
    tagName: 'template',
  }));
  if (!tgName) {
    return;
  }

  const templateTags = utils.getTags(tgName);

  const usedNames = new Set();
  /**
   * @param {string} potentialType
   */
  const checkForUsedTypes = (potentialType) => {
    let parsedType;
    try {
      parsedType = mode === 'permissive' ?
        tryParseType(/** @type {string} */ (potentialType), undefined, {
          computedPropertyParser,
        }) :
        parseType(/** @type {string} */ (potentialType), mode, {
          computedPropertyParser,
        });
    } catch {
      // The type can't be parsed (`valid-types` reports it), so any name
      //   written in it may be a use of a template
      for (const [
        name,
      ] of potentialType.matchAll(/[$_\p{ID_Start}][$\p{ID_Continue}]*/gv)) {
        usedNames.add(name);
      }

      return;
    }

    traverse(parsedType, (nde, parentNode) => {
      const {
        type,
        value,
      } = /** @type {import('jsdoc-type-pratt-parser').NameResult} */ (nde);
      if (type === 'JsdocTypeName') {
        usedNames.add(value);
      // An unquoted index of an indexed access type, e.g., `K` in `T[K]`
      } else if (
        type === 'JsdocTypeProperty' &&
        parentNode?.type === 'JsdocTypeNamePath' &&
        parentNode.pathType === 'property-brackets' &&
        !(/** @type {import('jsdoc-type-pratt-parser').PropertyResult} */ (nde).meta.quote)
      ) {
        usedNames.add(value);
      }
    });
  };

  /**
   * Gets the tags written with the preferred name of a tag or with an alias
   *   of it (e.g., `@arg` for `@param`); `check-tag-names` reports the alias.
   * @param {import('../iterateJsdoc.js').JsdocBlockWithInline} jsdc
   * @param {string} tagName
   * @returns {import('@es-joy/jsdoccomment').JsdocTagWithInline[]}
   */
  const getTagsAndAliases = (jsdc, tagName) => {
    const preferredTagName = utils.getPreferredTagName({
      // A blocked tag is reported by `check-tag-names`
      skipReportingBlockedTag: true,
      tagName,
    });
    if (typeof preferredTagName !== 'string') {
      return [];
    }

    return jsdc.tags.filter(({
      tag,
    }) => {
      const preferred = utils.getPreferredTagNameObject({
        tagName: tag,
      });
      return (typeof preferred === 'object' ?
        /** @type {{replacement?: string}} */ (preferred).replacement :
        preferred) === preferredTagName;
    });
  };

  const checkParamsAndReturnsTags = (jsdc = jsdoc) => {
    // A template may also be used only in the type of `@this`, `@throws`
    //   or `@yields`, e.g., `@template T` with `@this {T}`
    for (const tagName of [
      'param', 'returns', 'this', 'throws', 'yields',
    ]) {
      for (const tag of getTagsAndAliases(jsdc, tagName)) {
        checkForUsedTypes(tag.type);
      }
    }
  };

  const checkTemplateTags = () => {
    // A template name may be used only within the constraint or default of
    //   another template, e.g., `T` in `@template {keyof T} K` or
    //   `@template [U=T[]]`
    for (const tag of templateTags) {
      checkForUsedTypes(tag.type);
      for (const defaultType of getClosureTemplateTagDefaults(tag)) {
        checkForUsedTypes(defaultType);
      }
    }

    for (const tag of templateTags) {
      const names = utils.parseClosureTemplateTag(tag);
      for (const nme of names) {
        if (!usedNames.has(nme)) {
          report(`@${tgName} ${nme} not in use`, null, tag);
        }
      }
    }
  };

  /**
   * @param {import('@typescript-eslint/types').TSESTree.FunctionDeclaration|
   *   import('@typescript-eslint/types').TSESTree.ClassDeclaration|
   *   import('@typescript-eslint/types').TSESTree.TSInterfaceDeclaration|
   *   import('@typescript-eslint/types').TSESTree.TSTypeAliasDeclaration} aliasDeclaration
   * @param {boolean} [checkParamsAndReturns]
   */
  const checkParameters = (aliasDeclaration, checkParamsAndReturns) => {
    /* c8 ignore next -- Guard */
    const {
      params,
    } = aliasDeclaration.typeParameters ?? {
      params: [],
    };
    for (const {
      name: {
        name,
      },
    } of params) {
      usedNames.add(name);
    }

    if (checkParamsAndReturns) {
      checkParamsAndReturnsTags();
    }

    if (
      aliasDeclaration.type === 'ClassDeclaration' ||
      aliasDeclaration.type === 'FunctionDeclaration'
    ) {
      // All of the comments, as a template may also be used only within the body
      //   of a function or method, e.g., `/** @type {T[]} */ this.items = []` in
      //   the constructor
      const commentNodes = sourceCode.getCommentsInside(
        /** @type {import('estree').Node} */ (/** @type {unknown} */ (aliasDeclaration.body)),
      ).filter(({
        type,
        value,
      }) => {
        return type === 'Block' && (/^\*(?!\*)/v).test(value);
      });
      for (const commentNode of commentNodes) {
        const innerJsdoc = parseComment(commentNode, '');
        checkParamsAndReturnsTags(innerJsdoc);

        const typeName = /** @type {string} */ (utils.getPreferredTagName({
          tagName: 'type',
        }));
        const typeTags = getTags(innerJsdoc, typeName);
        for (const typeTag of typeTags) {
          checkForUsedTypes(typeTag.type);
        }
      }
    }

    // Template names may be used only within the heritage clause types of a
    // class/interface, e.g. `@template T` used in `@augments {Base<T>}`.
    for (const heritageTagName of [
      'augments', 'extends', 'implements',
    ]) {
      for (const heritageTag of getTags(jsdoc, heritageTagName)) {
        checkForUsedTypes(heritageTag.type);
      }
    }

    checkTemplateTags();
  };

  const handleTypeAliases = () => {
    const nde = /** @type {import('@typescript-eslint/types').TSESTree.Node} */ (
      node
    );
    if (!nde) {
      return;
    }

    switch (nde.type) {
      case 'ClassDeclaration':
      case 'TSInterfaceDeclaration':
      case 'TSTypeAliasDeclaration':
        checkParameters(nde);
        break;
      case 'ExportDefaultDeclaration':
      case 'ExportNamedDeclaration':
        switch (nde.declaration?.type) {
          case 'ClassDeclaration':
          case 'TSInterfaceDeclaration':
          case 'TSTypeAliasDeclaration':
            checkParameters(nde.declaration);
            break;
          case 'FunctionDeclaration':
            checkParameters(nde.declaration, true);
            break;
        }

        break;
      case 'FunctionDeclaration':
        checkParameters(nde, true);
        break;
    }
  };

  const callbackTags = utils.getTags('callback');
  const functionTags = utils.getTags('function');
  if (callbackTags.length || functionTags.length) {
    checkParamsAndReturnsTags();
    checkTemplateTags();
    return;
  }

  const typedefTags = utils.getTags('typedef');
  if (!typedefTags.length || typedefTags.length >= 2) {
    handleTypeAliases();
    return;
  }

  const potentialTypedefType = typedefTags[0].type;
  checkForUsedTypes(potentialTypedefType);

  for (const propertyTag of getTagsAndAliases(jsdoc, 'property')) {
    checkForUsedTypes(propertyTag.type);
  }

  checkTemplateTags();
}, {
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description: 'Checks that any `@template` names are actually used in the connected `@typedef` or type alias.',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/check-template-names.md#repos-sticky-header',
    },
    schema: [],
    type: 'suggestion',
  },
});
