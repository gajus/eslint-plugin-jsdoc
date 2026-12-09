### `imports-as-dependencies`

This rule will report an issue if JSDoc `import()` statements or `@import` tags
point to a package which is not listed in `dependencies` or `devDependencies`
(by default; see the options).

|||
|---|---|
|Context|everywhere|
|Tags|(Any)|
|Recommended|false|
|Settings||
|Options|`dependencies`, `devDependencies`, `peerDependencies`|

## Options

{"gitdown": "options"}

## Failing examples

<!-- assertions-failing importsAsDependencies -->

## Passing examples

<!-- assertions-passing importsAsDependencies -->
