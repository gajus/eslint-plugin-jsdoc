import iterateJsdoc from '../iterateJsdoc.js';
import computedPropertyParser from '../utils/computedPropertyParser.js';
import {
  parse,
  traverse,
  tryParse,
} from '@es-joy/jsdoccomment';
import * as resolve from '@es-joy/resolve.exports';
import {
  existsSync,
  readFileSync,
} from 'node:fs';
import {
  isBuiltin as isBuiltinModule,
} from 'node:module';
import {
  join,
} from 'node:path';
import {
  parseImportsExports,
} from 'parse-imports-exports';

/**
 * @typedef {'dependencies'|'devDependencies'|'peerDependencies'} DependencyField
 */

/**
 * The project's `package.json`, read once; `null` if it could not be read.
 * @type {{[key in DependencyField]?: {[name: string]: string}}|null|undefined}
 */
let pkg;

const setPkg = function () {
  try {
    pkg = JSON.parse(
      readFileSync(join(process.cwd(), './package.json'), 'utf8'),
    );
  /* c8 ignore next -- our package.json exists */
  } catch (error) {
    /* c8 ignore next -- our package.json exists */
    pkg = null;
    /* c8 ignore next 4 -- our package.json exists */
    /* eslint-disable no-console -- Inform user */
    console.log(error);
    /* eslint-enable no-console -- Inform user */
  }
};

/**
 * The allowed package names, for each combination of checked fields.
 * @type {Map<string, Set<string>>}
 */
const depsByFields = new Map();

/**
 * @param {DependencyField[]} fields
 * @returns {Set<string>}
 */
const getDeps = (fields) => {
  const key = fields.join(',');
  let deps = depsByFields.get(key);
  if (!deps) {
    const projectPkg = /** @type {NonNullable<typeof pkg>} */ (pkg);
    deps = new Set(fields.flatMap((field) => {
      // A missing field spreads to nothing
      return Object.keys({
        ...projectPkg[field],
      });
    }));
    depsByFields.set(key, deps);
  }

  return deps;
};

/**
 * Whether `exports` gives types for an entry; `resolve.exports` throws when
 *   `exports` has no such entry, such as a package with only subpaths and
 *   no `"."`.
 * @param {{types?: string, typings?: string, main?: string}} modulePkg
 * @param {string} entry
 * @returns {boolean}
 */
const exportsTypes = (modulePkg, entry) => {
  try {
    return Boolean(resolve.types(modulePkg, entry));
  } catch {
    return false;
  }
};

/**
 * Whether a package ships its own types: by `types`, `typings` or `exports`
 *   (for the imported subpath or the package itself), or, as TypeScript also
 *   finds them, by a `.d.ts` file next to its `main` file or an `index.d.ts`.
 * @param {string} mod
 * @param {{types?: string, typings?: string, main?: string}} modulePkg
 * @param {string} entry The imported subpath, such as `./core`, or `.`
 * @returns {boolean}
 */
const hasOwnTypes = (mod, modulePkg, entry) => {
  if (
    modulePkg.types || modulePkg.typings ||
    exportsTypes(modulePkg, entry) || exportsTypes(modulePkg, '.')
  ) {
    return true;
  }

  const dir = join(process.cwd(), 'node_modules', mod);
  const {
    main,
  } = modulePkg;
  /** @type {string[]} */
  let mainDeclarations = [];
  // A `main` which is not a string is ignored, as by Node
  if (typeof main === 'string') {
    const mainPath = main.replace(/\/$/v, '');
    // A `main` may leave out the extension (`lib/index`) or name a folder
    //   (`lib`), as Node and TypeScript allow
    mainDeclarations = (/\.[cm]?js$/v).test(mainPath) ?
      [
        mainPath.replace(/\.([cm]?)js$/v, '.d.$1ts'),
      ] :
      [
        mainPath, `${mainPath}.d.ts`, `${mainPath}/index.d.ts`,
      ];
  }

  // Only a declaration file (not a `.ts` source file given as `main`)
  return mainDeclarations.some((mainDeclaration) => {
    return (/\.d\.[cm]?ts$/v).test(mainDeclaration) &&
      existsSync(join(dir, mainDeclaration));
  }) ||
    existsSync(join(dir, 'index.d.ts'));
};

/**
 * The packages an `@import` tag imports from
 * @param {import('comment-parser').Spec} tag
 * @returns {string[]}
 */
const getImportTagSpecifiers = ({
  description,
  name,
  type,
}) => {
  const typePart = type ? `{${type}} ` : '';
  const importsExports = parseImportsExports(('import ' + (description ?
    `${typePart}${name} ${description}` :
    `${typePart}${name}`)).trim());

  return [
    importsExports.namedImports,
    importsExports.namespaceImports,
    importsExports.typeNamedImports,
    importsExports.typeNamespaceImports,
  ].flatMap((imports) => {
    return Object.keys(imports ?? {});
  });
};

