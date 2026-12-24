---
query: lookupRepository
---

# @mystudio/devtools catalog

Use the [shared presets](README.md#shared-presets) for TypeScript, Biome, tsdown and repository checks. Install the optional `tsdown` peer when importing `@mystudio/devtools/tsdown`.

Run `pnpm exec devtools --help` to list the installed checks. See [check categories](README.md#checks-and-verification) for filters, Turbo groups and examples.

## Command reference

The table below is generated from the CLI registry. Use the help command in each row for arguments, options, defaults and nested commands.

<!-- catalog:commands -->

## MyStudio-only commands

These commands are registered only in the MyStudio workspace: `devtools publish`, `devtools setup`, and `devtools verify:changeset`. Use `--help` on each for details.

## Maintaining this catalog

Edit this guide for authored guidance and `cli/register.ts` for command registration. Do not edit the generated table.

```sh
pnpm exec devtools generate catalog --package @mystudio/devtools
pnpm exec devtools generate catalog --package @mystudio/devtools --check
```
