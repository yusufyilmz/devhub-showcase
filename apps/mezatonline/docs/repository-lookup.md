# Manual check — repository lookup

From the repository root:

```sh
pnpm --silent lookup skills "verification" --limit 1
pnpm --silent lookup docs "mezatonline" --limit 1
pnpm --silent lookup catalog "button" --package @shared/ui --limit 1
```

Expect exit code 0 for skills and docs when matches exist. Catalog search requires generated `packages/*/CATALOG.md` (`pnpm generate:catalogs`).

See [docs/testing.md](./testing.md) and [tools/cli/README.md](/tools/cli/README.md#token-bounded-repository-lookup).
