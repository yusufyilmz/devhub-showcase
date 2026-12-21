# Biome presets

Extend `@mystudio/devtools/biome/node.json`, `@mystudio/devtools/biome/nextjs.json` or `@mystudio/devtools/biome/ui.json` in your Biome configuration. Hosts supply their own package scopes, import boundaries and design system rules.

## MyStudio imports

Every workspace under `public-packages/` must work without the apps or `@internal/*`. The root Biome override rejects internal aliases, app names, `@/` aliases and relative imports into apps, packages and tools. Keep this restriction in nested configs that replace `noRestrictedImports`. The dependency checker also checks resolved paths.

## Package self-import rule

A nested `biome.json` can extend the root with `"extends": "//"` and use `style/noRestrictedImports` to prevent a package from importing itself. For example, forbid `@mystudio/ui/**` inside `public-packages/ui`.

When you add a package, copy [the self-import template](no-self-import.template.json) into the new package as `biome.json`, set `"extends": "//"`, and replace the `group` entries with that package’s npm name and any root `tsconfig` aliases that point into the same tree (for example `@mystudio/services/**` for `@mystudio/services`).

Use relative imports within the package. Consumers outside the package should keep using declared package exports.
