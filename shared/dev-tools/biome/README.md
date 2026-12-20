# Biome presets

Extend `@mydevstudio/dev-tools/biome/node.json`, `@mydevstudio/dev-tools/biome/nextjs.json` or `@mydevstudio/dev-tools/biome/ui.json` in your Biome configuration. Hosts supply their own package scopes, import boundaries and design system rules.

## MyDevStudio imports

Every workspace under `shared/` must work without the apps or `@internal/*`. The root Biome override rejects internal aliases, app names, `@/` aliases and relative imports into apps, packages and tools. Keep this restriction in nested configs that replace `noRestrictedImports`. The dependency checker also checks resolved paths.

## Package self-import rule

A nested `biome.json` can extend the root with `"extends": "//"` and use `style/noRestrictedImports` to prevent a package from importing itself. For example, forbid `@mydevstudio/ui/**` inside `shared/ui`.

When you add a package, copy [the self-import template](no-self-import.template.json) into the new package as `biome.json`, set `"extends": "//"`, and replace the `group` entries with that package’s npm name and any root `tsconfig` aliases that point into the same tree (for example `@mydevstudio/services/**` for `@mydevstudio/services`).

Use relative imports within the package. Consumers outside the package should keep using declared package exports.
