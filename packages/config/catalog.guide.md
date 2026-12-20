---
query: defaultLocale
---

# Config catalog

`@internal/config` contains environment validation, English and Turkish messages, app URLs, page and companion copy, and portfolio templates. Shared document contracts and their validation rules are in [`@internal/types`](../types/CATALOG.md).

Use `@internal/config/env` for validated environment settings, `@internal/config/i18n` for messages and formatting, and `@internal/config/i18n/react` for the locale provider and hooks. Import the subpath directly to load only the features you need.
