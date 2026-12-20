# Shared packages

Use this index to choose a package before adding code or importing a shared API.

| When you need to… | Start here |
| --- | --- |
| Build a reusable control or change theme tokens | [UI](../public-packages/ui/README.md) |
| Compose a site from pages and sections | [PageForge](pageforge/README.md) |
| Add browser state, hooks or providers | [Runtime](runtime/CATALOG.md) |
| Handle sessions, permissions or subscriptions | [Auth](../public-packages/services/README.md#authentication), [billing logic](../public-packages/services/README.md#billing) and [billing UI](../public-packages/ui/src/displays/billing) |
| Read or write application data | [Services and repositories](lib/CATALOG.md) |
| Define schemas or public document types | [Shared contracts](types/README.md) |
| Configure app settings, environment variables or translations | [Config](config/README.md), [env](config/src/env/index.ts) and [i18n](config/src/i18n/index.ts) |
| Change assistant workflows or generate a CV | [Assistant](assistant/README.md) |
| Cache server data or limit requests | [Cache](../public-packages/services/README.md#redis-cache) and [rate limits](../public-packages/services/README.md#rate-limiter) |
| Deliver notifications or connect a board | [Notifications](../public-packages/services/README.md#notifications-and-web-push) and [Trello](trello/README.md) |
| Share a general-purpose helper | [Utilities](utils/CATALOG.md) |
| Reuse test fixtures, mocks or Vitest setup | [Test tooling](test/README.md) |

Check the package's `package.json` for supported imports. Use the lookup command in `CATALOG.md` to find exported symbols. Read [engineering conventions](../docs/conventions.md#package-source-layout) before changing the layout or public exports. The [workspace map](../.agents/skills/repo-architecture/references/workspace.md) also covers apps and tools.
