<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# PageForge

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "pageforge" --package @shared/pageforge --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/pageforge`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

Use `@shared/pageforge/templates` to build a site or a single page from a starter. The export also includes the presets used to create sections.

The `reference/` directory holds copies from MyDevStudio and legacy UI for the migration. The package typecheck includes those copies. Studio-specific imports resolve to the copied files and the app bindings they still use.

## Generated package reference

| Import                        | Source / condition             | Declared symbols                                                                                                                                                                                                                                                          |
| ----------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/pageforge/templates` | `./src/templates/templates.ts` | `instantiatePageForgeTemplate`, `pageForgePilotStarters`, `pageForgeSectionPresets`, `pageForgeStarter`, `pageForgeStarterCategories`, `pageForgeStarters`, `pageForgeTemplateKey`, `type PageForgeStarter`, `type PageForgeStarterCategory`, `type PageForgeStarterPage` |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command                  |
| ----------- | ------------------------ |
| `build`     | `tsdown`                 |
| `format`    | `biome format --write .` |
| `lint`      | `biome lint .`           |
| `test`      | `vitest run`             |
| `typecheck` | `tsc --noEmit`           |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/types`             | `workspace:*`    | dependencies    |
| `web-push`                  | `4.0.0`          | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/assistant`         | `workspace:*`    | devDependencies |
| `@shared/auth`              | `workspace:*`    | devDependencies |
| `@shared/billing`           | `workspace:*`    | devDependencies |
| `@shared/config`            | `workspace:*`    | devDependencies |
| `@shared/i18n`              | `workspace:*`    | devDependencies |
| `@shared/lib`               | `workspace:*`    | devDependencies |
| `@shared/tsdown-config`     | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@shared/ui`                | `workspace:*`    | devDependencies |
| `@shared/ui_old`            | `workspace:*`    | devDependencies |
| `@shared/utils`             | `workspace:*`    | devDependencies |
| `@storybook/react-vite`     | `^11.0.2`        | devDependencies |
| `@testing-library/react`    | `16.3.3`         | devDependencies |
| `@types/node`               | `26.6.6`         | devDependencies |
| `@types/react`              | `19.3.0`         | devDependencies |
| `@types/react-dom`          | `19.3.0`         | devDependencies |
| `cn`                        | `^0.5.2`         | devDependencies |
| `lucide-react`              | `^1.87.0`        | devDependencies |
| `next`                      | `16.4.6`         | devDependencies |
| `react`                     | `19.3.1`         | devDependencies |
| `react-dom`                 | `19.3.1`         | devDependencies |
| `sharp`                     | `0.35.5`         | devDependencies |
| `storybook`                 | `^11.0.2`        | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.1`          | devDependencies |
