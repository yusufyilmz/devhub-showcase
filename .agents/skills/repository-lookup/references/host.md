# repository-lookup in this repository

- `pnpm --silent lookup` is the root script for `devtools lookup`, for example `pnpm --silent lookup "button" --package @mystudio/ui --limit 1 --max-tokens 1000`.
- If lookup cannot start, check the [workspace map](../../repo-architecture/references/workspace.md). Never pass CV text in a query.
