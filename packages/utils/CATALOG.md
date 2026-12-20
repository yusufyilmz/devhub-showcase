<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Utils catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "createComponentLogger" --package @internal/utils --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Logging and generic helpers for `@internal/utils`. Domain validation stays in `@internal/lib`.

| Export                          | Path                   | Use                                 |
| ------------------------------- | ---------------------- | ----------------------------------- |
| `@internal/utils`               | `src/index.ts`         | URLs, dates, ids, and debug helpers |
| `@internal/utils/logger`        | `src/logger`           | Server logger                       |
| `@internal/utils/client-logger` | `src/logger/client.ts` | Browser logger                      |
| `@internal/utils/cli-logger`    | `src/logger/cli.ts`    | CLI logger                          |
| `@internal/utils/i18n`          | `src/i18n`             | Shared i18n helpers                 |

| Symbol                                     | Use               |
| ------------------------------------------ | ----------------- |
| `createUUID`                               | Identifier helper |
| `joinUrl`, `toAbsoluteUrl`                 | URL joining       |
| `formatDateRange`, `capitalizeFirstLetter` | Text formatting   |
| `fetchTimeout`, `sleepMs`                  | Timing helpers    |
| `flatten`, `unflattenObject`               | Object flattening |

## Shared helper modules

| Export | Source | Use |
| --- | --- | --- |
| `@internal/utils` | `src/index.ts` | Existing helpers plus camel-case conversion, API client and fetcher |
| `@internal/utils/date` | `src/date/index.ts` | Date keys, shifting, week starts and labels |
| `@internal/utils/cache` | `src/cache/index.ts` | Browser service-worker cache management |
| `@internal/utils/errors` | `src/errors/index.ts` | Request errors and standard JSON error responses |
| `@internal/utils/types` | `src/types/api.ts` | Generic API response type |
| `@internal/utils/axios` | `src/http/axios.ts` | Instrumented Axios client |
| `@internal/utils/api-client` | `src/http/api-client.ts` | Configured JSON API client |
| `@internal/utils/fetcher` | `src/http/fetcher.ts` | JSON fetch helper |
| `@internal/utils/converters` | `src/converters/camel-case.ts` | Camel-case conversion |

Localized portfolio periods use `formatPortfolioPeriod` from `@internal/config`; utilities do not depend on services or config. Cache hooks use the React entry through the explicit cache module.
