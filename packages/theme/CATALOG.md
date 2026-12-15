<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# @shared/theme catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "theme" --package @shared/theme --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/theme`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import                           | Source / condition                  | Declared symbols |
| -------------------------------- | ----------------------------------- | ---------------- |
| `@shared/theme/browser-base.css` | `./src/foundation/browser-base.css` | —                |
| `@shared/theme/cn`               | `./src/utils/cn.ts`                 | `cn`             |
| `@shared/theme/document.css`     | `./src/foundation/document.css`     | —                |
| `@shared/theme/foundation.css`   | `./src/foundation.css`              | —                |
| `@shared/theme/platform-rgb.css` | `./src/foundation/platform-rgb.css` | —                |
| `@shared/theme/platform.css`     | `./src/tokens/color/platform.css`   | —                |
| `@shared/theme/portfolio.css`    | `./src/tokens/color/portfolio.css`  | —                |
| `@shared/theme/sidebar.css`      | `./src/foundation/sidebar.css`      | —                |
| `@shared/theme/tokens.css`       | `./src/tokens/index.css`            | —                |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

No package scripts are declared.

| Dependency       | Declared version | Kind         |
| ---------------- | ---------------- | ------------ |
| `cn`             | `^0.5.2`         | dependencies |
| `shadcn`         | `^4.23.1`        | dependencies |
| `tailwindcss`    | `4.3.5`          | dependencies |
| `tw-animate-css` | `^1.4.0`         | dependencies |
