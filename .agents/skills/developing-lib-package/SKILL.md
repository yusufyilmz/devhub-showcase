---
name: developing-lib-package
description: "Change @shared/lib services, repositories, database access, Redis
  caching or domain rate limits."
---

# Shared backend services

Keep domain operations in `src/services/<domain>`, persistence and transactions in `src/repositories/<domain>`, database connections in `src/db` and Redis clients in `src/cache`. App adapters inject caller identity and configuration. Use relative imports within lib, declared service subpaths across packages and `@shared/types/supabase` for database contracts.

Preserve owner filters, caller-scoped clients, atomic writes and revision conflicts. Public website and CV reads use the relevant published snapshot. A private save never publishes. Keep shared schemas in `@shared/types`, operation-specific validation beside the service and generated database types untouched.

For Redis changes, consult the [limit map](references/map.md#redis-limits). Derive bucket keys server-side, preserve separate visitor, account and global limits, and fail closed on Redis errors. Keep increment/expiry atomic, preserve TTLs and prefix overrides, and keep private content out of counters. Invalid or absent `CV_IMPORT_DAILY_LIMIT` uses 100. `REDIS_URL` and `REDIS_TOKEN` stay server-side.

Typecheck `@shared/lib` and run affected service and app-binding tests with stubbed providers. Cover isolation, conflicts, changed thresholds and failures. Run `pnpm check:exports` for public surface changes and both affected app builds when bundling crosses workspaces.
