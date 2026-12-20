# Lookup options

Use Node from `.nvmrc` and the repository pnpm version. Run `pnpm --silent cli:lookup "Button"` for one JSON page across symbols, catalogs, capabilities, docs, skills, design and Figma. Search text uses every query word. Export names are case-sensitive.

| Option                  | Meaning                                                                |
| ----------------------- | ---------------------------------------------------------------------- |
| `--root <path>`         | Select a project instead of discovering it from the current directory. |
| `--package <name>`      | Match an exact package.                                                |
| `--audience <value>`    | Filter by UI, SERVER or SHARED.                                        |
| `--limit <number>`      | Return at most this many matches, default 14.                          |
| `--max-tokens <number>` | Limit the whole response, default 4000.                                |
| `--cursor <cursor>`     | Continue with the same query and filters.                              |

For a complete record run `pnpm --silent cli:lookup '<id>'` with a current result or locator ID.
