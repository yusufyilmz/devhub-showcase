<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# @internal/utils catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "createComponentLogger" --package @internal/utils --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Logging and generic helpers for `@internal/utils`. Domain validation stays in `@internal/types`.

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
| `@internal/utils/axios` | `src/http/axios.ts` | Instrumented Axios client |

Localized portfolio periods use `formatPortfolioPeriod` from `@internal/config`; utilities do not depend on services or config. Cache hooks use the React entry through the explicit cache module.

<!-- BEGIN:catalog-exports -->

## Exports

| Name             | Description                                                         | Import            | Also exports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Source                |
| ---------------- | ------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| NullsToUndefined | Existing helpers plus camel-case conversion, API client and fetcher | `@internal/utils` | `apiClient`, `capitalizeFirstLetter`, `createUUID`, `decServerConnections`, `decTabConnections`, `emitDataWorkerIn`, `emitDataWorkerOut`, `emitHttpIn`, `emitHttpOut`, `emitVideoWsIn`, `emitVideoWsOut`, `emitWsIn`, `emitWsOut`, `ensureLeadingSlash`, `fetchTimeout`, `fetcher`, `flatten`, `flattenFlat`, `formatDateRange`, `formatMoney`, `formatTime`, `formatTimestamp`, `generateRandomUUID`, `getChatCreatedTotal`, `getDrawSharedClients`, `getDrawingCreatedTotal`, `getServerCount`, `getSharedClients`, `getSharedOpen`, `getTabCount`, `incServerConnections`, `incTabConnections`, `installHttpFetchDebug`, `isMobile`, `joinUrl`, `keysToCamelCase`, `noop`, `noopAsync`, `resetServerConnections`, `resetTabConnections`, `safeJson`, `safeLink`, `setChatCreatedTotal`, `setDrawSharedClients`, `setDrawingCreatedTotal`, `setSharedClients`, `setSharedOpen`, `sleepMs`, `stripTrailingSlash`, `subscribe`, `toAbsoluteUrl`, `toCamelCase`, `unflattenObject` | [Entry](src/index.ts) |

### Cache

| Name           | Description          | Import                  | Also exports                                                                                                                 | Source                      |
| -------------- | -------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| clearAllCaches | Clear all app caches | `@internal/utils/cache` | `clearCache`, `debugCache`, `getCacheInfo`, `getCacheStats`, `testCacheStrategies`, `updateServiceWorker`, `useCacheManager` | [Entry](src/cache/index.ts) |

### Converters

| Name            | Description           | Import                       | Also exports  | Source                                |
| --------------- | --------------------- | ---------------------------- | ------------- | ------------------------------------- |
| keysToCamelCase | Camel-case conversion | `@internal/utils/converters` | `toCamelCase` | [Entry](src/converters/camel-case.ts) |

### Date

| Name    | Description                                 | Import                 | Also exports                       | Source                     |
| ------- | ------------------------------------------- | ---------------------- | ---------------------------------- | -------------------------- |
| dateKey | Date keys, shifting, week starts and labels | `@internal/utils/date` | `dateLabel`, `monday`, `shiftDate` | [Entry](src/date/index.ts) |

### Errors

| Name            | Description                                      | Import                   | Also exports                                                       | Source                       |
| --------------- | ------------------------------------------------ | ------------------------ | ------------------------------------------------------------------ | ---------------------------- |
| BadRequestError | Request errors and standard JSON error responses | `@internal/utils/errors` | `CustomError`, `NotFoundError`, `ValidationError`, `errorHandling` | [Entry](src/errors/index.ts) |

### Helpers

| Name        | Description                                       | Import                   | Also exports | Source                         |
| ----------- | ------------------------------------------------- | ------------------------ | ------------ | ------------------------------ |
| formatMoney | Money and time formatting for English and Turkish | `@internal/utils/format` | `formatTime` | [Entry](src/helpers/format.ts) |

### Http

| Name          | Description                                                                                                                                                                                   | Import                           | Also exports | Source                              |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------ | ----------------------------------- |
| apiClient     | Configured JSON API client                                                                                                                                                                    | `@internal/utils/api-client`     |              | [Entry](src/http/api-client.ts)     |
| clientAddress | Read the visitor address from the platform header. Pass `trusted` only on hosts that set `x-vercel-forwarded-for` themselves. Every other case returns the conservative fallback `"unknown"`. | `@internal/utils/client-address` |              | [Entry](src/http/client-address.ts) |
| default       |                                                                                                                                                                                               | `@internal/utils/axios`          |              | [Entry](src/http/axios.ts)          |
| fetcher       | JSON fetch helper                                                                                                                                                                             | `@internal/utils/fetcher`        |              | [Entry](src/http/fetcher.ts)        |

### Logger

| Name     | Description    | Import                          | Also exports                                               | Source                        |
| -------- | -------------- | ------------------------------- | ---------------------------------------------------------- | ----------------------------- |
| cli      | CLI logger     | `@internal/utils/cli-logger`    |                                                            | [Entry](src/logger/cli.ts)    |
| logger   | Server logger  | `@internal/utils/logger`        |                                                            | [Entry](src/logger/index.ts)  |
| LogLevel | Browser logger | `@internal/utils/client-logger` | `createComponentLogger`, `logUtils`, `logger`, `useLogger` | [Entry](src/logger/client.ts) |

### Uuid

| Name               | Description                                                                      | Import                                 | Also exports | Source                                    |
| ------------------ | -------------------------------------------------------------------------------- | -------------------------------------- | ------------ | ----------------------------------------- |
| generateRandomUUID | RFC 4122 UUID v4 via the runtime `crypto` global (Node 19+ and modern browsers). | `@internal/utils/generate-random-uuid` |              | [Entry](src/uuid/generate-random-uuid.ts) |

<!-- END:catalog-exports -->
