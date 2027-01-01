import * as jsdocUtils from './jsdocUtils.js';
import {
  getChildren,
  getCommentByNode,
  getCommentedNodes,
  getCommentedTypes,
  getJsdocBlocks,
  getParsedBlock,
  isSharedBlock,
  releaseParsedBlock,
  sharesBlocks,
} from './sharedBlocks.js';
import getFileKey from './utils/getFileKey.js';
import getReportLocation from './utils/getReportLocation.js';
import {
  commentHandler,
  getJSDocComment,
  getReducedASTNode,
  parseComment,
} from '@es-joy/jsdoccomment';
import {
  stringify as commentStringify,
  util,
} from 'comment-parser';
import esquery from 'esquery';

/**
 * @typedef {number} Integer
 */

/**
 * @typedef {import('@es-joy/jsdoccomment').JsdocBlockWithInline} JsdocBlockWithInline
 */

/**
 * @typedef {{
 *   disallowName?: string,
 *   allowName?: string,
 *   context?: string,
 *   comment?: string,
 *   tags?: string[],
 *   replacement?: string,
 *   minimum?: Integer,
 *   message?: string,
 *   forceRequireReturn?: boolean
 * }} ContextObject
 */
/**
 * @typedef {string|ContextObject} Context
 */

/**
 * @callback CheckJsdoc
 * @param {{
 *   lastIndex?: Integer,
 *   isFunctionContext?: boolean,
 *   selector?: string,
 *   comment?: string
 * }} info
 * @param {null|((jsdoc: import('@es-joy/jsdoccomment').JsdocBlockWithInline) => boolean|undefined)} handler
 * @param {import('eslint').Rule.Node} node
 * @returns {void}
 */

/**
 * @callback ForEachPreferredTag
 * @param {string} tagName
 * @param {(
 *   matchingJsdocTag: import('@es-joy/jsdoccomment').JsdocTagWithInline,
 *   targetTagName: string
 * ) => void} arrayHandler
 * @param {boolean} [skipReportingBlockedTag]
 * @returns {void}
 */

/**
 * @callback ReportSettings
 * @param {string} message
 * @returns {void}
 */

/**
 * @callback ParseClosureTemplateTag
 * @param {import('comment-parser').Spec} tag
 * @returns {string[]}
 */

/**
 * @callback GetPreferredTagNameObject
 * @param {{
 *   tagName: string
 * }} cfg
 * @returns {string|false|{
 *   message: string;
 *   replacement?: string|undefined
 * }|{
 *   blocked: true,
 *   tagName: string
 * }}
 */

/**
 * @typedef {{
 *   forEachPreferredTag: ForEachPreferredTag,
 *   reportSettings: ReportSettings,
 *   parseClosureTemplateTag: ParseClosureTemplateTag,
 *   getPreferredTagNameObject: GetPreferredTagNameObject,
 *   pathDoesNotBeginWith: import('./jsdocUtils.js').PathDoesNotBeginWith
 *   isNameOrNamepathDefiningTag: IsNamepathX,
 *   isNamepathReferencingTag: IsNamepathX,
 *   isNamepathOrUrlReferencingTag: IsNamepathX,
 *   tagMightHaveNameOrNamepath: IsNamepathX,
 *   tagMightHaveName: IsNamepathX
 * }} BasicUtils
 */

/**
 * @callback IsIteratingFunction
 * @returns {boolean}
 */

/**
 * @callback IsVirtualFunction
 * @returns {boolean}
 */

/**
 * @callback Stringify
 * @param {import('comment-parser').Block} tagBlock
 * @param {boolean} [specRewire]
 * @returns {string}
 */

/**
 * @typedef {{
 *   desc: string,
 *   handler: (fixer: import('eslint').Rule.RuleFixer) => import('eslint').Rule.Fix|void
 * }[]} JsdocSuggestions
 */

/**
 * @callback ReportJSDoc
 * @param {string} msg
 * @param {null|import('comment-parser').Spec|{line: Integer, column?: Integer}} [tag]
 * @param {((fixer: import('eslint').Rule.RuleFixer) => import('eslint').Rule.Fix|void)|null} [handler]
 * @param {boolean} [specRewire]
 * @param {undefined|{
 *   [key: string]: string
 * }} [data]
 * @param {JsdocSuggestions} [suggestions]
 */

/**
 * @callback GetRegexFromString
 * @param {string} str
 * @param {string} [requiredFlags]
 * @returns {RegExp}
 */

/**
 * @callback GetTagDescription
 * @param {import('comment-parser').Spec} tg
 * @param {boolean} [returnArray]
 * @returns {string[]|string}
 */

/**
 * @callback SetTagDescription
 * @param {import('comment-parser').Spec} tg
 * @param {RegExp} matcher
 * @param {(description: string) => string} setter
 * @returns {Integer}
 */

/**
 * @callback GetDescription
 * @returns {{
 *   description: string,
 *   descriptions: string[],
 *   lastDescriptionLine: Integer
 * }}
 */

/**
 * @callback SetBlockDescription
 * @param {(
 *   info: {
 *     delimiter: string,
 *     lineEnd: string,
 *     postDelimiter: string,
 *     start: string
 *   },
 *   seedTokens: (
 *     tokens?: Partial<import('comment-parser').Tokens>
 *   ) => import('comment-parser').Tokens,
 *   descLines: string[],
 *   postDelims: string[],
 *   prefixes: {
 *     delimiter: string,
 *     start: string
 *   }[]
 * ) => import('comment-parser').Line[]} setter
 * @returns {void}
 */

/**
 * @callback SetDescriptionLines
 * @param {RegExp} matcher
 * @param {(description: string) => string} setter
 * @returns {Integer}
 */

/**
 * @typedef {(
 *   tag: import('comment-parser').Spec,
 *   ...tokens: Partial<import('comment-parser').Tokens>[]
 * ) => void} ChangeTag
 */

/**
 * @callback SetTag
 * @param {import('comment-parser').Spec & {
 *   line: Integer
 * }} tag
 * @param {Partial<import('comment-parser').Tokens>} [tokens]
 * @returns {void}
 */

/**
 * @callback RemoveTag
 * @param {Integer} tagIndex
 * @param {{
 *   removeEmptyBlock?: boolean,
 *   tagSourceOffset?: Integer
 * }} [cfg]
 * @returns {void}
 */

/**
 * @callback AddTag
 * @param {string} targetTagName
 * @param {Integer} [number]
 * @param {Partial<import('comment-parser').Tokens>} [tokens]
 * @returns {void}
 */

/**
 * @callback GetFirstLine
 * @returns {Integer|undefined}
 */

/**
 * @typedef {(
 *   tokens?: Partial<import('comment-parser').Tokens> | undefined
 * ) => import('comment-parser').Tokens} SeedTokens
 */

/**
 * Sets tokens to empty string.
 * @callback EmptyTokens
 * @param {import('comment-parser').Tokens} tokens
 * @returns {void}
 */

/**
 * @callback AddLine
 * @param {Integer} sourceIndex
 * @param {Partial<import('comment-parser').Tokens>} tokens
 * @returns {void}
 */

/**
 * @callback AddLines
 * @param {Integer} tagIndex
 * @param {Integer} tagSourceOffset
 * @param {Integer} numLines
 * @returns {void}
 */

/**
 * @callback MakeMultiline
 * @returns {void}
 */

/**
 * @callback GetFunctionParameterNames
 * @param {boolean} [useDefaultObjectProperties]
 * @param {boolean} [ignoreInterfacedParameters]
 * @returns {import('./jsdocUtils.js').ParamNameInfo[]}
 */

/**
 * @callback HasParams
 * @returns {Integer}
 */

/**
 * @callback IsGenerator
 * @returns {boolean}
 */

/**
 * @callback IsConstructor
 * @returns {boolean}
 */

/**
 * @callback GetJsdocTagsDeep
 * @param {string} tagName
 * @returns {false|{
 *   idx: Integer,
 *   name: string,
 *   type: string
 * }[]}
 */

/**
 * @callback GetPreferredTagName
 * @param {{
 *   tagName: string,
 *   skipReportingBlockedTag?: boolean,
 *   allowObjectReturn?: boolean,
 *   defaultMessage?: string
 * }} cfg
 * @returns {string|undefined|false|{
 *   message: string;
 *   replacement?: string|undefined;
 * }|{
 *   blocked: true,
 *   tagName: string
 * }}
 */

/**
 * @callback IsValidTag
 * @param {string} name
 * @param {string[]} definedTags
 * @returns {boolean}
 */

/**
 * @callback HasATag
 * @param {string[]} names
 * @returns {boolean}
 */

/**
 * @callback HasTag
 * @param {string} name
 * @returns {boolean}
 */

/**
 * @callback ComparePaths
 * @param {string} name
 * @returns {(otherPathName: string) => boolean}
 */

/**
 * @callback DropPathSegmentQuotes
 * @param {string} name
 * @returns {string}
 */

/**
 * @callback AvoidDocs
 * @param {boolean} [exemptSpecialMethods]
 * @returns {boolean}
 */

/**
 * @callback TagMightHaveNamePositionTypePosition
 * @param {string} tagName
 * @param {import('./getDefaultTagStructureForMode.js').
 *   TagStructure[]} [otherModeMaps]
 * @returns {boolean|{otherMode: true}}
 */

/**
 * @callback TagMustHave
 * @param {string} tagName
 * @param {import('./getDefaultTagStructureForMode.js').
 *   TagStructure[]} otherModeMaps
 * @returns {boolean|{
 *   otherMode: false
 * }}
 */

/**
 * @callback TagMissingRequiredTypeOrNamepath
 * @param {import('comment-parser').Spec} tag
 * @param {import('./getDefaultTagStructureForMode.js').
 *   TagStructure[]} otherModeMaps
 * @returns {boolean|{
 *   otherMode: false
 * }}
 */

/**
 * @callback IsNamepathX
 * @param {string} tagName
 * @returns {boolean}
 */

/**
 * @callback GetTagStructureForMode
 * @param {import('./jsdocUtils.js').ParserMode} mde
 * @returns {import('./getDefaultTagStructureForMode.js').TagStructure}
 */

/**
 * @callback MayBeUndefinedTypeTag
 * @param {import('comment-parser').Spec} tag
 * @returns {boolean}
 */

/**
 * @callback HasValueOrExecutorHasNonEmptyResolveValue
 * @param {boolean} anyPromiseAsReturn
 * @param {boolean} [allBranches]
 * @returns {boolean}
 */

/**
 * @callback HasYieldValue
 * @returns {boolean}
 */

/**
 * @callback HasYieldReturnValue
 * @returns {boolean}
 */

/**
 * @callback HasThrowValue
 * @returns {boolean}
 */

/**
 * @callback IsAsync
 * @returns {boolean|undefined}
 */

/**
 * @callback GetTags
 * @param {string} tagName
 * @returns {import('comment-parser').Spec[]}
 */

/**
 * @callback GetPresentTags
 * @param {string[]} tagList
 * @returns {import('@es-joy/jsdoccomment').JsdocTagWithInline[]}
 */

/**
 * @callback FilterTags
 * @param {(tag: import('@es-joy/jsdoccomment').JsdocTagWithInline) => boolean} filter
 * @returns {import('@es-joy/jsdoccomment').JsdocTagWithInline[]}
 */

/**
 * @callback FilterAllTags
 * @param {(tag: (import('comment-parser').Spec|
 *   import('@es-joy/jsdoccomment').JsdocInlineTagNoType)) => boolean} filter
 * @returns {(import('comment-parser').Spec|
 *   import('@es-joy/jsdoccomment').JsdocInlineTagNoType)[]}
 */

/**
 * @callback getInlineTags
 * @returns {(import('comment-parser').Spec|
 *   import('@es-joy/jsdoccomment').JsdocInlineTagNoType & {
 *     line?: number | undefined; column?: number | undefined;
 *   })[]}
 */

