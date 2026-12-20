# Shared packages

Use this index to choose a package before adding code or importing a shared API.

| When you need to… | Start here |
| --- | --- |
| Build a reusable control or change theme tokens | [UI](ui/README.md) |
| Compose a site from pages and sections | [PageForge](pageforge/README.md) |
| Add browser state, hooks or providers | [Runtime](runtime/CATALOG.md) |
| Handle sessions, permissions or subscriptions | [Auth](auth/CATALOG.md) and [Billing](billing/CATALOG.md) |
| Read or write application data | [Services and repositories](lib/CATALOG.md) |
| Define schemas or public document types | [Shared contracts](types/README.md) |
| Configure app settings, environment variables or translations | [Config](config/README.md), [Env](env/CATALOG.md) and [i18n](i18n/CATALOG.md) |
| Change assistant workflows or generate a CV | [Assistant](assistant/README.md) |
| Deliver notifications or connect a board | [Notifications](notifications/README.md) and [Trello](trello/README.md) |
| Share a general-purpose helper | [Utilities](utils/CATALOG.md) |

Check the package's `package.json` for supported imports and `CATALOG.md` for exported symbols. Read [engineering conventions](../docs/conventions.md#package-source-layout) before changing the layout or public exports. The [workspace map](../.agents/skills/repo-architecture/references/workspace.md) also covers apps and tools.
