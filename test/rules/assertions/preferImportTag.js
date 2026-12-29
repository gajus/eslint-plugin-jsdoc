import {
  parser as typescriptEslintParser,
} from 'typescript-eslint';

export default {
  invalid: [
    {
      code: `
        /**
         * @type {import('stripe').default.Customer}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import stripe from 'stripe'; */
        /**
         * @type {stripe.Customer}
         */
      `,
    },
    {
      code: `
        /** @import Stripe from 'stripe' */
        /** @type {import('stripe').default.Billing.Meter} */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import Stripe from 'stripe' */
        /** @type {Stripe.Billing.Meter} */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Plugin} Plugin */
        /** @type {import('eslint').Linter.Plugin} */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /** @typedef {import('eslint').Plugin} Plugin */
        /** @type {eslint.Linter.Plugin} */
      `,
    },
    {
      code: `
        /** @typedef {import('./types.js').Server.Tls} Tls */
        /** @type {import('./types.js').Server.Tls.Options} */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      output: `
        /** @typedef {import('./types.js').Server.Tls} Tls */
        /** @type {Tls.Options} */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {eslint.Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {eslint.Rule.Node}
         */
      `,
      settings: {
        jsdoc: {
          mode: 'permissive',
        },
      },
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: `/** @import { Rule } from 'eslint'; */
        /**
         * @type {Rule.Node}
         */
      `,
    },
    {
      code: `// Copyright 2026
/**
 * @type {import('foo')}
 */
let x;
`,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as foo from 'foo'; */
// Copyright 2026
/**
 * @type {foo}
 */
let x;
`,
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'namespaced-import',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {eslint.Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule['Node']}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: `/** @import { Rule } from 'eslint'; */
        /**
         * @type {Rule['Node']}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint').Rule['Node']}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'namespaced-import',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {eslint.Rule['Node']}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint2').Rule.Node} RuleNode  */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          exemptTypedefs: false,
        },
      ],
      output: `/** @import * as eslint2 from 'eslint2'; */
        /** @typedef {eslint2.Rule.Node} RuleNode  */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint')}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {eslint}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint')}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
    },
    {
      code: `
        /**
         * @type {import('eslint').default}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import eslint from 'eslint'; */
        /**
         * @type {eslint}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint').default}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
    },
    {
      code: `
        /** @import * as eslint2 from 'eslint'; */
        /**
         * @type {import('eslint')}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as eslint2 from 'eslint'; */
        /**
         * @type {eslint2}
         */
      `,
    },
    {
      code: `
        /** @import eslint2 from 'eslint'; */
        /**
         * @type {import('eslint').default}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import eslint2 from 'eslint'; */
        /**
         * @type {eslint2}
         */
      `,
    },
    {
      code: `
        /** @import eslint2 from 'eslint'; */
        /**
         * @type {import('eslint').default}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
    },
    {
      code: `
        /** @import {Rule} from 'eslint' */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import {Rule} from 'eslint' */
        /**
         * @type {Rule.Node}
         */
      `,
    },
    {
      code: `
        /** @import {Rule} from 'eslint' */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
    },
    {
      code: `
        /** @import * as eslint2 from 'eslint' */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as eslint2 from 'eslint' */
        /**
         * @type {eslint2.Rule.Node}
         */
      `,
    },
    {
      code: `
        /** @import * as eslint2 from 'eslint' */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          enableFixer: false,
        },
      ],
    },
    {
      code: `
        /** @import LinterDef2, * as LinterDef3 from "eslint" */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import LinterDef2, * as LinterDef3 from "eslint" */
        /**
         * @type {LinterDef3.Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @import LinterDef2, * as LinterDef3 from "eslint"
         */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 6,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /**
         * @import LinterDef2, * as LinterDef3 from "eslint"
         */
        /**
         * @type {LinterDef3.Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @import LinterDef2,
         *   * as LinterDef3 from "eslint"
         */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 7,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /**
         * @import LinterDef2,
         *   * as LinterDef3 from "eslint"
         */
        /**
         * @type {LinterDef3.Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @import {
         *   ESLint
         * } from "eslint"
         */
        /**
         * @type {import('eslint').ESLint.Node}
         */
      `,
      errors: [
        {
          line: 8,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /**
         * @import {
         *   ESLint
         * } from "eslint"
         */
        /**
         * @type {ESLint.Node}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {Rule.Node}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {import('eslint').Rule.Node.Abc.Def}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {Rule.Node.Abc.Def}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {import('eslint').Rule.Node.Abc['Def']}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {Rule.Node.Abc['Def']}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule.Node} RuleNode  */
        /**
         * @type {import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule.Node} RuleNode  */
        /**
         * @type {RuleNode}
         */
      `,
    },
    {
      code: `
        /**
         * @type {number|import('eslint').Rule.Node}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {number | eslint.Rule.Node}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule.Node} Rule  */
        /**
         * @type {import('eslint').Rule}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /** @typedef {import('eslint').Rule.Node} Rule  */
        /**
         * @type {eslint.Rule}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule.Node} Rule  */
        /**
         * @type {import('eslint').Rule.Abc}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /** @typedef {import('eslint').Rule.Node} Rule  */
        /**
         * @type {eslint.Rule.Abc}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {import('eslint').Rule.Node.Abc.Rule}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {Rule.Node.Abc.Rule}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {import('eslint').Rule.Node.Abc.Rule}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          enableFixer: false,
          exemptTypedefs: true,
        },
      ],
    },
    {
      code: `
        /** @typedef {import('eslint').Rule.Rule} Rule  */
        /**
         * @type {import('eslint').Abc.Rule}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /** @typedef {import('eslint').Rule.Rule} Rule  */
        /**
         * @type {eslint.Abc.Rule}
         */
      `,
    },
    {
      code: `
        /**
         * @type {import('eslint').anchors[keyof DataMap.anchors]}
         */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /**
         * @type {eslint.anchors[keyof DataMap.anchors]}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule[keyof import('eslint').Rule]} Rule  */
        /**
         * @type {import('eslint').Abc.Rule}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `/** @import * as eslint from 'eslint'; */
        /** @typedef {import('eslint').Rule[keyof import('eslint').Rule]} Rule  */
        /**
         * @type {eslint.Abc.Rule}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule[keyof import('eslint').Rule]} Rule  */
        /**
         * @type {import('eslint').Rule[keyof import('eslint').Rule]}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule[keyof import('eslint').Rule]} Rule  */
        /**
         * @type {Rule}
         */
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {import('eslint').Rule[keyof import('eslint').Rule]}
         */
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; using `@typedef`',
        },
      ],
      options: [
        {
          exemptTypedefs: true,
        },
      ],
      output: `
        /** @typedef {import('eslint').Rule} Rule  */
        /**
         * @type {Rule[keyof import('eslint').Rule]}
         */
      `,
    },
    {
      code: `
        /** @type {import('foo')} */
        let foo;
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as foo from 'foo'; */
        /** @type {foo} */
        let foo;
      `,
    },
    {
      code: `/** @type {import('foo')} */
let foo;
      `,
      errors: [
        {
          line: 1,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as foo from 'foo'; */
/** @type {foo} */
let foo;
      `,
    },
    {
      code: `
        /** @type {import('foo').bar} */
        let foo;
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as foo from 'foo'; */
        /** @type {foo.bar} */
        let foo;
      `,
    },
    {
      code: `
        /** @type {import('foo').bar} */
        let foo;
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: `
        /** @import { bar } from 'foo'; */
        /** @type {bar} */
        let foo;
      `,
    },
    {
      code: `
        /** @type {import('foo').default} */
        let foo;
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import foo from 'foo'; */
        /** @type {foo} */
        let foo;
      `,
    },
    {
      code: `
        /** @type { import('@typescript-eslint/utils').TSESLint.FlatConfig.Config['rules'] } */
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as $12$typescript$j$eslint$l$utils from '@typescript-eslint/utils'; */
        /** @type {$12$typescript$j$eslint$l$utils.TSESLint.FlatConfig.Config['rules']} */
      `,
    },
    {
      code: `
        /** @type { import('node:zlib').createGzip } */
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as node$w$zlib from 'node:zlib'; */
        /** @type {node$w$zlib.createGzip} */
      `,
    },
    {
      code: `
        /** @type { import('./lib/someFile.js').someImport } */
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import * as $k$$l$lib$l$someFile$k$js from './lib/someFile.js'; */
        /** @type {$k$$l$lib$l$someFile$k$js.someImport} */
      `,
    },
    {
      code: `
        /** @import * as $k$$l$lib$l$someFile$k$js from './lib/someFile.js'; */
        /** @type { import('./lib/someFile.js').anotherImport } */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as $k$$l$lib$l$someFile$k$js from './lib/someFile.js'; */
        /** @type {$k$$l$lib$l$someFile$k$js.anotherImport} */
      `,
    },
    {
      code: `
        /** @import * as $ from 'jquery'; */
        /** @type { import('jquery').Event } */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as $ from 'jquery'; */
        /** @type {$.Event} */
      `,
    },
    {
      code: `
        /** @import { $Ref } from './refs.js'; */
        /** @type { import('./refs.js').$Ref } */
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import { $Ref } from './refs.js'; */
        /** @type {$Ref} */
      `,
    },
    {
      code: `
        /** @type { import('./lib/someFile.js').default } */
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `/** @import $k$$l$lib$l$someFile$k$js from './lib/someFile.js'; */
        /** @type {$k$$l$lib$l$someFile$k$js} */
      `,
    },
    {
      code: `#!/usr/bin/env node
/** @type {import('eslint').Linter} */
let linter;
`,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `#!/usr/bin/env node
/** @import * as eslint from 'eslint'; */
/** @type {eslint.Linter} */
let linter;
`,
    },
    {
      code: '#!/usr/bin/env node\r\n/** @type {import(\'eslint\').Linter} */\r\nlet linter;\r\n',
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: '#!/usr/bin/env node\r\n/** @import * as eslint from \'eslint\'; */\r\n/** @type {eslint.Linter} */\r\nlet linter;\r\n',
    },
    {
      code: `
        /**
         * @param {import('eslint').Linter} linter
         */
        function quux (linter) {}

        /** @type {import('eslint').Linter} */
        let x;
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
        {
          line: 7,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as eslint from 'eslint'; */
        /**
         * @param {eslint.Linter} linter
         */
        function quux (linter) {}

        /** @type {import('eslint').Linter} */
        let x;
      `,
    },
    {
      code: `
        /**
         * @typedef {object} Options
         * @property {import('./config.js').Config} config
         */

        /**
         * @returns {import('./config.js').Config}
         */
        function load () {}
      `,
      errors: [
        {
          line: 4,
          message: 'Inline `import()` found; prefer `@import`',
        },
        {
          line: 8,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as $k$$l$config$k$js from './config.js'; */
        /**
         * @typedef {object} Options
         * @property {$k$$l$config$k$js.Config} config
         */

        /**
         * @returns {import('./config.js').Config}
         */
        function load () {}
      `,
    },
    {
      code: `
        /** @const {import('eslint').Linter} LINTER */
        const LINTER = getLinter();

        /** @type {import('eslint').Linter} */
        let x;
      `,
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as eslint from 'eslint'; */
        /** @const {eslint.Linter} LINTER */
        const LINTER = getLinter();

        /** @type {import('eslint').Linter} */
        let x;
      `,
    },
    {
      code: `
        /**
         * @param {import('./shapes.js').Circle |
         *   import('./shapes.js').Square} shape The shape.
         */
        export function quux (shape) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as $k$$l$shapes$k$js from './shapes.js'; */
        /**
         * @param {$k$$l$shapes$k$js.Circle | import('./shapes.js').Square} shape The shape.
         */
        export function quux (shape) {}
      `,
    },
    {
      code: `
        /**
         * @param {{
         *   circle: import('./shapes.js').Circle,
         *   label: string,
         * }} options The options.
         */
        export function quux (options) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: `
        /** @import * as $k$$l$shapes$k$js from './shapes.js'; */
        /**
         * @param {{
         *   circle: $k$$l$shapes$k$js.Circle,
         *   label: string
         * }} options The options.
         */
        export function quux (options) {}
      `,
    },
    {
      code: `
        import path from 'path';

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        export function join (p) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        const path = require('path');

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        function join (p) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      languageOptions: {
        sourceType: 'commonjs',
      },
      output: null,
    },
    {
      code: `
        class User {}

        /**
         * @param {import('./db.js').User} row The row.
         */
        export function idOf (row) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: null,
    },
    {
      code: `
        import fs from 'fs';

        /**
         * @type {import('fs')}
         */
        let mod;
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        import fs from 'fs';

        /**
         * @type {import('fs').default}
         */
        let mod;
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        type path = string;

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        export function join (p) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      languageOptions: {
        parser: typescriptEslintParser,
      },
      output: null,
    },
    {
      code: `
        /**
         * @typedef {string} path
         */

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        export function join (p) {}
      `,
      errors: [
        {
          line: 7,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        /** @import * as path from 'pathe'; */

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        export function join (p) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        /** @import { path } from 'pathe'; */

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        export function join (p) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        /** @import path from 'pathe'; */

        /**
         * @param {import('path').ParsedPath} p The parts.
         */
        export function join (p) {}
      `,
      errors: [
        {
          line: 5,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @param {import('process').Process} p The process.
         */
        export function run (p) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      languageOptions: {
        globals: {
          process: 'readonly',
        },
      },
      output: `
        /** @import * as process from 'process'; */
        /**
         * @param {process.Process} p The process.
         */
        export function run (p) {}
      `,
    },
    {
      code: `
        /**
         * @param {import('process').Process} p The process.
         * @returns {string} The folder.
         */
        export function run (p) {
          return process.cwd();
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      languageOptions: {
        globals: {
          process: 'readonly',
        },
      },
      output: null,
    },
    {
      code: `
        /**
         * @param {import('crypto').KeyObject} key The key.
         * @returns {string} An id for it.
         */
        export function idFor (key) {
          return key.type + crypto.randomUUID();
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @param {import('undici').Response} res The response.
         */
        export function status (res) {}

        /**
         * @param {Response} res A fetch response.
         */
        export function text (res) {}
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: null,
    },
    {
      code: `
        export function outer () {
          class User {}

          /**
           * @param {import('db').User} u The user.
           */
          function inner (u) {}
        }
      `,
      errors: [
        {
          line: 6,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: null,
    },
    {
      code: `
        function User () {
          this.name = 'a';
        }

        /**
         * @param {import('db').User} u The user.
         */
        export function show (u) {}
      `,
      errors: [
        {
          line: 7,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: null,
    },
    {
      code: `
        /**
         * @param {import('db').User} u The user.
         */
        export function show (u) {}

        export function other () {
          class User {}
        }
      `,
      errors: [
        {
          line: 3,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      options: [
        {
          outputType: 'named-import',
        },
      ],
      output: `
        /** @import { User } from 'db'; */
        /**
         * @param {User} u The user.
         */
        export function show (u) {}

        export function other () {
          class User {}
        }
      `,
    },
    {
      code: '/** @type {{\n *   a: import(\'foo\').Bar,\n * }} */\nlet x;\n',
      errors: [
        {
          line: 1,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: '/** @import * as foo from \'foo\'; */\n/** @type {{a: foo.Bar}}\n */\nlet x;\n',
    },
    {
      code: '/** @type {import(\'foo\')} */\r\nlet foo;\r\n',
      errors: [
        {
          line: 1,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: '/** @import * as foo from \'foo\'; */\r\n/** @type {foo} */\r\nlet foo;\r\n',
    },
    {
      code: '\r\n/** @type {import(\'foo\')} */\r\nlet foo;\r\n',
      errors: [
        {
          line: 2,
          message: 'Inline `import()` found; prefer `@import`',
        },
      ],
      output: '\r\n/** @import * as foo from \'foo\'; */\r\n/** @type {foo} */\r\nlet foo;\r\n',
    },
  ],
  valid: [
    {
      code: `
        /***/
        /**
         * @param {string} a The a.
         */
        function quux (a) {}
      `,
    },
    {
      code: `
        /** @typedef {import('eslint').Rule.Node} RuleNode  */
        /**
         * @type {RuleNode}
         */
      `,
      options: [
        {
          exemptTypedefs: true,
        },
      ],
    },
    {
      code: `
        /** @import {Rule} from 'eslint' */
        /**
         * @type {Rule.Node}
         */
      `,
    },
    {
      code: `
        /** @import * as eslint from 'eslint' */
        /**
         * @type {eslint.Rule.Node}
         */
      `,
    },
    {
      code: `
        /**
         * @type {Rule['Node']}
         */
      `,
    },
    {
      code: `
        /**
         * Silently ignores error
         * @type {Rule['Node'}
         */
      `,
    },
  ],
};
