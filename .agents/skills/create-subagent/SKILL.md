---
name: create-subagent
description: "Create or revise Claude Code project agents in .agents/agents. Use when asked for a new subagent, a read-only reviewer or a delegated implementer, or to change an agent's tools, scope or trigger."
---

# Create a scoped project agent

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

Choose a subagent when a bounded task benefits from its own context, fewer tools or parallel work. Put guidance that the main session should follow in a skill. Do a one-time action directly.

1. Read the existing definitions in `.agents/agents`. Extend one if its mission already fits. Claude Code finds them through the `.claude/agents` link.
2. Define one mission, the paths it covers, what it must not do and the evidence it returns. See the [agent format](references/claude-agent-format.md).
3. Scaffold from the repository root. Existing files are never overwritten.

   ```sh
   node .agents/skills/create-subagent/scripts/scaffold-agent.mjs <name> \
     --description "<what it does and when to use it>" --mission "<outcome>" \
     --scope "<one repo path>" --mode review
   ```

   `review` grants Read, Grep and Glob. Use `--mode implementation` only when edits and shell commands are authorized.

4. Tailor the generated file. Replace general steps with the files, risks, checks and report fields for this mission.
5. If the repository generates `AGENTS.md`, run `pnpm exec devtools generate agents` so the root guide lists the new agent.
6. Run `pnpm exec devtools check skills` and `pnpm exec devtools check docs`. Then [review its behavior](workflows/create-and-review.md).

Tool access is not permission to merge, deploy, change production data or approve work. Those need an explicit request from the user.