/**
 * @callback GetTagsByType
 * @param {import('comment-parser').Spec[]} tags
 * @returns {{
 *   tagsWithNames: import('comment-parser').Spec[],
 *   tagsWithoutNames: import('comment-parser').Spec[]
 * }}
 */

/**
 * @callback HasOptionTag
 * @param {string} tagName
 * @returns {boolean}
 */

/**
 * @callback GetClassNode
 * @returns {Node|null}
 */

/**
 * @callback GetClassJsdoc
 * @returns {null|JsdocBlockWithInline}
 */

/**
 * @callback ClassHasTag
 * @param {string} tagName
 * @returns {boolean}
 */

/**
 * @callback FindContext
 * @param {Context[]} contexts
 * @param {string|undefined} comment
 * @returns {{
 *   foundContext: Context|undefined,
 *   contextStr: string
 * }}
 */

/**
 * @typedef {BasicUtils & {
 *   isIteratingFunction: IsIteratingFunction,
 *   isIteratingFunctionOrVariable: IsIteratingFunction,
 *   isVirtualFunction: IsVirtualFunction,
 *   stringify: Stringify,
 *   reportJSDoc: ReportJSDoc,
 *   getRegexFromString: GetRegexFromString,
 *   getTagDescription: GetTagDescription,
 *   setTagDescription: SetTagDescription,
 *   getDescription: GetDescription,
 *   setBlockDescription: SetBlockDescription,
 *   setDescriptionLines: SetDescriptionLines,
 *   changeTag: ChangeTag,
 *   setTag: SetTag,
 *   removeTag: RemoveTag,
 *   addTag: AddTag,
 *   getFirstLine: GetFirstLine,
 *   seedTokens: SeedTokens,
 *   emptyTokens: EmptyTokens,
 *   addLine: AddLine,
 *   addLines: AddLines,
 *   makeMultiline: MakeMultiline,
 *   moveClosingDelimiterToOwnLine: () => boolean,
 *   newLineEnd: string,
 *   flattenRoots: import('./jsdocUtils.js').FlattenRoots,
 *   getFunctionParameterNames: GetFunctionParameterNames,
 *   hasParams: HasParams,
 *   isGenerator: IsGenerator,
 *   isConstructor: IsConstructor,
 *   getJsdocTagsDeep: GetJsdocTagsDeep,
 *   getPreferredTagName: GetPreferredTagName,
 *   isValidTag: IsValidTag,
 *   hasATag: HasATag,
 *   hasTag: HasTag,
 *   comparePaths: ComparePaths,
 *   dropPathSegmentQuotes: DropPathSegmentQuotes,
 *   avoidDocs: AvoidDocs,
 *   tagMightHaveNamePosition: TagMightHaveNamePositionTypePosition,
 *   tagMightHaveTypePosition: TagMightHaveNamePositionTypePosition,
 *   tagMustHaveNamePosition: TagMustHave,
 *   tagMustHaveTypePosition: TagMustHave,
 *   tagMissingRequiredTypeOrNamepath: TagMissingRequiredTypeOrNamepath,
 *   isNameOrNamepathDefiningTag: IsNamepathX,
 *   isNamepathReferencingTag: IsNamepathX,
 *   isNamepathOrUrlReferencingTag: IsNamepathX,
 *   tagMightHaveNameOrNamepath: IsNamepathX,
 *   tagMightHaveName: IsNamepathX,
 *   tagMightHaveNamepath: IsNamepathX,
 *   getTagStructureForMode: GetTagStructureForMode,
 *   mayBeUndefinedTypeTag: MayBeUndefinedTypeTag,
 *   hasValueOrExecutorHasNonEmptyResolveValue: HasValueOrExecutorHasNonEmptyResolveValue,
 *   hasYieldValue: HasYieldValue,
 *   hasYieldReturnValue: HasYieldReturnValue,
 *   hasThrowValue: HasThrowValue,
 *   isAsync: IsAsync,
 *   getTags: GetTags,
 *   getTagsWithAliases: GetTags,
 *   getPresentTags: GetPresentTags,
 *   filterTags: FilterTags,
 *   filterAllTags: FilterAllTags,
 *   getInlineTags: getInlineTags,
 *   getTagsByType: GetTagsByType,
 *   hasOptionTag: HasOptionTag,
 *   getClassNode: GetClassNode,
 *   getClassJsdoc: GetClassJsdoc,
 *   classHasTag: ClassHasTag,
 *   findContext: FindContext
 * }} Utils
 */

const {
  rewireSpecs,
  seedTokens,
} = util;

/**
 * Whether a line of the block has a tag after an unclosed Markdown fence.
 *   Like `comment-parser`, a line with an odd number of fences (three
 *   backticks) opens or closes one, and the lines in a fence are text, not
 *   tags.
 * @param {import('comment-parser').Line[]} source
 * @returns {boolean}
 */
const hasTagInFence = (source) => {
  let inFence = false;
  for (const {
    tokens,
  } of source) {
    if (inFence && tokens.tag) {
      return true;
    }

    const content = tokens.tag + tokens.postTag + tokens.type +
      tokens.postType + tokens.name + tokens.postName + tokens.description;
    if (content.split('```').length % 2 === 0) {
      inFence = !inFence;
    }
  }

  return false;
};

/**
 * Should use ESLint rule's typing.
 * @typedef {import('eslint').Rule.RuleMetaData} EslintRuleMeta
 */

/**
 * A plain object for tracking state as needed by rules across iterations.
 * @typedef {{
 *   globalTags: boolean,
 *   hasDuplicates: {
 *     [key: string]: boolean
 *   },
 *   selectorMap: {
 *     [selector: string]: {
 *       [comment: string]: Integer
 *     }
 *   },
 *   hasTag: {
 *     [key: string]: boolean
 *   },
 *   hasNonComment: number,
 *   hasNonCommentBeforeTag: {
 *     [key: string]: boolean|number
 *   },
 *   fileTypes?: import('./rules/noUndefinedTypes.js').FileTypes,
 *   foundTypedefValues: string[]
 * }} StateObject
 */

/**
 * The Node AST as supplied by the parser.
 * @typedef {import('eslint').Rule.Node} Node
 */

/*
const {
   align as commentAlign,
  flow: commentFlow,
  indent: commentIndent,
} = transforms;
*/

const globalState = new Map();
/**
 * @param {{
 *   context: import('eslint').Rule.RuleContext,
 *   settings: Settings
 * }} current Read when a method is called, as it may change (see `makeUtils`)
 * @returns {BasicUtils}
 */
const makeBasicUtils = (current) => {
  const utils = /** @type {BasicUtils} */ ({});

  for (const method of [
    'isNameOrNamepathDefiningTag',
    'isNamepathReferencingTag',
    'isNamepathOrUrlReferencingTag',
    'tagMightHaveNameOrNamepath',
    'tagMightHaveName',
    'tagMightHaveNamepath',
  ]) {
    /** @type {IsNamepathX} */
    utils[
      /** @type {"isNameOrNamepathDefiningTag"|"isNamepathReferencingTag"|"isNamepathOrUrlReferencingTag"|"tagMightHaveNameOrNamepath"|"tagMightHaveName"} */ (
        method
      )] = (tagName) => {
      return jsdocUtils[
        /** @type {"isNameOrNamepathDefiningTag"|"isNamepathReferencingTag"|"isNamepathOrUrlReferencingTag"|"tagMightHaveNameOrNamepath"|"tagMightHaveName"} */
        (method)
      ](tagName);
    };
  }

  /** @type {ReportSettings} */
  utils.reportSettings = (message) => {
    current.context.report({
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
      message,
    });
  };

  /** @type {ParseClosureTemplateTag} */
  utils.parseClosureTemplateTag = (tag) => {
    return jsdocUtils.parseClosureTemplateTag(tag);
  };

  utils.pathDoesNotBeginWith = jsdocUtils.pathDoesNotBeginWith;

  /** @type {GetPreferredTagNameObject} */
  utils.getPreferredTagNameObject = ({
    tagName,
  }) => {
    const ret = jsdocUtils.getPreferredTagNameSimple(
      tagName,
      /** @type {import('./jsdocUtils.js').ParserMode} */ (current.settings.mode),
      current.settings.tagNamePreference,
      current.context,
    );
    const isObject = ret && typeof ret === 'object';
    if (ret === false || (isObject && !ret.replacement)) {
      return {
        blocked: true,
        tagName,
      };
    }

    return ret;
  };

  return utils;
};

/**
 * @param {import('eslint').Rule.RuleContext} context
 * @param {Settings} settings
 * @returns {BasicUtils}
 */
const getBasicUtils = (context, settings) => {
  return makeBasicUtils({
    context,
    settings,
  });
};

/**
 * @callback Report
 * @param {string} message
 * @param {import('@eslint/core').RuleFixer|null} [fix]
 * @param {null|
 *   {line?: Integer, column?: Integer}|
 *   import('comment-parser').Spec & {line?: Integer}
 * } [jsdocLoc]
 * @param {undefined|{
 *   [key: string]: string
 * }} [data]
 * @param {import('eslint').Rule.SuggestionReportDescriptor[]} [suggest]
 * @param {string} [word] The wrong word, to mark only this one
 * @returns {void}
 */

/**
 * For a `comment` selector of the form `JsdocBlock:has(JsdocTag[tag=name]...)`
 *   or `JsdocBlock:has(JsdocTag[tag=/regex/]...)` (and no `,`), a test of the
 *   tag names a block must have to match it; `null` for any other selector.
 * @type {Map<string, ((tagName: string) => boolean)|null>}
 */
const requiredTagTests = new Map();

/**
 * @param {string} selector
 * @returns {((tagName: string) => boolean)|null}
 */
