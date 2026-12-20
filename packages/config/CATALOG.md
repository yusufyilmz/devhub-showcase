<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Config catalog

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
