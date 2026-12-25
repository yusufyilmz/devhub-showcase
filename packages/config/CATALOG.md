<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# @internal/config catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "defaultLocale" --package @internal/config --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

`@internal/config` contains environment validation, English and Turkish messages, app URLs, page and companion copy, and portfolio templates. Shared document contracts and their validation rules are in [`@internal/types`](../types/CATALOG.md).

Use `@internal/config/env` for validated environment settings, `@internal/config/i18n` for messages and formatting, and `@internal/config/i18n/react` for the locale provider and hooks. Import the subpath directly to load only the features you need.

<!-- BEGIN:catalog-exports -->

## Exports

| Name      | Description | Import             | Also exports                                                                                                                                                                                                  | Source                |
| --------- | ----------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| BASE_URLS |             | `@internal/config` | `CHATSIZE`, `applyPortfolioTemplate`, `dataStyle`, `effects`, `environment`, `fitnessCompanionFeatures`, `portfolioTemplates`, `portfolioVisitorFeatures`, `site`, `studioCompanionFeatures`, `style`, `urls` | [Entry](src/index.ts) |

### Copy

| Name                     | Description | Import                  | Also exports                                          | Source                     |
| ------------------------ | ----------- | ----------------------- | ----------------------------------------------------- | -------------------------- |
| fitnessCompanionFeatures |             | `@internal/config/copy` | `portfolioVisitorFeatures`, `studioCompanionFeatures` | [Entry](src/copy/index.ts) |

### Env

| Name | Description | Import                 | Also exports   | Source                    |
| ---- | ----------- | ---------------------- | -------------- | ------------------------- |
| env  |             | `@internal/config/env` | `createAppEnv` | [Entry](src/env/index.ts) |

### I18n

| Name           | Description | Import                        | Also exports                                                                                                                                                                                                                | Source                               |
| -------------- | ----------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| defaultLocale  |             | `@internal/config/i18n`       | `format`, `formatCurrency`, `formatDate`, `formatNumber`, `getMessages`, `intlLocales`, `isLocale`, `localeCookieName`, `localeFromAcceptLanguage`, `localeNames`, `locales`, `placeholderNames`, `plural`, `resolveLocale` | [Entry](src/i18n/index.ts)           |
| LocaleProvider |             | `@internal/config/i18n/react` | `useLocale`, `useMessages`                                                                                                                                                                                                  | [Entry](src/i18n/LocaleProvider.tsx) |

### Portfolio

| Name                   | Description                                                                                 | Import                        | Also exports         | Source                          |
| ---------------------- | ------------------------------------------------------------------------------------------- | ----------------------------- | -------------------- | ------------------------------- |
| applyPortfolioTemplate | Presentation only: never copy sample facts or change visibility, selection, or PDF choices. | `@internal/config/portfolios` | `portfolioTemplates` | [Entry](src/portfolio/index.ts) |

### Urls

| Name | Description | Import                  | Also exports | Source                     |
| ---- | ----------- | ----------------------- | ------------ | -------------------------- |
| urls |             | `@internal/config/urls` | `BASE_URLS`  | [Entry](src/urls/index.ts) |

### Variables

| Name        | Description | Import                       | Also exports | Source                          |
| ----------- | ----------- | ---------------------------- | ------------ | ------------------------------- |
| environment |             | `@internal/config/variables` | `site`       | [Entry](src/variables/index.ts) |

<!-- END:catalog-exports -->
