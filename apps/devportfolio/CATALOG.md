<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# MyDevPortfolio app catalog

<!-- BEGIN:catalog-lookup -->
Search by keyword from the repository root.

```sh
pnpm --silent lookup "routes" --package devportfolio --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for scripts and dependencies.
<!-- END:catalog-lookup -->

[Routes](src/app) own the authoring session and actions. [Components](src/components) compose the shared portfolio and CV tools. See the [app guide](README.md) for private editing and [host responsibilities](../../docs/reference/mydevportfolio.md) for publication and fallback.
