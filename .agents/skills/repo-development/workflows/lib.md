# Services, persistence and rate limits

Work in `packages/lib/src`. Inspect the service’s public import in `packages/lib/package.json` before following it to the implementation.

1. Put domain behavior in `services`, transactions and persistence in `repositories`, database clients in `db` and Redis clients in `cache`. Inject validated configuration and caller identity from the app. Use relative imports internally and declared service subpaths from callers. Use `@shared/types/supabase` for database contracts.
2. Preserve caller-scoped clients, owner filters, atomic writes and revision conflicts. Public reads use published snapshots. A private save cannot implicitly publish. Test cross-owner denial, stale revisions and empty or missing records with the app binding.
3. For `@shared/lib/services/rate-limits`, trace `services/rate-limiter/limits.ts` to the actual helper. Keep visitor, account and global buckets independent. Derive keys on the server. Preserve atomic increment and expiry, prefixes, TTLs and refusal on provider failure. Check whether the caller expects a boolean or an exception. Verify limits against current source, including the fallback for invalid `CV_IMPORT_DAILY_LIMIT`.
4. Run affected service, repository and adapter tests. For counters, cover the boundary, expiry and provider failure. Check public exports when changing an API and run affected builds when bundling crosses workspaces. Record RLS or schema behavior tested locally separately from hosted database verification.