const getRequiredTagTest = (selector) => {
  let test = requiredTagTests.get(selector);
  if (test === undefined) {
    const match = selector.includes(',') ?
      null :
      (/^JsdocBlock:has\(JsdocTag\[tag=(?:(?<name>\w+)|\/(?<pattern>[^\/]+)\/)\]/v).exec(selector);
    if (match?.groups?.name) {
      const {
        name,
      } = match.groups;
      test = (tagName) => {
        return tagName === name;
      };
    } else if (match?.groups?.pattern) {
      // As esquery builds it, without flags
      // eslint-disable-next-line require-unicode-regexp -- Same as esquery
      const regex = new RegExp(match.groups.pattern);
      test = (tagName) => {
        return regex.test(tagName);
      };
    } else {
      test = null;
    }

    requiredTagTests.set(selector, test);
  }

  return test;
};

/**
 * A `comment` selector which needs a tag the block does not have cannot
 *   match, so the block is not converted and matched (which rules such as
 *   `require-next-type` otherwise do for every block).
 * @param {import('@es-joy/jsdoccomment').CommentHandler} handler
 * @returns {import('@es-joy/jsdoccomment').CommentHandler}
 */
const skipBlocksWithoutRequiredTag = (handler) => {
  return (commentSelector, jsdoc) => {
    const test = getRequiredTagTest(commentSelector);
    if (test && !jsdoc.tags.some(({
      tag,
    }) => {
      return test(tag);
    })) {
      return false;
    }

    return handler(commentSelector, jsdoc);
  };
};

/**
 * Each node of a file (in the order ESLint visits them, without `Program`)
 *   with its JSDoc block, for each `minLines` and `maxLines`: found once per
 *   file for all the rules iterating all blocks.
 * @type {WeakMap<object, Map<number, Map<number, [
 *   import('eslint').Rule.Node,
 *   import('estree').Comment|null
 * ][]>>>}
 */
const nodeCommentsCache = new WeakMap();

/**
 * @param {import('eslint').SourceCode} sourceCode
 * @param {Settings} settings
 * @returns {[import('eslint').Rule.Node, import('estree').Comment|null][]}
 */
const getNodeComments = (sourceCode, settings) => {
  let byMinLines = nodeCommentsCache.get(getFileKey(sourceCode));
  if (!byMinLines) {
    byMinLines = new Map();
    nodeCommentsCache.set(getFileKey(sourceCode), byMinLines);
  }

  let byMaxLines = byMinLines.get(settings.minLines);
  if (!byMaxLines) {
    byMaxLines = new Map();
    byMinLines.set(settings.minLines, byMaxLines);
  }

  let nodeComments = byMaxLines.get(settings.maxLines);
  if (!nodeComments) {
    /** @type {[import('eslint').Rule.Node, import('estree').Comment|null][]} */
    const list = [];
    const commentByNode = getCommentByNode(sourceCode, settings);

    // A stack, not a recursion, so that a deep AST cannot overflow the call
    //   stack; the children are pushed last first, so that they come out in
    //   ESLint's order
    /** @type {import('eslint').Rule.Node[]} */
    const stack = [
      /** @type {import('eslint').Rule.Node} */ (
        /** @type {unknown} */ (sourceCode.ast)
      ),
    ];
    while (stack.length) {
      const node = /** @type {import('eslint').Rule.Node} */ (stack.pop());
      if (node.type !== 'Program') {
        list.push([
          node, commentByNode.get(node) ?? null,
        ]);
      }

      const children = getChildren(sourceCode, node);
      for (let idx = children.length - 1; idx >= 0; idx--) {
        stack.push(children[idx]);
      }
    }

    nodeComments = list;
    byMaxLines.set(settings.maxLines, nodeComments);
  }

  return nodeComments;
};

/**
 * @param {import('estree').Comment} comment
 * @param {RuleConfig} ruleConfig
 * @returns {JsdocBlockWithInline}
 */
const getBlock = (comment, ruleConfig) => {
  return sharesBlocks(ruleConfig) ? getParsedBlock(comment) : parseComment(comment, '');
};

/**
 * What the `Utils` of a block need.
 * @typedef {{
 *   context: import('eslint').Rule.RuleContext,
 *   indent: string,
 *   iteratingAll: boolean|undefined,
 *   jsdoc: JsdocBlockWithInline,
 *   jsdocNode: import('eslint').AST.Token,
 *   node: Node|null,
 *   report: Report,
 *   ruleConfig: RuleConfig,
 *   settings: Settings,
 *   sourceCode: import('eslint').SourceCode
 * }} UtilsState
 */

/**
 * Makes the `Utils`, whose many functions take longer to make than most rules
 *   take to check a block, so that they can serve one block after another.
 * @returns {{
 *   set: (state: UtilsState) => void,
 *   utils: Utils
 * }}
 */
const makeUtils = () => {
  // Of the block being checked (see `set`)
  /** @type {import('eslint').Rule.RuleContext} */
  let context;
  /** @type {string} */
  let indent;
  /** @type {boolean|undefined} */
  let iteratingAll;
  /** @type {JsdocBlockWithInline} */
  let jsdoc;
  /** @type {import('eslint').AST.Token} */
  let jsdocNode;
  /** @type {Node|null} */
  let node;
  /** @type {Report} */
  let report;
  /** @type {RuleConfig} */
  let ruleConfig;
  /** @type {Settings} */
  let settings;
  /** @type {import('eslint').SourceCode} */
  let sourceCode;
  /** @type {string} */
  let newLineEnd;
  /** @type {Settings['augmentsExtendsReplacesDocs']} */
  let augmentsExtendsReplacesDocs;
  /** @type {Settings['ignoreReplacesDocs']} */
  let ignoreReplacesDocs;
  /** @type {Settings['implementsReplacesDocs']} */
  let implementsReplacesDocs;
  /** @type {Settings['maxLines']} */
  let maxLines;
  /** @type {Settings['minLines']} */
  let minLines;
  /** @type {Settings['mode']} */
  let mode;
  /** @type {Settings['overrideReplacesDocs']} */
  let overrideReplacesDocs;
  /** @type {Settings['tagNamePreference']} */
  let tagNamePreference;

  const current = /** @type {{context: import('eslint').Rule.RuleContext, settings: Settings}} */ ({});

  // Found when needed: most rules never use them
  const getAncestors = () => {
    return /** @type {import('eslint').Rule.Node[]} */ (node ?
      (sourceCode.getAncestors ?
        (
          sourceCode.getAncestors(node)
        /* c8 ignore next 5 */
        ) :
        (
          // @ts-expect-error ESLint 8
          context.getAncestors()
        )) :
      []);
  };

  const utils = /** @type {Utils} */ (makeBasicUtils(current));

  const functionTypes = [
    'ArrowFunctionExpression',
    'FunctionDeclaration',
    'FunctionExpression',
    'MethodDefinition',
    'TSDeclareFunction',
  ];

  /** @type {IsIteratingFunction} */
  utils.isIteratingFunction = () => {
    return !iteratingAll || functionTypes.includes(String(node?.type));
  };

  // The block of a variable holding a function is iterated with the function
  /** @type {IsIteratingFunction} */
  utils.isIteratingFunctionOrVariable = () => {
    return utils.isIteratingFunction();
  };

  /** @type {IsVirtualFunction} */
  utils.isVirtualFunction = () => {
    return Boolean(iteratingAll) && utils.hasATag([
      'callback', 'function', 'func', 'method',
    ]);
  };

  /** @type {Stringify} */
  utils.stringify = (tagBlock, specRewire) => {
    let block;
    if (specRewire) {
      block = rewireSpecs(tagBlock);
    }

    return commentStringify(/** @type {import('comment-parser').Block} */ (
      specRewire ? block : tagBlock));
  };

  /**
   * The new block text for each fix handler. A handler given to several
   *   reports (as `require-param` does, so each report fixes every missing
   *   tag) makes the same change for each, so the text is built only once
   *   (as otherwise k reports each build a block of k tags, which takes cubic
   *   time and memory). It is `null` when the handler gives no fix.
   * @type {WeakMap<
   *   (fixer: import('eslint').Rule.RuleFixer) => import('eslint').Rule.Fix|void,
   *   string|null
   * >}
   */
  let replacementByHandler;

  /** @type {ReportJSDoc} */
  utils.reportJSDoc = (msg, tag, handler, specRewire, data, suggestions) => {
    /**
     * @param {(fixer: import('eslint').Rule.RuleFixer) => import('eslint').Rule.Fix|void} fixHandler
     * @returns {import('eslint').Rule.ReportFixer}
     */
    const makeFix = (fixHandler) => {
      return (fixer) => {
        const extraFix = fixHandler(fixer);

        let replacement = replacementByHandler.get(fixHandler);
        if (replacement === undefined) {
          replacement = utils.stringify(jsdoc, specRewire);
          // A tag added after an unclosed fence is text when the block is
          //   parsed again, so it would be reported, and added, on each pass
          if (hasTagInFence(jsdoc.source)) {
            replacement = null;
          }

          replacementByHandler.set(fixHandler, replacement);
        }

        if (replacement === null) {
          return null;
        }

        if (!replacement) {
          const text = sourceCode.getText();
          const lastLineBreakPos = jsdocUtils.getLineBreakBefore(
            text, jsdocNode.range[0],
          );
          const textAfter = text.slice(jsdocNode.range[1]);
          // The whole line goes only if the block is alone on it; code after
          //   the block (`/** @type {number} */ let x = 5`) keeps its line
          const isAloneOnLine = (/^[ \t]*(?:\r?\n|$)/v).test(textAfter);
          if (lastLineBreakPos > -1 && isAloneOnLine) {
            return [
              fixer.removeRange([
                lastLineBreakPos, jsdocNode.range[1],
              ]),
              /* c8 ignore next 2 -- Guard */
              ...(extraFix ? [
                extraFix,
              ] : []),
            ];
          }

          // A block ending a line of code (`const a = 1 /** */`) goes with the
          //   spaces around it, and the line break stays; a block starting
          //   the file goes with its line break
          if (isAloneOnLine) {
            const start = text.slice(0, jsdocNode.range[0]).trimEnd().length;
            const [
              trailing,
            ] = /** @type {RegExpExecArray} */ (
              (start ? /^[ \t]*/v : /^[ \t]*(?:\r?\n)?/v).exec(textAfter)
            );

            return [
              fixer.removeRange([
                start, jsdocNode.range[1] + trailing.length,
              ]),
              /* c8 ignore next 2 -- Guard */
              ...(extraFix ? [
                extraFix,
              ] : []),
            ];
          }

          return [
            fixer.removeRange(
              (/\s/v).test(text.charAt(jsdocNode.range[1])) ?
                [
                  jsdocNode.range[0], jsdocNode.range[1] + 1,
                ] :
                jsdocNode.range,
            ),
            /* c8 ignore next 2 -- Guard */
            ...(extraFix ? [
              extraFix,
            ] : []),
          ];
        }

        return [
          fixer.replaceText(jsdocNode, replacement),
          ...(extraFix ? [
            extraFix,
          ] : []),
        ];
      };
    };

    report(
      msg,
      handler ? makeFix(handler) : null,
      tag,
      data,
      suggestions?.map(({
        desc,
        handler: suggestionHandler,
      }) => {
        return {
          desc,
          fix: makeFix(suggestionHandler),
        };
      }),
    );
  };

  /** @type {GetRegexFromString} */
  utils.getRegexFromString = (str, requiredFlags) => {
    return jsdocUtils.getRegexFromString(str, requiredFlags);
  };

  /** @type {GetTagDescription} */
  utils.getTagDescription = (tg, returnArray) => {
    return jsdocUtils.getTagDescription(tg, returnArray);
  };

  /** @type {SetTagDescription} */
  utils.setTagDescription = (tg, matcher, setter) => {
    let finalIdx = 0;
    tg.source.some(({
      tokens: {
        description,
      },
    }, idx) => {
      if (description && matcher.test(description)) {
        tg.source[idx].tokens.description = setter(description);
        finalIdx = idx;
        return true;
      }

      return false;
    });

    return finalIdx;
  };

  /** @type {GetDescription} */
  utils.getDescription = () => {
    /** @type {string[]} */
    const descriptions = [];
    let lastDescriptionLine = 0;
    let tagsBegun = false;
    jsdoc.source.some(({
      tokens: {
        description,
        end,
        tag,
      },
    }, idx) => {
      if (tag) {
        tagsBegun = true;
      }

      if (idx && (tag || end)) {
        lastDescriptionLine = idx - 1;
        if (!tagsBegun && description) {
          descriptions.push(description);
        }

        return true;
      }

      if (!tagsBegun && (idx || description)) {
        descriptions.push(description || (descriptions.length ? '' : '\n'));
      }

      return false;
    });

    return {
      description: descriptions.join('\n'),
      descriptions,
      lastDescriptionLine,
    };
  };

  /** @type {SetBlockDescription} */
  utils.setBlockDescription = (setter) => {
    /** @type {string[]} */
    const descLines = [];
    /** @type {string[]} */
    const postDelims = [];
    /**
     * @type {{
     *   delimiter: string,
     *   start: string
     * }[]}
     */
    const prefixes = [];
    /**
     * @type {undefined|Integer}
     */
    let startIdx;
    /**
     * @type {undefined|Integer}
     */
    let endIdx;

    /**
     * @type {undefined|{
     *   delimiter: string,
     *   lineEnd: string,
     *   postDelimiter: string,
     *   start: string
     * }}
     */
    let info;

    jsdoc.source.some(({
      tokens: {
        delimiter,
        description,
        end,
        postDelimiter,
        start,
        tag,
      },
    }, idx) => {
      if (delimiter === '/**') {
        return false;
      }

      if (startIdx === undefined) {
        startIdx = idx;
        info = {
          delimiter,
          // So that new lines keep CRLF line breaks
          lineEnd: utils.newLineEnd,
          postDelimiter,
          start,
        };
      }

      if (tag || end) {
        endIdx = idx;
        return true;
      }

      postDelims.push(postDelimiter);
      prefixes.push({
        delimiter,
        start,
      });
      descLines.push(description);
      return false;
    });

    /* c8 ignore else -- Won't be called if missing */
    if (descLines.length) {
      jsdoc.source.splice(
        /** @type {Integer} */ (startIdx),
        /** @type {Integer} */ (endIdx) - /** @type {Integer} */ (startIdx),
        ...setter(
          /**
           * @type {{
           *   delimiter: string,
           *   lineEnd: string,
           *   postDelimiter: string,
           *   start: string
           * }}
           */
          (info),
          seedTokens,
          descLines,
          postDelims,
          prefixes,
        ),
      );
    }
  };

  /** @type {SetDescriptionLines} */
  utils.setDescriptionLines = (matcher, setter) => {
    let finalIdx = 0;
    jsdoc.source.some(({
      tokens: {
        description,
        tag,
      },
    }, idx) => {
      // The closing line may have text, which is still part of the description
      /* c8 ignore next 3 -- Already checked */
      if (idx && tag) {
        return true;
      }

      if (description && matcher.test(description)) {
        jsdoc.source[idx].tokens.description = setter(description);
        finalIdx = idx;
        return true;
      }

      return false;
    });

    return finalIdx;
  };

  /** @type {ChangeTag} */
  utils.changeTag = (tag, ...tokens) => {
    for (const [
      idx,
      src,
    ] of tag.source.entries()) {
      src.tokens = {
        ...src.tokens,
        ...tokens[idx],
      };
    }
  };

  /** @type {SetTag} */
  utils.setTag = (tag, tokens) => {
    tag.source = [
      {
        number: tag.line,
        // Or tag.source[0].number?
        source: '',
        tokens: seedTokens({
          delimiter: '*',
          lineEnd: utils.newLineEnd,
          postDelimiter: ' ',
          start: indent + ' ',
          tag: '@' + tag.tag,
          ...tokens,
        }),
      },
    ];
  };

  /** @type {RemoveTag} */
  utils.removeTag = (tagIndex, {
    removeEmptyBlock = false,
    tagSourceOffset = 0,
  } = {}) => {
    // Otherwise removing the tag's last line would remove the delimiter too
    if (jsdoc.tags[tagIndex].source.some(({
      tokens: {
        end,
      },
    }) => {
      return end;
    })) {
      utils.moveClosingDelimiterToOwnLine();
    }

    const {
      source: tagSource,
    } = jsdoc.tags[tagIndex];
    /** @type {Integer|undefined} */
    let lastIndex;
    const firstNumber = jsdoc.source[0].number;
    tagSource.some(({
      number,
    }, tagIdx) => {
      const sourceIndex = jsdoc.source.findIndex(({
        number: srcNumber,
      }) => {
        return number === srcNumber;
      });
      // c8 ignore else
      if (sourceIndex > -1) {
        let spliceCount = 1;
        tagSource.slice(tagIdx + 1).some(({
          tokens: {
            end: ending,
            tag,
          },
        }) => {
          if (!tag && !ending) {
            spliceCount++;

            return false;
          }

          return true;
        });

        const spliceIdx = sourceIndex + tagSourceOffset;

        const {
          delimiter,
          end,
        } = jsdoc.source[spliceIdx].tokens;

        if (
          spliceIdx === 0 && jsdoc.tags.length >= 2 ||
          !removeEmptyBlock && (end || delimiter === '/**')
        ) {
          const {
            tokens,
          } = jsdoc.source[spliceIdx];
          for (const item of [
            'postDelimiter',
            'tag',
            'postTag',
            'type',
            'postType',
            'name',
            'postName',
            'description',
          ]) {
            tokens[
              /**
               * @type {"postDelimiter"|"tag"|"type"|"postType"|
               *   "postTag"|"name"|"postName"|"description"}
               */ (
                item
              )
            ] = '';
          }

          // The tag's continuation lines go with it
          jsdoc.source.splice(spliceIdx + 1, spliceCount - 1);
          tagSource.splice(tagIdx + 1, spliceCount - 1);
        } else {
          jsdoc.source.splice(spliceIdx, spliceCount - tagSourceOffset + (spliceIdx ? 0 : jsdoc.source.length));
          tagSource.splice(tagIdx + tagSourceOffset, spliceCount - tagSourceOffset + (spliceIdx ? 0 : jsdoc.source.length));
        }

        lastIndex = sourceIndex;

        return true;
      }
      /* c8 ignore next 2 */
      // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
      return false;
    });

    // A tag on a later line leaves the `/**` and `*/` lines: with nothing else
    //   left, remove the whole block, as for a tag on the first line
    if (removeEmptyBlock && jsdoc.source.every(({
      tokens: {
        description,
        name,
        tag,
        type,
      },
    }) => {
      return !description && !name && !tag && !type;
    })) {
      jsdoc.source.splice(0);
    }

    for (const [
      idx,
      src,
    ] of jsdoc.source.slice(lastIndex).entries()) {
      src.number = firstNumber + /** @type {Integer} */ (lastIndex) + idx;
    }

    // Todo: Once rewiring of tags may be fixed in comment-parser to reflect
    //         missing tags, this step should be added here (so that, e.g.,
    //         if accessing `jsdoc.tags`, such as to add a new tag, the
    //         correct information will be available)
  };

  // `comment-parser` keeps the `\r` of a CRLF line break in `lineEnd`

  // From last to first, as printed on a line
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
   * @param {import('comment-parser').Tokens} lineTokens
   * @returns {boolean}
   */
  const hasContent = (lineTokens) => {
    return contentKeys.some((key) => {
      return lineTokens[key];
    });
  };

  /**
   * Moves a closing delimiter which follows content on the same line to a
   * line of its own.
   * @returns {boolean} Whether a change was made
   */
  utils.moveClosingDelimiterToOwnLine = () => {
    const closingIndex = jsdoc.source.length - 1;
    const {
      tokens: closingTokens,
    } = jsdoc.source[closingIndex];

    if (!closingTokens.end || !hasContent(closingTokens)) {
      return false;
    }

    const {
      end,
      lineEnd,
    } = closingTokens;

    // Tags may hold their own copies of the line (see `rewireSpecs`)
    const {
      number: closingNumber,
    } = jsdoc.source[closingIndex];
    const lines = [
      jsdoc.source[closingIndex],
      ...jsdoc.tags.flatMap(({
        source,
      }) => {
        return source.filter(({
          number,
        }) => {
          return number === closingNumber;
        });
      }),
    ];

    for (const {
      tokens: lineTokens,
    } of lines) {
      lineTokens.end = '';
      lineTokens.lineEnd = newLineEnd;

      // Strip the whitespace which preceded the closing delimiter
      const lastKey = /** @type {NonNullable<typeof contentKeys[number]>} */ (
        contentKeys.find((key) => {
          return lineTokens[key];
        })
      );
      lineTokens[lastKey] = lineTokens[lastKey].trimEnd();
    }

    utils.addLine(closingIndex + 1, {
      end,
      lineEnd,
      start: indent + ' ',
    });

    return true;
  };

  /**
   * Prepares the block for, and gets, the index at which a new tag belongs:
   * after the last line of the last tag (including its continuation lines),
   * or at the end of a description if there are no tags, and in any case
   * before the closing delimiter, which is moved to a line of its own
   * (mutating `jsdoc.source`) if need be.
   * @returns {Integer}
   */
  const prepareTagInsertionIndex = () => {
    const closingIndex = jsdoc.source.length - 1;

    if (utils.moveClosingDelimiterToOwnLine()) {
      return closingIndex + 1;
    }

    if (!jsdoc.source.some(({
      tokens: {
        tag,
      },
    }) => {
      return tag;
    })) {
      return closingIndex;
    }

    // Blank lines before the closing delimiter do not belong to the tag
    return jsdoc.source.findLastIndex(({
      tokens: lineTokens,
    }, idx) => {
      return idx < closingIndex && hasContent(lineTokens);
    }) + 1;
  };

  /** @type {AddTag} */
  utils.addTag = (
    targetTagName,
    number,
    tokens = {},
  ) => {
    if (number === undefined && jsdoc.source.length === 1) {
      utils.makeMultiline();
    }

    const insertionIndex = number ?? prepareTagInsertionIndex();

    jsdoc.source.splice(insertionIndex, 0, {
      number: insertionIndex,
      source: '',
      tokens: seedTokens({
        delimiter: '*',
        lineEnd: newLineEnd,
        postDelimiter: ' ',
        start: indent + ' ',
        tag: `@${targetTagName}`,
        ...tokens,
      }),
    });
    for (const src of jsdoc.source.slice(insertionIndex + 1)) {
      src.number++;
    }
  };

  /** @type {GetFirstLine} */
  utils.getFirstLine = () => {
    let firstLine;
    for (const {
      number,
      tokens: {
        tag,
      },
    } of jsdoc.source) {
      if (tag) {
        firstLine = number;
        break;
      }
    }

    return firstLine;
  };

  /** @type {SeedTokens} */
  utils.seedTokens = seedTokens;

  /** @type {EmptyTokens} */
  utils.emptyTokens = (tokens) => {
    for (const prop of [
      'start',
      'postDelimiter',
      'tag',
      'type',
      'postType',
      'postTag',
      'name',
      'postName',
      'description',
      'end',
      'lineEnd',
    ]) {
      tokens[
        /**
         * @type {"start"|"postDelimiter"|"tag"|"type"|"postType"|
         *   "postTag"|"name"|"postName"|"description"|"end"|"lineEnd"}
         */ (
          prop
        )
      ] = '';
    }
  };

  /** @type {AddLine} */
  utils.addLine = (sourceIndex, tokens) => {
    const number = (jsdoc.source[sourceIndex - 1]?.number || 0) + 1;
    jsdoc.source.splice(sourceIndex, 0, {
      number,
      source: '',
      tokens: seedTokens(tokens),
    });

    for (const src of jsdoc.source.slice(number + 1)) {
      src.number++;
    }
    // If necessary, we can rewire the tags (misnamed method)
    // rewireSource(jsdoc);
  };

  /** @type {AddLines} */
  utils.addLines = (tagIndex, tagSourceOffset, numLines) => {
    const {
      source: tagSource,
    } = jsdoc.tags[tagIndex];
    /** @type {Integer|undefined} */
    let lastIndex;
    const firstNumber = jsdoc.source[0].number;
    tagSource.some(({
      number,
    }) => {
      const makeLine = () => {
        return {
          number,
          source: '',
          tokens: seedTokens({
            delimiter: '*',
            lineEnd: newLineEnd,
            start: indent + ' ',
          }),
        };
      };

      const makeLines = () => {
        return Array.from({
          length: numLines,
        }, makeLine);
      };

      const sourceIndex = jsdoc.source.findIndex(({
        number: srcNumber,
        tokens: {
          end,
        },
      }) => {
        return number === srcNumber && !end;
      });
      // c8 ignore else
      if (sourceIndex > -1) {
        const lines = makeLines();
        jsdoc.source.splice(sourceIndex + tagSourceOffset, 0, ...lines);

        // tagSource.splice(tagIdx + 1, 0, ...makeLines());
        lastIndex = sourceIndex;

        return true;
      }
      /* c8 ignore next 2 */
      // eslint-disable-next-line @stylistic/padding-line-between-statements -- c8
      return false;
    });

    for (const [
      idx,
      src,
    ] of jsdoc.source.slice(lastIndex).entries()) {
      src.number = firstNumber + /** @type {Integer} */ (lastIndex) + idx;
    }
  };

  /** @type {MakeMultiline} */
  utils.makeMultiline = () => {
    const {
      source: [
        {
          tokens,
        },
      ],
    } = jsdoc;
    const {
      description,
      lineEnd,
      name,
      postDelimiter,
      tag,
      type,
    } = tokens;

    let {
      tokens: {
        postName,
        postTag,
        postType,
      },
    } = jsdoc.source[0];

    // Strip trailing leftovers from single line ending
    if (!description) {
      if (postName) {
        postName = '';
      } else if (postType) {
        postType = '';
      } else /* c8 ignore else -- `comment-parser` prevents empty blocks currently per https://github.com/syavorsky/comment-parser/issues/128 */ if (postTag) {
        postTag = '';
      }
    }

    utils.emptyTokens(tokens);
    tokens.lineEnd = newLineEnd;

    // An empty block (`/** */`) has no text to move to its own line, which
    //   would be left as an empty ` * ` line
    const hasText = Boolean(description || tag || name || type);
    if (hasText) {
      utils.addLine(1, {
        delimiter: '*',

        // If a description were present, it may have whitespace attached
        //   due to being at the end of the single line
        description: description.trimEnd(),
        lineEnd: newLineEnd,
        name,
        postDelimiter,
        postName,
        postTag,
        postType,
        start: indent + ' ',
        tag,
        type,
      });
    }

    utils.addLine(hasText ? 2 : 1, {
      end: '*/',
      lineEnd,
      start: indent + ' ',
    });
  };

  /**
   * @type {import('./jsdocUtils.js').FlattenRoots}
   */
  utils.flattenRoots = jsdocUtils.flattenRoots;

  /** @type {GetFunctionParameterNames} */
  utils.getFunctionParameterNames = (useDefaultObjectProperties, ignoreInterfacedParameters) => {
    return jsdocUtils.getFunctionParameterNames(node, useDefaultObjectProperties, ignoreInterfacedParameters);
  };

  /** @type {HasParams} */
  utils.hasParams = () => {
    return jsdocUtils.hasParams(/** @type {Node} */ (node));
  };

  /** @type {IsGenerator} */
  utils.isGenerator = () => {
    return node !== null && Boolean(
      /**
       * @type {import('estree').FunctionDeclaration|
       *   import('estree').FunctionExpression}
       */ (node).generator ||
      node.type === 'MethodDefinition' && node.value.generator ||
      [
        'ExportDefaultDeclaration', 'ExportNamedDeclaration',
      ].includes(node.type) &&
      /** @type {import('estree').FunctionDeclaration} */
      (
        /**
         * @type {import('estree').ExportNamedDeclaration|
         *   import('estree').ExportDefaultDeclaration}
         */ (node).declaration
      )?.generator,
    );
  };

  /** @type {IsConstructor} */
  utils.isConstructor = () => {
    return jsdocUtils.isConstructor(/** @type {Node} */ (node));
  };

  /** @type {GetJsdocTagsDeep} */
  utils.getJsdocTagsDeep = (tagName) => {
    const name = /** @type {string|false} */ (utils.getPreferredTagName({
      tagName,
    }));
    if (!name) {
      return false;
    }

    return jsdocUtils.getJsdocTagsDeep(jsdoc, name);
  };

  /** @type {GetPreferredTagName} */
  utils.getPreferredTagName = (args) => {
    return jsdocUtils.getPreferredTagName(
      jsdoc, {
        ...args,
        context,
        mode,
        report,
        tagNamePreference,
      },
    );
  };

  /** @type {IsValidTag} */
  utils.isValidTag = (name, definedTags) => {
    return jsdocUtils.isValidTag(context, mode, name, definedTags);
  };

  /** @type {HasATag} */
  utils.hasATag = (names) => {
    return jsdocUtils.hasATag(jsdoc, names);
  };

  /** @type {HasTag} */
  utils.hasTag = (name) => {
    return jsdocUtils.hasTag(jsdoc, name);
  };

  /** @type {ComparePaths} */
  utils.comparePaths = (name) => {
    return jsdocUtils.comparePaths(name);
  };

  /** @type {DropPathSegmentQuotes} */
  utils.dropPathSegmentQuotes = (name) => {
    return jsdocUtils.dropPathSegmentQuotes(name);
  };

  /** @type {AvoidDocs} */
  utils.avoidDocs = (
    exemptSpecialMethods = true,
  ) => {
    if (
      ignoreReplacesDocs !== false &&
        (utils.hasTag('ignore') || utils.classHasTag('ignore')) ||
      overrideReplacesDocs !== false &&
        (utils.hasTag('override') || utils.classHasTag('override')) ||
      implementsReplacesDocs !== false &&
        (utils.hasTag('implements') || utils.classHasTag('implements')) ||

      augmentsExtendsReplacesDocs &&
        (utils.hasATag([
          'augments', 'extends',
        ]) ||
          utils.classHasTag('augments') ||
            utils.classHasTag('extends'))) {
      return true;
    }

    if (exemptSpecialMethods && jsdocUtils.exemptSpeciaMethods(
      jsdoc,
      node,
      context,
      /** @type {import('json-schema').JSONSchema4|import('json-schema').JSONSchema4[]} */ (
        ruleConfig.meta.schema
      ),
    )) {
      return true;
    }

    const exemptedBy = context.options[0]?.exemptedBy ?? [
      'inheritDoc',
      ...mode === 'closure' ? [] : [
        'inheritdoc',
      ],
    ];
    if (
      exemptedBy.length && (
        utils.getPresentTags(exemptedBy).length ||
        // TSDoc only has the inline form, e.g., `{@inheritDoc Foo.bar}`
        utils.getInlineTags().some(({
          tag,
        }) => {
          return exemptedBy.includes(tag);
        })
      )
    ) {
      return true;
    }

    return false;
  };

  for (const method of [
    'tagMightHaveNamePosition',
    'tagMightHaveTypePosition',
  ]) {
    /** @type {TagMightHaveNamePositionTypePosition} */
    utils[
      /** @type {"tagMightHaveNamePosition"|"tagMightHaveTypePosition"} */ (
        method
      )
    ] = (tagName, otherModeMaps) => {
      const result = jsdocUtils[
        /** @type {"tagMightHaveNamePosition"|"tagMightHaveTypePosition"} */
        (method)
      ](tagName);
      if (result) {
        return true;
      }

      if (!otherModeMaps) {
        return false;
      }

      const otherResult = otherModeMaps.some((otherModeMap) => {
        return jsdocUtils[
          /** @type {"tagMightHaveNamePosition"|"tagMightHaveTypePosition"} */
          (method)
        ](tagName, otherModeMap);
      });

      return otherResult ? {
        otherMode: true,
      } : false;
    };
  }

  /** @type {TagMissingRequiredTypeOrNamepath} */
  utils.tagMissingRequiredTypeOrNamepath = (tagName, otherModeMaps) => {
    const result = jsdocUtils.tagMissingRequiredTypeOrNamepath(tagName);
    if (!result) {
      return false;
    }

    const otherResult = otherModeMaps.every((otherModeMap) => {
      return jsdocUtils.tagMissingRequiredTypeOrNamepath(tagName, otherModeMap);
    });

    return otherResult ? true : {
      otherMode: false,
    };
  };

  for (const method of [
    'tagMustHaveNamePosition',
    'tagMustHaveTypePosition',
  ]) {
    /** @type {TagMustHave} */
    utils[
      /** @type {"tagMustHaveNamePosition"|"tagMustHaveTypePosition"} */
      (method)
    ] = (tagName, otherModeMaps) => {
      const result = jsdocUtils[
        /** @type {"tagMustHaveNamePosition"|"tagMustHaveTypePosition"} */
        (method)
      ](tagName);
      if (!result) {
        return false;
      }

      // if (!otherModeMaps) { return true; }

      const otherResult = otherModeMaps.every((otherModeMap) => {
        return jsdocUtils[
          /** @type {"tagMustHaveNamePosition"|"tagMustHaveTypePosition"} */
          (method)
        ](tagName, otherModeMap);
      });

      return otherResult ? true : {
        otherMode: false,
      };
    };
  }

  /** @type {GetTagStructureForMode} */
  utils.getTagStructureForMode = (mde) => {
    return jsdocUtils.getTagStructureForMode(mde, settings.structuredTags);
  };

  /** @type {MayBeUndefinedTypeTag} */
  utils.mayBeUndefinedTypeTag = (tag) => {
    return jsdocUtils.mayBeUndefinedTypeTag(tag, settings.mode);
  };

  /** @type {HasValueOrExecutorHasNonEmptyResolveValue} */
  utils.hasValueOrExecutorHasNonEmptyResolveValue = (anyPromiseAsReturn, allBranches) => {
    return jsdocUtils.hasValueOrExecutorHasNonEmptyResolveValue(
      /** @type {Node} */ (node), anyPromiseAsReturn, allBranches,
    );
  };

  /** @type {HasYieldValue} */
  utils.hasYieldValue = () => {
    if ([
      'ExportDefaultDeclaration', 'ExportNamedDeclaration',
    ].includes(/** @type {Node} */ (node).type)) {
      return jsdocUtils.hasYieldValue(
        /** @type {import('estree').Declaration|import('estree').Expression} */ (
          /** @type {import('estree').ExportNamedDeclaration|import('estree').ExportDefaultDeclaration} */
          (node).declaration
        ),
      );
    }

    return jsdocUtils.hasYieldValue(/** @type {Node} */ (node));
  };

  /** @type {HasYieldReturnValue} */
  utils.hasYieldReturnValue = () => {
    return jsdocUtils.hasYieldValue(/** @type {Node} */ (node), true);
  };

  /** @type {HasThrowValue} */
  utils.hasThrowValue = () => {
    return jsdocUtils.hasThrowValue(node);
  };

  /** @type {IsAsync} */
  utils.isAsync = () => {
    return Boolean(node && 'async' in node && node.async);
  };

  /** @type {GetTags} */
  utils.getTags = (tagName) => {
    return jsdocUtils.getTags(jsdoc, tagName);
  };

  // A tag written with an alias of the preferred tag, e.g., `@return` for
  //   `@returns`, documents the same thing; `check-tag-names` reports the
  //   alias itself
  /** @type {GetTags} */
  utils.getTagsWithAliases = (tagName) => {
    return jsdocUtils.filterTags(jsdoc, ({
      tag,
    }) => {
      const preferred = utils.getPreferredTagNameObject({
        tagName: tag,
      });
      return (typeof preferred === 'object' ?
        /** @type {{replacement?: string}} */ (preferred).replacement :
        preferred) === tagName;
    });
  };

  /** @type {GetPresentTags} */
  utils.getPresentTags = (tagList) => {
    return jsdocUtils.filterTags(jsdoc, (tag) => {
      return tagList.includes(tag.tag);
    });
  };

  /** @type {FilterTags} */
  utils.filterTags = (filter) => {
    return jsdocUtils.filterTags(jsdoc, (tag) => {
      return filter(tag);
    });
  };

  /** @type {FilterAllTags} */
  utils.filterAllTags = (filter) => {
    const tags = jsdocUtils.getAllTags(jsdoc);
    return tags.filter((tag) => {
      return filter(tag);
    });
  };

  utils.getInlineTags = () => {
    return jsdocUtils.getInlineTags(jsdoc);
  };

  /** @type {GetTagsByType} */
  utils.getTagsByType = (tags) => {
    return jsdocUtils.getTagsByType(context, mode, tags);
  };

  /** @type {HasOptionTag} */
  utils.hasOptionTag = (tagName) => {
    const {
      tags,
    } = context.options[0] ?? {};

    return Boolean(tags && tags.includes(tagName));
  };

  /** @type {GetClassNode} */
  utils.getClassNode = () => {
    return [
      ...getAncestors(), node,
    ].toReversed().find((parent) => {
      return parent && [
        'ClassDeclaration', 'ClassExpression',
      ].includes(parent.type);
    }) ?? null;
  };

  /** @type {GetClassJsdoc} */
  utils.getClassJsdoc = () => {
    const classNode = utils.getClassNode();

    if (!classNode) {
      return null;
    }

    const classJsdocNode = getJSDocComment(sourceCode, classNode, {
      maxLines,
      minLines,
    });

    if (classJsdocNode) {
      return getBlock(
        /** @type {import('estree').Comment} */ (
          /** @type {unknown} */ (classJsdocNode)
        ),
        ruleConfig,
      );
    }

    return null;
  };

  /** @type {ClassHasTag} */
  utils.classHasTag = (tagName) => {
    const classJsdoc = utils.getClassJsdoc();

    return classJsdoc !== null && jsdocUtils.hasTag(classJsdoc, tagName);
  };

  /** @type {ForEachPreferredTag} */
  utils.forEachPreferredTag = (tagName, arrayHandler, skipReportingBlockedTag) => {
    return jsdocUtils.forEachPreferredTag(
      jsdoc, tagName, arrayHandler, {
        context,
        mode,
        report,
        skipReportingBlockedTag,
        tagNamePreference,
      },
    );
  };

  /** @type {FindContext} */
  utils.findContext = (contexts, comment) => {
    const foundContext = contexts.find((cntxt) => {
      return typeof cntxt === 'string' ?
        cntxt === 'any' || esquery.matches(
          /** @type {Node} */ (node),
          esquery.parse(cntxt),
          undefined,
          {
            visitorKeys: sourceCode.visitorKeys,
          },
        ) :
        (!cntxt.context || cntxt.context === 'any' ||
        esquery.matches(
          /** @type {Node} */ (node),
          esquery.parse(cntxt.context),
          undefined,
          {
            visitorKeys: sourceCode.visitorKeys,
          },
        )) && comment === cntxt.comment;
    });

    const contextStr = typeof foundContext === 'object' ?
      foundContext.context ?? 'any' :
      String(foundContext);

    return {
      contextStr,
      foundContext,
    };
  };

  /**
   * @param {UtilsState} state
   * @returns {void}
   */
  const set = (state) => {
    ({
      context,
      indent,
      iteratingAll,
      jsdoc,
      jsdocNode,
      node,
      report,
      ruleConfig,
      settings,
      sourceCode,
    } = state);
    ({
      augmentsExtendsReplacesDocs,
      ignoreReplacesDocs,
      implementsReplacesDocs,
      maxLines,
      minLines,
      mode,
      overrideReplacesDocs,
      tagNamePreference,
    } = settings);
    current.context = context;
    current.settings = settings;
    newLineEnd = jsdocUtils.usesCrlf(sourceCode) ? '\r' : '';
    utils.newLineEnd = newLineEnd;
    replacementByHandler = new WeakMap();
  };

  return {
    set,
    utils,
  };
};

/**
 * The `Utils` not in use: more than one is made only when a rule lints code
 *   itself while it runs (as `check-examples` does).
 * @type {ReturnType<typeof makeUtils>[]}
 */
const freeUtils = [];

/**
 * @typedef {{
 *   [key: string]: false|string|{
 *     message: string,
 *     replacement?: false|string
 *     skipRootChecking?: boolean
 *     unifyParentAndChildTypeChecks?: boolean
 *   }
 * }} PreferredTypes
 */
/**
 * @typedef {{
 *   [key: string]: {
 *     name?: "text"|"name-defining"|"namepath-defining"|"namepath-referencing"|false,
 *     type?: boolean|string[],
 *     required?: ("name"|"type"|"typeOrNameRequired")[]
 *   }
 * }} StructuredTags
 */
/**
 * Settings from ESLint types.
 * @typedef {{
 *   maxLines: Integer,
 *   minLines: Integer,
 *   tagNamePreference: import('./jsdocUtils.js').TagNamePreference,
 *   mode: import('./jsdocUtils.js').ParserMode,
 *   preferredTypes: PreferredTypes,
 *   structuredTags: StructuredTags,
 *   contexts?: Context[],
 *   augmentsExtendsReplacesDocs?: boolean,
 *   ignoreReplacesDocs?: boolean,
 *   implementsReplacesDocs?: boolean,
 *   overrideReplacesDocs?: boolean,
 *   ignoreInternal?: boolean,
 *   ignorePrivate?: boolean,
 *   exemptDestructuredRootsFromChecks?: boolean,
 *   skipInvokedExpressionsForCommentFinding?: boolean
 * }} Settings
 */

/**
 * @typedef {{
 *   settings?: {
 *     jsdoc?: {
 *       ignorePrivate: boolean,
 *       ignoreInternal: boolean,
 *       maxLines: Integer,
 *       minLines: Integer,
 *       tagNamePreference: import('./jsdocUtils.js').TagNamePreference,
 *       preferredTypes: PreferredTypes,
 *       structuredTags: StructuredTags,
 *       overrideReplacesDocs: boolean,
 *       ignoreReplacesDocs: boolean,
 *       implementsReplacesDocs: boolean,
 *       augmentsExtendsReplacesDocs: boolean,
 *       exemptDestructuredRootsFromChecks: boolean,
 *       skipInvokedExpressionsForCommentFinding: boolean,
 *       mode: import('./jsdocUtils.js').ParserMode,
 *       contexts: Context[],
 *     }
 *   }
 * }} JSDocSettings
 */

/**
 * @param {import('eslint').Rule.RuleContext & JSDocSettings} context
 * @returns {Settings|false}
 */
const getSettings = (context) => {
  const minLines = Number(context.settings.jsdoc?.minLines ?? 0);

  /* eslint-disable perfectionist/sort-objects */
  const settings = {
    // All rules
    ignorePrivate: Boolean(context.settings.jsdoc?.ignorePrivate),
    ignoreInternal: Boolean(context.settings.jsdoc?.ignoreInternal),
    // No block could be found with a `maxLines` below `minLines`
    maxLines: Number(context.settings.jsdoc?.maxLines ?? Math.max(1, minLines)),
    minLines,
    skipInvokedExpressionsForCommentFinding:
      Boolean(context.settings.jsdoc?.skipInvokedExpressionsForCommentFinding),

    // `check-tag-names` and many returns/param rules
    tagNamePreference: context.settings.jsdoc?.tagNamePreference ?? jsdocUtils.noPreference,

    // `check-types` and `no-undefined-types`
    preferredTypes: context.settings.jsdoc?.preferredTypes ?? {},

    // `check-types`, `no-undefined-types`, `valid-types`
    structuredTags: context.settings.jsdoc?.structuredTags ?? {},

    // `require-param`, `require-description`, `require-example`,
    // `require-returns`, `require-throw`, `require-yields`
    overrideReplacesDocs: context.settings.jsdoc?.overrideReplacesDocs,
    ignoreReplacesDocs: context.settings.jsdoc?.ignoreReplacesDocs,
    implementsReplacesDocs: context.settings.jsdoc?.implementsReplacesDocs,
    augmentsExtendsReplacesDocs: context.settings.jsdoc?.augmentsExtendsReplacesDocs,

    // `require-param-type`, `require-param-description`
    exemptDestructuredRootsFromChecks: context.settings.jsdoc?.exemptDestructuredRootsFromChecks,

    // Many rules, e.g., `check-tag-names`
    mode: context.settings.jsdoc?.mode ?? 'typescript',

    // Many rules
    contexts: context.settings.jsdoc?.contexts,
  };
  /* eslint-enable perfectionist/sort-objects */

  try {
    jsdocUtils.setTagStructure(settings.mode, settings.structuredTags);
  } catch (error) {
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
      message: /** @type {Error} */ (error).message,
    });

    return false;
  }

  return settings;
};

