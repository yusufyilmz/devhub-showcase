@AGENTS.md

## Claude Code

- [AGENTS.md](AGENTS.md) is authoritative. Read its applicable sections and any scoped `AGENTS.md` before editing, and its verification gates before running checks. Preserve unrelated work and keep security checks in place.
- Start discovery with bounded repository lookup using `--limit 1 --max-tokens 1000`. Use `pnpm --silent cli:lookup <ExportName>` to confirm declared exports. Give `bounded-code-explorer` a focused question and the relevant lookup results.
- Use `/repo-development` for Studio and shared package changes, `/repo-ui` for UI work and browser review, and `/design-director` for design and Figma work. Open `/repo-architecture`, `/repo-workflow` or `/repo-pr` as needed.