/**
 * For each import path, the names to look for in `package.json`:
 * `@types/<name>` when the package has no types of its own, or both names
 * when the package was not found.
 * @type {Map<string, string[]>}
 */
const moduleCheck = new Map();

export default iterateJsdoc(({
  context,
  jsdoc,
  settings,
  utils,
}) => {
  if (pkg === undefined) {
    setPkg();
  }

  /* c8 ignore next 3 -- our package.json exists */
  if (pkg === null) {
    return;
  }

  /** @type {{[key in DependencyField]: boolean}} */
  const checkedFields = {
    dependencies: true,
    devDependencies: true,
    peerDependencies: false,
    ...context.options[0],
  };
  const deps = getDeps(
    /** @type {DependencyField[]} */ (Object.keys(checkedFields)).filter((field) => {
      return checkedFields[field];
    }),
  );

  const {
    mode,
  } = settings;

  /**
   * Reports the import of a package not listed in `package.json`
   * @param {string} specifier
   * @param {import('comment-parser').Spec} tag
   * @returns {void}
   */
  const checkImport = (specifier, tag) => {
    // A backslash separates the path segments too, as on Windows
    const path = specifier.replaceAll('\\', '/');
    // The package name only, as a match (`.*` would stop at a line break in
    //   the path, which would leave its `..` segments in the name)
    const mod = (/^(?:@[^\/]+\/[^\/]+|[^\/]+)/v).exec(path)?.[0] ?? path;

    // A relative or absolute path, or a subpath import of the package
    //   itself (`#lib/x.js`, from its `imports` field)
    if ((/^[.\/#]/v).test(mod)) {
      return;
    }

    if (isBuiltinModule(mod)) {
      // mod = '@types/node';
      // moduleCheck.set(mod, !deps.has(mod));
      return;
    } else if (!moduleCheck.has(path)) {
      let modulePkg;
      try {
        modulePkg = JSON.parse(
          readFileSync(join(process.cwd(), 'node_modules', mod, './package.json'), 'utf8'),
        );
      } catch {
        // Ignore
      }

      // DefinitelyTyped names `@scope/name` as `@types/scope__name`
      const typesPackage = `@types/${mod.replace(/^@([^\/]+)\//v, '$1__')}`;
      if (!modulePkg) {
        // Maybe in the `node_modules` of a parent folder, as in a workspace,
        //   so we do not know whether the package has types of its own
        moduleCheck.set(path, [
          mod, typesPackage,
        ]);
      } else if (hasOwnTypes(mod, modulePkg, `.${path.slice(mod.length)}`)) {
        moduleCheck.set(path, [
          mod,
        ]);
      } else {
        moduleCheck.set(path, [
          typesPackage,
        ]);
      }
    }

    if (!moduleCheck.get(path)?.some((name) => {
      return deps.has(name);
    })) {
      utils.reportJSDoc(
        'import points to package which is not found in dependencies',
        tag,
      );
    }
  };

  for (const tag of jsdoc.tags) {
    if (tag.tag === 'import') {
      for (const specifier of getImportTagSpecifiers(tag)) {
        checkImport(specifier, tag);
      }

      continue;
    }

    let typeAst;
    try {
      typeAst = mode === 'permissive' ?
        tryParse(tag.type, undefined, {
          computedPropertyParser,
        }) :
        parse(tag.type, mode, {
          computedPropertyParser,
        });
    } catch {
      continue;
    }

    traverse(typeAst, (nde) => {
      if (nde.type === 'JsdocTypeImport') {
        checkImport(nde.element.value, tag);
      }
    });
  }
}, {
  iterateAllJsdocs: true,
  meta: {
    docs: {
      description: 'Reports if JSDoc `import()` statements or `@import` tags point to a package which is not listed in `dependencies` or `devDependencies`',
      url: 'https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/imports-as-dependencies.md#repos-sticky-header',
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          dependencies: {
            description: 'Whether packages listed in `dependencies` may be imported. Defaults to `true`.',
            type: 'boolean',
          },
          devDependencies: {
            description: 'Whether packages listed in `devDependencies` may be imported. Defaults to `true`.',
            type: 'boolean',
          },
          peerDependencies: {
            description: `Whether packages listed in \`peerDependencies\` may be imported. Defaults to
\`false\`, so that a package which is only a peer dependency is reported, as
projects usually also list such packages in \`devDependencies\`.`,
            type: 'boolean',
          },
        },
        type: 'object',
      },
    ],
    type: 'suggestion',
  },
});
