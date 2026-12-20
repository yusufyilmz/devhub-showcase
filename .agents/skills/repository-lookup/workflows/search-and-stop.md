# Search, then stop

1. Read the source counts and matching records. Multiple symbol owners need verification against the public exports.
2. When `preview` is true, use `pnpm --silent cli:lookup '<id>'` to read the full record. If `hasMore` is true, repeat the query with `--cursor '<cursor>'` only if more results are needed.
3. For exit 3, simplify the terms once. For exit 4, increase `--max-tokens` or use the locator ID. A very small budget can leave stdout empty.
4. For exit 1, check command syntax. For exit 2, check filters, paths and artifacts. Repeat the query after edits invalidate a cursor or ID.
5. Verify the source before editing it. Stop once answered.
