<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Shared test tooling catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "pageProfile" --package @internal/test --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Use the [shared fixtures](fixtures) for fictional test data and [support files](support) for Vitest and Playwright setup. Keep feature-specific tests beside their implementation. See the [test package guide](README.md) for imports.