/**
 * The settings of each file, which the rules only read.
 * @type {WeakMap<object, {contextSettings: object, settings: Settings}>}
 */
const settingsCache = new WeakMap();

/**
 * @param {import('eslint').Rule.RuleContext & JSDocSettings} context
 * @param {RuleConfig} ruleConfig
 * @returns {Settings|false}
 */
const getSharedSettings = (context, ruleConfig) => {
  const {
    settings: contextSettings,
    sourceCode,
  } = context;
  if (!sourceCode || !sharesBlocks(ruleConfig)) {
    return getSettings(context);
  }

  const cached = settingsCache.get(getFileKey(sourceCode));
  if (cached?.contextSettings === contextSettings) {
    jsdocUtils.setTagStructure(cached.settings.mode, cached.settings.structuredTags);
    return cached.settings;
  }

  const settings = getSettings(context);
  if (settings) {
    settingsCache.set(getFileKey(sourceCode), {
      contextSettings,
      settings,
    });
  }

  return settings;
};

/**
 * Create the report function
 * @callback MakeReport
 * @param {import('eslint').Rule.RuleContext} context
 * @param {import('estree').Node} commentNode
 * @param {JsdocBlockWithInline} [jsdoc] The block as the rule has it
 * @param {object} [options]
 * @param {import('./utils/getReportLocation.js').ReportPart} [options.reportPart]
 * @param {string[]} [options.sourceLines] The lines of the file
 * @returns {Report}
 */

