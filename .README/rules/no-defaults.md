# `no-defaults`

{"gitdown": "contents", "rootId": "no-defaults"}

This rule reports defaults being used on the relevant portion of `@param`
or `@default`. It also optionally reports the presence of the
square-bracketed optional arguments at all.

The rule is intended to prevent the indication of defaults on tags where
this would be redundant with ES6 default parameters (or for `@default`,
where it would be redundant with the context to which the `@default`
tag is attached).

Unless your `@default` is on a function, you will need to set `contexts`
to an appropriate context, including, if you wish, "any".

`@default` (and `@defaultvalue`) on a getter or setter is not reported, as
an accessor has no initializer which the tag could repeat; there it
documents the default value of the property.

## Fixer

Strips the default value. If an `@default` or `@defaultvalue` tag contains
text after a blank line, the rule reports it without a fix to avoid
removing documentation.

## Options

{"gitdown": "options"}

## Context and settings

|||
|---|---|
|Context|`ArrowFunctionExpression`, `FunctionDeclaration`, `FunctionExpression`; others when `contexts` option enabled|
|Tags|`param`, `default`|
|Aliases|`arg`, `argument`, `defaultvalue`|
|Recommended|true|
|Options|`contexts`, `noOptionalParamNames`|

## Failing examples

<!-- assertions-failing noDefaults -->

## Passing examples

<!-- assertions-passing noDefaults -->
