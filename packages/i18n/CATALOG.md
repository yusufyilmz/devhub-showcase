<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# @shared/i18n catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "i18n" --package @shared/i18n --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package @shared/i18n`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import               | Source / condition | Declared symbols                                                                                                                                                                                                                                                                                                                            |
| -------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/i18n`       | `./src/index.ts`   | `defaultLocale`, `format`, `formatCurrency`, `formatDate`, `formatNumber`, `getMessages`, `intlLocales`, `isLocale`, `localeCookieName`, `localeFromAcceptLanguage`, `localeNames`, `locales`, `placeholderNames`, `plural`, `resolveLocale`, `type FormatValues`, `type Locale`, `type LocaleSources`, `type Messages`, `type PluralForms` |
| `@shared/i18n/react` | `./src/react.tsx`  | `LocaleProvider`, `useLocale`, `useMessages`                                                                                                                                                                                                                                                                                                |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command                                       |
| ----------- | --------------------------------------------- |
| `depcheck`  | `dev-tools check-depcheck --workspace "$PWD"` |
| `test`      | `vitest run`                                  |
| `typecheck` | `tsc --noEmit`                                |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `react`                     | `19.3.1`         | dependencies    |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.12`        | devDependencies |
| `@types/react`              | `19.3.3`         | devDependencies |
| `typescript`                | `7.1.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
