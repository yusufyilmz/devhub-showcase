---
name: developing-utils-package
description: "Change @shared/utils logging or generic URL, date, ID and conversion helpers."
---

# Shared utilities

Search the [helper and logger map](references/map.md) and the [export map](../../../packages/utils/package.json) before adding a helper. Keep utilities reusable across features. Portfolio formatting and username validation belong to `@shared/types`, platform translations to [i18n](../developing-i18n-package/SKILL.md). Avoid a dependency cycle with config, which imports utils.

Use the existing logger for the caller: `@shared/utils/logger` on servers, `client-logger` in browsers or `cli-logger` in scripts. Log stable event names and safe fields. Monitoring failures must leave the user operation intact. Keep private props, bodies, tokens, CVs and raw provider errors out of logs. Consult [security](../../../SECURITY.md) before adding a log field. Treat rendered Markdown as untrusted at HTML sinks.

Run `pnpm --filter @shared/utils typecheck` and tests for the changed helper and affected callers. For URL changes, cover joins, trailing slashes and absolute URLs in `src/helpers/url.test.ts`. Check exports and regenerate and check catalogs when public subpaths change.
