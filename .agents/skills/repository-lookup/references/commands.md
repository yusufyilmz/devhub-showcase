# Lookup options

Use Node from `.nvmrc` and the repository pnpm version. Run `pnpm --silent exec devtools lookup "Button"` for one JSON page across symbols, catalogs, capabilities, docs, skills, design and Figma. Search text uses every query word. Export names are case-sensitive.

| Option                  | Meaning                                                                |
| ----------------------- | ---------------------------------------------------------------------- |
| `--root <path>`         | Select a project instead of discovering it from the current directory. |
| `--package <name>`      | Match an exact package.                                                |
| `--audience <value>`    | Filter by UI, SERVER or SHARED.                                        |
| `--limit <number>`      | Return at most this many matches, default 14.                          |
| `--max-tokens <number>` | Limit the whole response, default 4000.                                |
| `--cursor <cursor>`     | Continue with the same query and filters.                              |

For a complete record run `pnpm --silent exec devtools lookup '<id>'` with a current result or locator ID.

## Symbol usage

Each symbol match carries a `usage` object. A search page returns a compact form to save tokens. Pass the result ID as the query for the full form.

| Field | Search page | Result ID |
| --- | --- | --- |
| `usedIn` | `count` of importing files outside the symbol's folder and their `owners` (workspaces) | Adds the first 25 `files` |
| `stories`, `figma` | Storybook and Figma Code Connect files beside the symbol | Adds `storyNames` and `figmaLinks` |
| `catalogs` | `CATALOG.md` files that mention it | Same |
| `docs`, `skills`, `tests` | Counts under `counts` | Paths, up to 25. Docs and skills that name it in code or headings come first |
| `props` | Not shown | Props read from `<Name>Props`: `own` as `name?: type`, and `from` for referenced types |
| `hints` | What looks missing, such as no story, no Code Connect file, no test, unused, unlisted or only mentioned in passing | Same |

Evidence records and plans are skipped. Usage is left out when a query matches more than 20 symbols.