/** @type {MakeReport} */
const makeReport = (context, commentNode, jsdoc, {
  reportPart,
  sourceLines = [],
} = {}) => {
  /**
   * The line and the tokens of each tag before the first fix: a fixer runs when
   *   its tag is reported, and may change them and renumber the lines after it
   * @type {Map<object, {
   *   line: Integer,
   *   source: import('./utils/getReportLocation.js').TagSource
   * }>|undefined}
   */
  let originals;

  /** @type {Report} */
  const report = (
    message, fix = null, jsdocLoc = null, data = undefined, suggest = undefined, word = undefined,
  ) => {
    let loc;

    if (fix || suggest) {
      originals ??= new Map(jsdoc?.tags.map((tag) => {
        return [
          tag, {
            line: tag.source[0].number,
            source: tag.source.map(({
              tokens,
            }) => {
              return {
                tokens: {
                  ...tokens,
                },
              };
            }),
          },
        ];
      }));
      releaseParsedBlock(commentNode);
    }

    if (jsdocLoc) {
      let {
        line,
      } = jsdocLoc;
      if (!('line' in jsdocLoc)) {
        line = originals?.get(jsdocLoc)?.line ??
        /** @type {import('comment-parser').Spec} */ (jsdocLoc).source[0].number;
        if (!jsdoc || !isSharedBlock(commentNode, jsdoc)) {
          // `setTag` uses it
          jsdocLoc.line = line;
        }
      }

      const lineNumber = /** @type {import('eslint').AST.SourceLocation} */ (
        commentNode.loc
      ).start.line +
      /** @type {Integer} */ (line);

      if ('column' in jsdocLoc && typeof jsdocLoc.column === 'number') {
        const position = {
          column: /** @type {import('eslint').AST.SourceLocation} */ (
            commentNode.loc
          ).start.column + jsdocLoc.column,
          line: lineNumber,
        };
        loc = {
          end: position,
          start: position,
        };
      } else {
        loc = getReportLocation({
          commentLoc: /** @type {import('eslint').AST.SourceLocation} */ (commentNode.loc),
          line: lineNumber,
          lines: sourceLines,
          part: reportPart,
          source: originals?.get(jsdocLoc)?.source ??
            ('source' in jsdocLoc ? jsdocLoc.source : undefined),
          word,
        });
      }
    }

    context.report({
      data,
      fix,
      loc,
      message,
      node: commentNode,
      suggest,
    });
  };

  return report;
};

