# Design: topic blocks for AGENTS.md and DESIGN.md

**Status:** Approved by the owner on 2026-12-22. Phase 1 follows the [plan](2026-12-22-guide-topic-blocks.md).

## Intent

MyStudio and Mezatonline use the same library and tooling. Their guides should share what the library and tools know, while each repo keeps its own text. Today `AGENTS.md` is one generated chunk and `DESIGN.md` is written by hand in both repos.

## Goals

- Each generated topic sits in its own marked block with a stable ID.
- Text outside blocks belongs to the repo and is never changed.
- Both repos get the same behavior from `@mystudio/devtools`.
- Existing heading links keep working.

## Not goals

- Generating a whole `DESIGN.md`.
- Merging the two products' design direction, colors or fonts.
- Moving skills into a plugin. That is separate work.

## Approaches considered

| Approach | Trade-off |
| --- | --- |
| A. Generate whole files | Least drift. Needs about 2,100 lines of `DESIGN.md` reorganized first |
| **B. Generate marked blocks** (chosen) | Small change, links keep working. Hand text can still contradict a block |
| C. Generate token values only | Smallest. Shared rules still drift |

The owner chose B with one block per topic.

## Block rules

```md
<!-- mystudio:agents.md:begin id=hard-constraints -->
## Hard Constraints

…
<!-- mystudio:agents.md:end id=hard-constraints -->
```

- The file part of the marker is `agents.md` or `design.md`. The `mystudio:` prefix is the same in every repo.
- A block holds its heading and content. The generator owns it, and `check` reports any hand edit.
- Text before, between and after blocks is preserved byte for byte.
- A missing block is added again in its usual position: after the nearest earlier topic that exists, otherwise before the first block.
- To drop a topic, list its ID in `skipTopics` in the rules file. Its block is removed. An unknown ID stops the run.
- A duplicate, unclosed, nested or unknown block stops the run without writing.
- Blocks from other tools (Turborepo, Storybook, Next.js) are left alone.

## Phase 1: AGENTS.md

Change `public-packages/devtools/agents/`. Content sources stay the same: `.agents/rules.yaml` and repository metadata.

Topic IDs, in order: `overview` (includes the title), `toolchains`, `session-start`, `quick-start`, `commands`, `hard-constraints`, `skill-map`, `conventions`, `verification`, `topic-docs`.

- **Conversion:** a file with the current generated header has everything up to `<!-- END:generated-agents -->` replaced by blocks. Text after the marker is kept. No flag is needed.
- **Hand-written files:** still require `--adopt`, as today.
- **Older tool versions:** they see a converted file as hand-written and refuse to write it.
- **Unchanged:** `--check`, `--dry-run`, exit codes and the protection against edits during a run.

### Done when

- Tests cover conversion, preserved text, a deleted block, a skipped topic and each broken marker case.
- `pnpm generate:agents-md` converts this repo, and `check:agents`, `check:docs` and `check:links` pass.
- The devtools README describes the markers and `skipTopics`, and a changeset is included.
- Mezatonline converts cleanly in a dry run. It changes only after a devtools release.

## Phase 2: DESIGN.md

### Values (approved, built first)

- `devtools design` fills the `colors`, `spacing` and `rounded` blocks in the YAML header. `devtools check-design` reports drift.
- Values come from the CSS. The command compiles the entry file and reads computed values per theme, as the theme tests do.
- Names are the CSS names. A theme adds a suffix, such as `background-studio`. Figma variable names now follow the same code names.
- `repo-cli.json` holds the CSS entry, themes and token lists.
- Markers are YAML comments, such as `# mystudio:design.md:begin id=colors`.
- Typography stays hand-written: its styles are combinations with no matching CSS token.

### Later

- Shared topics (theming, shadows, components, accessibility) are written once and shipped in `@mystudio/ui`.
- Which existing sections move into the shared text, and where the December handoff history goes, are still open.

## Left to the builder

Function names, file layout inside `agents/` and error message wording.
