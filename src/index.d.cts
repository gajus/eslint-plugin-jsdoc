import type * as plugin from './index.js' with {'resolution-mode': 'import'};

export type ConfigGroups = plugin.ConfigGroups;
export type ConfigVariants = plugin.ConfigVariants;
export type ErrorLevelVariants = plugin.ErrorLevelVariants;
export type FlatConfigNames = plugin.FlatConfigNames;
export type JsdocPlugin = plugin.JsdocPlugin;

export declare const configs: typeof plugin.configs;
export declare const getJsdocProcessorPlugin: typeof plugin.getJsdocProcessorPlugin;
export declare const jsdoc: typeof plugin.jsdoc;
export declare const rules: typeof plugin.rules;

declare const defaultExport: typeof plugin.default;
export default defaultExport;