/**
 * @typedef {(
 *   arg: {
 *     context: import('eslint').Rule.RuleContext,
 *     sourceCode: import('eslint').SourceCode,
 *     indent?: string,
 *     info?: {
 *       comment?: string|undefined,
 *       lastIndex?: Integer|undefined
 *     },
 *     state?: StateObject,
 *     globalState?: Map<string, Map<string, string>>,
 *     jsdoc?: JsdocBlockWithInline,
 *     jsdocNode?: import('eslint').Rule.Node & {
 *       range: [number, number]
 *     },
 *     node?: Node,
 *     allComments?: import('estree').Node[]
 *     report?: Report,
 *     makeReport?: MakeReport,
 *     settings: Settings,
 *     utils: BasicUtils,
 *   }
 * ) => void } JsdocVisitorBasic
 */
/**
 * @typedef {(
 *   arg: {
 *     context: import('eslint').Rule.RuleContext,
 *     sourceCode: import('eslint').SourceCode,
 *     indent: string,
 *     info: {
 *       comment?: string|undefined,
 *       lastIndex?: Integer|undefined
 *     },
 *     state: StateObject,
 *     globalState: Map<string, Map<string, string>>,
 *     jsdoc: JsdocBlockWithInline,
 *     jsdocNode: import('eslint').Rule.Node & {
 *       range: [number, number]
 *     },
 *     node: Node|null,
 *     allComments?: import('estree').Node[]
 *     report: Report,
 *     makeReport?: MakeReport,
 *     settings: Settings,
 *     utils: Utils,
 *   }
 * ) => void } JsdocVisitor
 */

