# Search, then stop

1. Read the source counts and matching records. Multiple symbol owners need verification against the public exports.
2. When `preview` is true, use `pnpm --silent lookup '<id>'` to read the full record. If `hasMore` is true, repeat the query with `--cursor '<cursor>'` only if more results are needed.
3. For exit 3, simplify the terms once. For exit 4, increase `--max-tokens` or use the locator ID. Empty stdout at this exit code means the budget was insufficient. It cannot establish absence.
4. For exit 1, check command syntax. For exit 2, check filters, paths and artifacts. Repeat the query after edits invalidate a cursor or ID.
5. Verify the source before editing it. Stop once answered.

If dependencies prevent lookup from starting, report that limitation. Check the [workspace map](../../repo-architecture/references/workspace.md), owning manifest and catalog directly, then search within that owner if needed. Keep queries to public symbols and feature names. Never pass tokens, private content or CV text.
