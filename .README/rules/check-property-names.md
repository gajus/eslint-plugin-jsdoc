# `check-property-names`

{"gitdown": "contents", "rootId": "check-property-names"}

Ensures that property names in JSDoc are not duplicated on the same block
and that nested properties have defined roots.

## Fixer

Auto-removes `@property` duplicates (based on identical names).

Note that this option will remove duplicates of the same name even if
the definitions do not match in other ways (e.g., the second property will
be removed even if it has a different type or description).

## Options

{"gitdown": "options"}

## Context and settings

|||
|---|---|
|Context|Everywhere|
|Options|`disallowedRootTypes`, `enableFixer`|
|Tags|`property`|
|Aliases|`prop`|
|Recommended|true|

## Failing examples

<!-- assertions-failing checkPropertyNames -->

## Passing examples

<!-- assertions-passing checkPropertyNames -->