/**
 * Runs the rule on one block.
 * @param {{
 *   comment?: string,
 *   lastIndex?: Integer,
 *   selector?: string,
 *   isFunctionContext?: boolean,
 * }} info
 * @param {string} indent
 * @param {JsdocBlockWithInline} jsdoc
 * @param {RuleConfig} ruleConfig
 * @param {import('eslint').Rule.RuleContext} context
 * @param {unknown} jsdocNde
 * @param {Node|null} node
 * @param {Settings} settings
 * @param {import('eslint').SourceCode} sourceCode
 * @param {JsdocVisitor} iterator
 * @param {StateObject} state
 * @param {Report} report
 * @param {Utils} utils
 * @returns {void}
 */
const checkBlock = (
  info, indent, jsdoc, ruleConfig, context, jsdocNde, node, settings,
  sourceCode, iterator, state, report, utils,
) => {
  if (
    !ruleConfig.checkInternal && settings.ignoreInternal &&
    utils.hasTag('internal')
  ) {
    return;
  }

  if (
    !ruleConfig.checkPrivate && settings.ignorePrivate &&
    (
      utils.hasTag('private') ||
      jsdocUtils
        .filterTags(jsdoc, ({
          tag,
        }) => {
          return tag === 'access';
        })
        .some(({
          description,
        }) => {
          return description === 'private';
        })
    )
  ) {
    return;
  }

  iterator({
    context,
    globalState,
    indent,
    info,
    jsdoc,
    jsdocNode: /**
                * @type {import('eslint').Rule.Node & {
                *  range: [number, number];}}
                */ (jsdocNde),
    node,
    report,
    settings,
    sourceCode,
    state,
    utils,
  });
};

/**
 * @param {{
 *   comment?: string,
 *   lastIndex?: Integer,
 *   selector?: string,
 *   isFunctionContext?: boolean,
 * }} info
 * @param {string} indent
 * @param {JsdocBlockWithInline} jsdoc
 * @param {RuleConfig} ruleConfig
 * @param {import('eslint').Rule.RuleContext} context
 * @param {import('@es-joy/jsdoccomment').Token} jsdocNode
 * @param {Node|null} node
 * @param {Settings} settings
 * @param {import('eslint').SourceCode} sourceCode
 * @param {JsdocVisitor} iterator
 * @param {StateObject} state
 * @param {boolean} [iteratingAll]
 * @returns {void}
 */
const iterate = (
  info,
  indent, jsdoc,
  ruleConfig, context, jsdocNode, node, settings,
  sourceCode, iterator, state, iteratingAll,
) => {
  const jsdocNde = /** @type {unknown} */ (jsdocNode);
  const report = makeReport(
    context,
    /** @type {import('estree').Node} */
    (jsdocNde),
    jsdoc,
    {
      reportPart: ruleConfig.reportPart,
      sourceLines: sourceCode.lines,
    },
  );

  const isSharing = sharesBlocks(ruleConfig);
  const reused = (isSharing && freeUtils.pop()) || makeUtils();
  try {
    reused.set({
      context,
      indent,
      iteratingAll,
      jsdoc,
      jsdocNode: /** @type {import('eslint').AST.Token} */ (jsdocNde),
      node,
      report,
      ruleConfig,
      settings,
      sourceCode,
    });
    checkBlock(
      info, indent, jsdoc, ruleConfig, context, jsdocNode, node, settings, sourceCode, iterator, state, report, reused.utils,
    );
  } finally {
    if (isSharing) {
      freeUtils.push(reused);
    }
  }
};

/**
 * @param {string[]} lines
 * @param {import('estree').Comment} jsdocNode
 * @param {RuleConfig} ruleConfig
 * @returns {[indent: string, jsdoc: JsdocBlockWithInline]}
 */
const getIndentAndJSDoc = function (lines, jsdocNode, ruleConfig) {
  const sourceLine = lines[
    /** @type {import('estree').SourceLocation} */
    (jsdocNode.loc).start.line - 1
  ];

  let indentChar = sourceLine.charAt(0);
  if (indentChar !== ' ' && indentChar !== '\t') {
    indentChar = ' ';
  }

  const indnt = indentChar.repeat(
    /** @type {import('estree').SourceLocation} */
    (jsdocNode.loc).start.column,
  );

  const jsdc = getBlock(jsdocNode, ruleConfig);

  return [
    indnt, jsdc,
  ];
};

/**
 *
 * @typedef {{node: Node, state: StateObject}} NonCommentArgs
 */

/**
 * @typedef {object} RuleConfig
 * @property {EslintRuleMeta} meta ESLint rule meta
 * @property {import('./jsdocUtils.js').DefaultContexts} [contextDefaults] Any default contexts
 * @property {true} [contextSelected] Whether to force a `contexts` check
 * @property {(context: import('eslint').Rule.RuleContext) => import('eslint').Rule.RuleContext} [modifyContext] Modify the rule's context object
 * @property {true} [iterateAllJsdocs] Whether to iterate all JSDoc blocks by default
 *   regardless of context
 * @property {true} [checkPrivate] Whether to check `@private` blocks (normally exempted)
 * @property {true} [checkInternal] Whether to check `@internal` blocks (normally exempted)
 * @property {true} [checkFile] Whether to iterates over all JSDoc blocks regardless of attachment
 * @property {true} [nonGlobalSettings] Whether to avoid relying on settings for global contexts
 * @property {true} [noTracking] Whether to disable the tracking of visited comment nodes (as
 *   non-tracked may conduct further actions)
 * @property {true} [matchContext] Whether the rule expects contexts to be based on a match option
 * @property {(args: {
 *   context: import('eslint').Rule.RuleContext,
 *   state: StateObject,
 *   settings: Settings,
 *   utils: BasicUtils
 * }) => void} [exit] Handler to be executed upon exiting iteration of program AST
 * @property {import('./utils/getReportLocation.js').ReportPart} [reportPart] The part of a tag
 *   which the reports of the rule are about, to mark it
 * @property {(nca: NonCommentArgs) => void} [nonComment] Handler to be executed if rule wishes
 *   to be supplied nodes without comments
 */

/**
 * The functions checked with the default contexts
 */
const defaultFunctionTypes = new Set([
  'ArrowFunctionExpression',
  'FunctionDeclaration',
  'FunctionExpression',
  'TSDeclareFunction',
]);

/**
 * Whether a `contexts` selector matches the node a block documents, or one of
 *   the nodes holding it up to the one the block is attached to (such as the
 *   `MethodDefinition` or export of a function), as when each selector is
 *   visited on its own. The ancestry is passed for `A > B` and `A B`.
 * @param {Node} node
 * @param {string} selector
 * @param {import('eslint').SourceCode} sourceCode
 * @returns {boolean}
 */
const matchesContext = (node, selector, sourceCode) => {
  const parsedSelector = esquery.parse(selector);
  const attachedNode = getReducedASTNode(node, sourceCode);
  /** @type {Node|null} */
  let current = node;
  while (current) {
    /** @type {Node[]} */
    const ancestry = [];
    for (let ancestor = current.parent; ancestor; ancestor = ancestor.parent) {
      ancestry.push(ancestor);
    }

    if (esquery.matches(
      /** @type {import('estree').Node} */ (current),
      parsedSelector,
      /** @type {import('estree').Node[]} */ (ancestry),
      {
        visitorKeys: sourceCode.visitorKeys,
      },
    )) {
      return true;
    }

    if (current === attachedNode) {
      break;
    }

    current = current.parent;
  }

  return false;
};

/**
 * Whether the file has no JSDoc block, and the rule only checks blocks.
 * @param {import('eslint').SourceCode} sourceCode
 * @param {RuleConfig} ruleConfig
 * @returns {boolean}
 */
const hasNothingToCheck = (sourceCode, ruleConfig) => {
  return !ruleConfig.exit && !ruleConfig.nonComment &&
    !getJsdocBlocks(sourceCode).length;
};

/**
 * Whether a rule needs no listener for a file. The contexts of the user are
 *   always given to ESLint, which reports an invalid selector.
 * @param {import('eslint').Rule.RuleContext} context
 * @param {Settings} settings
 * @param {RuleConfig} ruleConfig
 * @returns {boolean}
 */
const canSkipFile = ({
  options,
  sourceCode,
}, settings, ruleConfig) => {
  return Boolean(sourceCode) && !options[0]?.contexts && !settings.contexts &&
    hasNothingToCheck(sourceCode, ruleConfig);
};

/**
 * Removes the listeners for the types of nodes which have no block in the
 *   file: they would do nothing.
 * @param {import('eslint').Rule.RuleListener} listeners
 * @param {Set<string>} commentedTypes
 * @returns {void}
 */
const removeIdleListeners = (listeners, commentedTypes) => {
  for (const selector of Object.keys(listeners)) {
    if ((/^[A-Z]\w*$/v).test(selector) && !commentedTypes.has(selector)) {
      Reflect.deleteProperty(listeners, selector);
    }
  }
};

/**
 * Create an eslint rule that iterates over all JSDocs, regardless of whether
 * they are attached to a function-like node.
 * @param {JsdocVisitor} iterator
 * @param {RuleConfig} ruleConfig The rule's configuration
 * @param {ContextObject[]|null} [contexts] The `contexts` containing relevant `comment` info.
 * @param {boolean} [additiveCommentContexts] If true, will have a separate
 *   iteration for each matching comment context. Otherwise, will iterate
 *   once if there is a single matching comment context.
 * @returns {import('eslint').Rule.RuleModule}
 */
