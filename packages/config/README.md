# Shared configuration

## When to read

Find validated environment settings, English and Turkish messages, app URLs, site details, companion copy and portfolio templates.

## Choose an entry point

| Import | What it provides |
| --- | --- |
| [`@internal/config/env`](src/env/index.ts) | Validated settings and `createAppEnv` for app-specific validation. |
| [`@internal/config/i18n`](src/i18n/index.ts) | Locale selection, formatting and typed messages via `getMessages(locale)`. |
| [`@internal/config/i18n/react`](src/i18n/react.tsx) | Client-side `LocaleProvider` and translation hooks. |
| [`@internal/config/urls`](src/urls/index.ts) | `BASE_URLS` for public base URLs and `urls` for app links and endpoint paths. Check the owning route before adding a caller. |
| [`@internal/config/variables`](src/variables/index.ts) | `environment` and `site` from the server environment. Both are undefined in the browser. |
| [`@internal/config/copy`](src/copy/index.ts) | Feature descriptions for the Studio, portfolio and fitness companions. |
| [`@internal/config/portfolios`](src/portfolio/index.ts) | `portfolioTemplates` and `applyPortfolioTemplate` for changing a profile’s presentation. |

Use the [catalog](CATALOG.md) to look up symbols and [package.json](package.json) to check public entry points. Keep environment validation in [`@internal/config/env`](src/env/index.ts), storage keys in [`@internal/runtime/storage`](../runtime/src/storage/index.ts) and interface preferences in [`@mydevstudio/ui/theme/appearance`](../../public-packages/ui/src/theme/model/appearance.ts). Use [`@internal/types`](../types/README.md) for document contracts and `@internal/types/portfolio` for `getNameInitials`.

## Changing a portfolio template

`applyPortfolioTemplate(profile, id)` returns a new profile and rejects an unknown ID. The template sets the built-in section order and renderer choices. Custom sections follow in their existing relative order. Check that content, visibility, item selections and PDF settings survive a switch with the [template tests](src/portfolio/portfolio-templates.test.ts).

For a starter that creates a site and pages, use [PageForge](../pageforge/README.md#save-a-design-and-publish-it).
