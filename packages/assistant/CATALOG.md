<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Assistant catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "MessageProcessor" --package @internal/assistant --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Use `@internal/assistant/chat/ui` for visitor chat and the home launcher, `@internal/assistant/studio/ui` for private editing and `@internal/assistant/companion/ui` for guided launchers. The [source map](README.md) lists the model, CV and PDF workflows.

Visitor requests use published portfolio context. Studio proposals are reviewed before saving. Apps supply verified identity and environment settings. The browser stream entry point is `@internal/assistant/stream-client`.
