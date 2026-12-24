---
name: repository-lookup
description: "Use when you need to find where something lives in this repository: a component, export, package owner, document, design rule or skill. Runs a small lookup query instead of broad searches or reading whole catalogs."
---

# Find one repository fact

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

For a known file, read it directly. For discovery, run `devtools lookup` (from `@mystudio/devtools`) at the root with a public keyword. Start with `--limit 1 --max-tokens 1000` and `--package` when the owner is known:

```sh
pnpm --silent exec devtools lookup "button" --package <package-name> --limit 1 --max-tokens 1000
```

Read `sources`, `results`, `status` and `hasMore` in the single JSON response. A query checks every supported source. Use the exact export name for symbol matches and confirm the owner against the manifest and source. Symbol matches include a compact `usage` with importer counts, stories, Code Connect files, catalogs and `hints` for gaps. Pass the result ID as the query for importer paths, props, story names, Figma links and the docs and skills that mention it.

Stop when the evidence is sufficient. For missing matches, partial records or budget errors, follow the [paging workflow](workflows/search-and-stop.md). See the [options](references/commands.md) for filters. Lookup runs locally and reads files without executing the project's code.
