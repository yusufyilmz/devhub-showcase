<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# DevStudio app catalog

<!-- BEGIN:catalog-lookup -->
Search by keyword from the repository root.

```sh
pnpm --silent lookup "routes" --package devstudio --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for scripts and dependencies.
<!-- END:catalog-lookup -->

Start in [src/app](src/app) for routes and Server Actions. Follow the imports into [src/components](src/components) for screens and [src/lib](src/lib) for domain logic. The [app guide](README.md) covers local setup and tests.
