---
name: repository-lookup
description: "Find a catalog entry, exported symbol, document, design rule or
  skill with a bounded pnpm lookup."
---

# Find one repository fact

For a known file, read it directly. For discovery, run the matching lookup from the root with a public keyword. Start with `--limit 1 --max-tokens 1000` and `--package` when the owner is known:

```sh
pnpm --silent lookup catalog "button" --package @shared/ui --limit 1 --max-tokens 1000
```

Text queries match every word. `symbol` takes an exact case-sensitive name. Inspect `status`, `results` and `hasMore`. Stop once answered. For an import, confirm the owner with `lookup symbol` and inspect the manifest and target source. Keep every plausible owner visible until resolved.

For exit 3, simplify the query once. For incomplete results, a cursor or a budget error, follow the [paging workflow](workflows/search-and-stop.md). If skill search reports `unsafe_path` for the editor symlink, run `rg -n --glob SKILL.md "<keyword>" .agents/skills`. If dependencies are missing, report that and read the specific source directly.

See the [command table](references/commands.md) for other lookup modes. The CLI is local and read-only. Its `cl100k_base` counts measure returned text; billing depends on the host.
