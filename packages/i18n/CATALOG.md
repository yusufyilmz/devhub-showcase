<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# @shared/i18n catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "i18n" --package @shared/i18n --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/i18n`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import               | Source / condition | Declared symbols                                                                                                                                                                                                                                                                                                                            |
| -------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/i18n`       | `./src/index.ts`   | `defaultLocale`, `format`, `formatCurrency`, `formatDate`, `formatNumber`, `getMessages`, `intlLocales`, `isLocale`, `localeCookieName`, `localeFromAcceptLanguage`, `localeNames`, `locales`, `placeholderNames`, `plural`, `resolveLocale`, `type FormatValues`, `type Locale`, `type LocaleSources`, `type Messages`, `type PluralForms` |
| `@shared/i18n/react` | `./src/react.tsx`  | `LocaleProvider`, `useLocale`, `useMessages`                                                                                                                                                                                                                                                                                                |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command        |
| ----------- | -------------- |
| `test`      | `vitest run`   |
| `typecheck` | `tsc --noEmit` |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `react`                     | `19.3.1`         | dependencies    |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.6`         | devDependencies |
| `@types/react`              | `19.3.0`         | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.1`          | devDependencies |