const iterateAllJsdocs = (iterator, ruleConfig, contexts, additiveCommentContexts) => {
  /** @type {import('@es-joy/jsdoccomment').CommentHandler} */
  let handler;

  /** @type {Settings|false} */
  let settings;

  /**
   * @param {import('eslint').Rule.RuleContext} context
   * @param {Node|null} node
   * @param {import('estree').Comment[]} jsdocNodes
   * @param {StateObject} state
   * @param {boolean} [lastCall]
   * @returns {void}
   */
  const callIterator = (context, node, jsdocNodes, state, lastCall) => {
    /* c8 ignore next -- Fallback to deprecated method */
    const {
      // @ts-expect-error ESLint < 10
      sourceCode = context.getSourceCode(),
    } = context;
    const {
      lines,
    } = sourceCode;

    for (const jsdocNode of jsdocNodes) {
      const [
        indent,
        jsdoc,
      ] = getIndentAndJSDoc(
        lines, jsdocNode, ruleConfig,
      );

      if (additiveCommentContexts) {
        for (const [
          idx,
          ctxt,
        ] of /** @type {(ContextObject|string)[]} */ (contexts).entries()) {
          const {
            comment,
            context: ctxtContext,
          } = typeof ctxt === 'string' ?
            {
              comment: undefined,
              context: ctxt,
            } :
            ctxt;

          // An entry for another kind of node does not apply to this block
          //   (the rules matching by a `match` option check this themselves)
          if (
            !ruleConfig.matchContext && ctxtContext !== 'any' &&
            (!node || !esquery.matches(
              /** @type {Node} */ (node),
              esquery.parse(/** @type {string} */ (ctxtContext)),
              undefined,
              {
                visitorKeys: sourceCode.visitorKeys,
              },
            ))
          ) {
            continue;
          }

          if (comment && handler(comment, jsdoc) === false) {
            continue;
          }

          iterate(
            {
              comment,
              lastIndex: idx,
              selector: node?.type,
            },
            indent,
            jsdoc,
            ruleConfig,
            context,
            jsdocNode,
            /** @type {Node} */
            (node),
            /** @type {Settings} */
            (settings),
            sourceCode,
            iterator,
            state,
            true,
          );
        }

        continue;
      }

      let lastComment;
      let lastIndex;
      // eslint-disable-next-line no-loop-func
      if (contexts && contexts.every((ctxt, idx) => {
        const {
          comment,
          context: ctxtContext,
        } = typeof ctxt === 'string' ?
          {
            comment: undefined,
            context: ctxt,
          } :
          ctxt;
        lastComment = comment;
        lastIndex = idx;

        // An entry for another kind of node does not apply to this block
        if (ctxtContext !== 'any' && (!node || !matchesContext(
          /** @type {Node} */ (node),
          /** @type {string} */ (ctxtContext),
          sourceCode,
        ))) {
          return true;
        }

        return comment && handler(comment, jsdoc) === false;
      })) {
        continue;
      }

      iterate(
        lastComment ? {
          comment: lastComment,
          lastIndex,
          selector: node?.type,
        } : {
          lastIndex,
          selector: node?.type,
        },
        indent,
        jsdoc,
        ruleConfig,
        context,
        jsdocNode,
        node,
        /** @type {Settings} */
        (settings),
        sourceCode,
        iterator,
        state,
        true,
      );
    }

    const settngs = /** @type {Settings} */ (settings);

    if (lastCall && ruleConfig.exit) {
      ruleConfig.exit({
        context,
        settings: settngs,
        state,
        utils: getBasicUtils(context, settngs),
      });
    }
  };

  return {
    create (context) {
      /* c8 ignore next -- Fallback to deprecated method */
      const {
        // @ts-expect-error ESLint < 10
        sourceCode = context.getSourceCode(),
      } = context;

      // Custom languages provide their own `SourceCode` implementations.
      // JSDoc traversal requires the JavaScript token API.
      if (typeof sourceCode.getTokenBefore !== 'function') {
        return {};
      }

      settings = getSharedSettings(context, ruleConfig);
      if (!settings || hasNothingToCheck(sourceCode, ruleConfig)) {
        return {};
      }

      if (contexts) {
        handler = skipBlocksWithoutRequiredTag(commentHandler({
          ...settings,
          mode: settings.mode === 'permissive' ? 'typescript' : settings.mode,
        }));
      }

      const trackedJsdocs = new Set();

      // Blocks found first on a node that may hold the function they
      //   document (an export, a variable declaration, a method, ...)
      const heldJsdocs = new Map();
      const state = {};

      /**
       * @param {import('eslint').Rule.Node} node
       * @param {import('estree').Comment|null} commentNode
       * @returns {void}
       */
      const visitNode = (node, commentNode) => {
        // Check the block with the function it documents, as the default
        //   contexts do, not with the node holding it
        if (heldJsdocs.has(commentNode) && defaultFunctionTypes.has(node.type)) {
          heldJsdocs.delete(commentNode);
          callIterator(context, node, [
            /** @type {import('estree').Comment} */
            (commentNode),
          ], /** @type {StateObject} */ (state));
          return;
        }

        if (!ruleConfig.noTracking && trackedJsdocs.has(commentNode)) {
          return;
        }

        if (!commentNode) {
          if (ruleConfig.nonComment) {
            const ste = /** @type {StateObject} */ (state);
            ruleConfig.nonComment({
              node,
              state: ste,
            });
          }

          return;
        }

        trackedJsdocs.add(commentNode);
        if (
          ruleConfig.contextDefaults && !ruleConfig.noTracking &&
          !defaultFunctionTypes.has(node.type)
        ) {
          heldJsdocs.set(commentNode, node);
          return;
        }

        callIterator(context, node, [
          /** @type {import('estree').Comment} */
          (commentNode),
        ], /** @type {StateObject} */ (state));
      };

      // ESLint before 8.38 finds the scope and ancestors from where the
      //   traversal is, so each node is then visited where it is reached
      /* c8 ignore next 13 -- ESLint < 8.38 */
      const nodeHandlers = typeof sourceCode.getScope === 'function' &&
        typeof sourceCode.getAncestors === 'function' ?
        {} :
        {
          /**
           * @param {import('eslint').Rule.Node} node
           * @returns {void}
           */
          '*:not(Program)' (node) {
            visitNode(node, /** @type {import('estree').Comment|null} */ (
              getJSDocComment(sourceCode, node, /** @type {Settings} */ (settings))
            ));
          },
        };

      return {
        ...nodeHandlers,
        // Every node with its block, from one walk shared by the rules
        //   iterating all blocks, instead of each rule visiting every node
        //   and looking up its block
        Program () {
          /* c8 ignore next 3 -- ESLint < 8.38 */
          if (nodeHandlers['*:not(Program)']) {
            return;
          }

          for (const [
            node,
            commentNode,
          ] of ruleConfig.nonComment ?
              getNodeComments(sourceCode, /** @type {Settings} */ (settings)) :
              getCommentedNodes(sourceCode, /** @type {Settings} */ (settings))) {
            visitNode(node, commentNode);
          }
        },
        'Program:exit' () {
          for (const [
            commentNode,
            node,
          ] of heldJsdocs) {
            callIterator(context, node, [
              commentNode,
            ], /** @type {StateObject} */ (state));
          }

          const untrackedJSdoc = getJsdocBlocks(sourceCode).filter((node) => {
            return !trackedJsdocs.has(node);
          });

          callIterator(
            context,
            null,
            untrackedJSdoc,
            /** @type {StateObject} */
            (state),
            true,
          );
        },
      };
    },
    meta: ruleConfig.meta,
  };
};

/**
 * Create an eslint rule that iterates over all JSDocs, regardless of whether
 * they are attached to a function-like node.
 * @param {JsdocVisitorBasic} iterator
 * @param {RuleConfig} ruleConfig
 * @returns {import('eslint').Rule.RuleModule}
 */
const checkFile = (iterator, ruleConfig) => {
  return {
    create (context) {
      /* c8 ignore next -- Fallback to deprecated method */
      const {
        // @ts-expect-error ESLint < 10
        sourceCode = context.getSourceCode(),
      } = context;
      const settings = getSharedSettings(context, ruleConfig);
      if (!settings) {
        return {};
      }

      return {
        'Program:exit' () {
          const allComms = /** @type {unknown} */ (sourceCode.getAllComments());
          const utils = getBasicUtils(context, settings);

          iterator({
            allComments: /** @type {import('estree').Node[]} */ (allComms),
            context,
            makeReport,
            settings,
            sourceCode,
            utils,
          });
        },
      };
    },
    meta: ruleConfig.meta,
  };
};

export {
  getSettings,
  // dslint-disable-next-line unicorn/prefer-export-from -- Avoid experimental parser

};

/**
 * @param {JsdocVisitor} iterator
 * @param {RuleConfig} ruleConfig
 * @returns {import('eslint').Rule.RuleModule}
 */
export default function iterateJsdoc (iterator, ruleConfig) {
  const metaType = ruleConfig?.meta?.type;
  if (!metaType || ![
    'layout', 'problem', 'suggestion',
  ].includes(metaType)) {
    throw new TypeError('Rule must include `meta.type` option (with value "problem", "suggestion", or "layout")');
  }

  if (typeof iterator !== 'function') {
    throw new TypeError('The iterator argument must be a function.');
  }

  if (ruleConfig.checkFile) {
    return checkFile(
      /** @type {JsdocVisitorBasic} */ (iterator),
      ruleConfig,
    );
  }

  if (ruleConfig.iterateAllJsdocs) {
    return iterateAllJsdocs(iterator, ruleConfig);
  }

  /** @type {import('eslint').Rule.RuleModule} */
  return {
    /**
     * The entrypoint for the JSDoc rule.
     * @param {import('eslint').Rule.RuleContext} ctx
     *   a reference to the context which hold all important information
     *   like settings and the sourcecode to check.
     * @returns {import('eslint').Rule.RuleListener}
     *   a listener with parser callback function.
     */
    create (ctx) {
      const settings = getSharedSettings(ctx, ruleConfig);
      if (!settings) {
        return {};
      }

      if (canSkipFile(ctx, settings, ruleConfig)) {
        return {};
      }

      const context = ruleConfig.modifyContext ?
        ruleConfig.modifyContext(ctx) :
        ctx;

      /**
       * @type {Context[]|undefined}
       */
      let contexts;
      if (ruleConfig.contextDefaults || ruleConfig.contextSelected || ruleConfig.matchContext) {
        contexts = ruleConfig.matchContext && context.options[0]?.match ?
          context.options[0].match :
          jsdocUtils.enforcedContexts(context, ruleConfig.contextDefaults, ruleConfig.nonGlobalSettings ? {} : settings);

        if (contexts) {
          contexts = contexts.map((obj) => {
            if (typeof obj === 'object' && !obj.context) {
              return {
                ...obj,
                context: 'any',
              };
            }

            return obj;
          });
        }

        const hasPlainAny = contexts?.includes('any');
        const hasObjectAny = !hasPlainAny && contexts?.find((ctxt) => {
          if (typeof ctxt === 'string') {
            return false;
          }

          return ctxt?.context === 'any';
        });
        if (hasPlainAny || hasObjectAny) {
          return iterateAllJsdocs(
            iterator,
            ruleConfig,
            hasObjectAny || ruleConfig.matchContext || ruleConfig.contextSelected ?
              /** @type {ContextObject[]} */ (contexts) :
              null,
            // Each matching entry is reported, as without an `any` entry
            ruleConfig.matchContext || ruleConfig.contextSelected,
          ).create(context);
        }
      }

      /* c8 ignore next -- Fallback to deprecated method */
      const {
        // @ts-expect-error ESLint < 10
        sourceCode = context.getSourceCode(),
      } = context;
      const {
        lines,
      } = sourceCode;

      /** @type {Partial<StateObject>} */
      const state = {};
      let commentByNode;

      /** @type {CheckJsdoc} */
      const checkJsdoc = (info, handler, node) => {
        commentByNode ??= getCommentByNode(sourceCode, settings);
        const jsdocNode = commentByNode.get(node);
        if (!jsdocNode) {
          return;
        }

        const [
          indent,
          jsdoc,
        ] = getIndentAndJSDoc(
          lines,
          /** @type {import('estree').Comment} */
          (jsdocNode),
          ruleConfig,
        );

        if (
          // Note, `handler` should already be bound in its first argument
          //  with these only to be called after the value of
          //  `comment`
          handler && handler(jsdoc) === false
        ) {
          return;
        }

        iterate(
          info,
          indent,
          jsdoc,
          ruleConfig,
          context,
          jsdocNode,
          node,
          settings,
          sourceCode,
          iterator,
          /** @type {StateObject} */
          (state),
        );
      };

      /** @type {import('eslint').Rule.RuleListener} */
      let contextObject = {};

      if (contexts && (
        ruleConfig.contextDefaults || ruleConfig.contextSelected || ruleConfig.matchContext
      )) {
        contextObject = jsdocUtils.getContextObject(
          contexts,
          checkJsdoc,
          commentHandler({
            ...settings,
            mode: settings.mode === 'permissive' ? 'typescript' : settings.mode,
          }),
        );
      } else {
        for (const prop of [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
          'TSDeclareFunction',
        ]) {
          contextObject[prop] = checkJsdoc.bind(null, {
            selector: prop,
          }, null);
        }
      }

      removeIdleListeners(
        contextObject, getCommentedTypes(sourceCode, settings),
      );

      if (typeof ruleConfig.exit === 'function') {
        contextObject['Program:exit'] = () => {
          const ste = /** @type {StateObject} */ (state);

          // @ts-expect-error `utils` not needed at this point
          /** @type {Required<RuleConfig>} */ (ruleConfig).exit({
            context,
            settings,
            state: ste,
          });
        };
      }

      return contextObject;
    },
    meta: ruleConfig.meta,
  };
}

export {
  parseComment,
} from '@es-joy/jsdoccomment';
