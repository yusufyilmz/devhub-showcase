<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# @mezatonline/i18n catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "i18n" --package @mezatonline/i18n --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @mezatonline/i18n`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import                       | Source / condition        | Declared symbols                                                                                                                                                   |
| ---------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@mezatonline/i18n`          | `./src/index.ts`          | `createTranslator`, `defaultLocale`, `getMessages`, `isLocale`, `localeCookie`, `locales`, `localizeOfferState`, `negotiateLocale`, `type Locale`, `type Messages` |
| `@mezatonline/i18n/locale`   | `./src/locale.ts`         | `defaultLocale`, `isLocale`, `localeCookie`, `locales`, `negotiateLocale`, `type Locale`                                                                           |
| `@mezatonline/i18n/messages` | `./src/messages/index.ts` | `getMessages`, `type Messages`                                                                                                                                     |
| `@mezatonline/i18n/offer`    | `./src/offer.ts`          | `localizeOfferState`                                                                                                                                               |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command                 |
| ----------- | ----------------------- |
| `lint`      | `biome check .`         |
| `lint:fix`  | `biome check --write .` |
| `typecheck` | `tsc --noEmit`          |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/mezatonline-lib`   | `workspace:*`    | dependencies    |
| `@shared/utils`             | `workspace:*`    | dependencies    |
| `@biomejs/biome`            | `2.6.8`          | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
