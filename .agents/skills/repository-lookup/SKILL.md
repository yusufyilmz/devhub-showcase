---
name: repository-lookup
description: "Find a catalog entry, exported symbol, document, design rule or
  skill with a bounded cli:lookup query."
---

# Find one repository fact

For a known file, read it directly. For discovery, run the matching lookup from the root with a public keyword. Start with `--limit 1 --max-tokens 1000` and `--package` when the owner is known:

```sh
pnpm --silent cli:lookup "button" --package @shared/ui --limit 1 --max-tokens 1000
```

Read `sources`, `results`, `status` and `hasMore` in the single JSON response. A query checks every supported source. Use the exact export name for symbol matches and confirm the owner against the manifest and source. Pass the result ID as the query to read the full record.

Stop when the evidence is sufficient. For missing matches, partial records or budget errors, follow the [paging workflow](workflows/search-and-stop.md). See the [options](references/commands.md) for filters. Lookup runs locally and reads files without executing the project's code.
