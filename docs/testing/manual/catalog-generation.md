# Workspace catalog generation — manual testing

**Scope/status:** Implemented generator for every package discovered through `pnpm-workspace.yaml`, including apps and tools. Hand-written guidance lives in `catalog.template.md`; package references are generated. Dependency rows resolve `catalog:` specifiers from the workspace catalog in `pnpm-workspace.yaml`. UI registry markers retain their existing behavior and validation.

**Prerequisites:** Node 24.15+ below 25, pnpm 11 and installed dependencies. No account, database, provider key or browser is required. Use fictional fixture workspaces for failure and symlink checks. Keep existing source templates under version control.

**Manual result:** Not run. Automated evidence is separate. URLs provide repository context; the CLI has no HTTP route.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Repository](https://github.com/yusufyilmz/devhub-showcase) | `/yusufyilmz/devhub-showcase` (CLI context) | Run `pnpm generate:catalogs` and then `pnpm check:catalogs`. | Every discovered workspace package has an up-to-date catalog; existing guidance is preserved in a source template. | Not run manually |
| 2 | [Repository](https://github.com/yusufyilmz/devhub-showcase) | `/yusufyilmz/devhub-showcase` | Run `pnpm generate:catalogs --package @shared/ui`, then `pnpm check:ui-catalog`. | Only the selected package is generated; existing UI registry sections and config consistency checks are retained. | Not run manually |
| 3 | [Repository](https://github.com/yusufyilmz/devhub-showcase) | `/yusufyilmz/devhub-showcase` | In a disposable fixture workspace, change a declared export or script, run check mode, then generate and check again. | Check mode detects staleness without changing files. Generation updates the reference deterministically; repeat generation leaves files unchanged. | Not run manually |
| 4 | [Repository](https://github.com/yusufyilmz/devhub-showcase) | `/yusufyilmz/devhub-showcase` | Run `pnpm exec vitest run --project unit tools/cli/catalog/catalogs.test.ts`. | Workspace discovery/exclusions, templates, symbols, conditions, command escaping, read-only checks, CLI exit codes and unsafe paths are verified with fixtures. A `catalog:` dependency renders the version from `pnpm-workspace.yaml`, and a missing catalog entry fails generation. | See automated evidence below |
| 5 | [Repository](https://github.com/yusufyilmz/devhub-showcase) | `/yusufyilmz/devhub-showcase` | Open a generated `CATALOG.md` dependency table after `pnpm generate:catalogs`. | The version column shows the workspace catalog version, such as `19.3.1`, rather than the `catalog:` token from `package.json`. | Not run |

Symbol inventory does not execute implementation modules. The UI adapter loads the existing pure registry/config metadata for its consistency checks. Generation does not call models, install packages or use the network. A missing template for an already generated catalog is an error: restore its source rather than copying rendered output back into a template. See [CLI usage](../../../tools/cli/README.md#generate-catalogs-for-every-workspace-package).

## Automated evidence

Verified locally on 2026-11-07: all 16 workspace catalogs passed `pnpm check:catalogs`; the UI compatibility check also passed. The full suite passed 677 tests across 191 files, including 13 generator tests. Root/workspace type checking passed all 14 tasks. Targeted code and guide lint checks passed. Fixture tests verify creation, read-only checks, idempotence, discovery/exclusions, static symbols, escaping, CLI failures and path safety.
