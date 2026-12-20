---
name: repo-setup
description: "Set up the MyDevStudio workspace, select checks or diagnose build and CI failures."
---

# MyDevStudio setup and verification

Use the [workspace map](references/workspace.md) to identify the owner and the [verification workflow](references/workflow.md) to select checks. From the repository root, `node .agents/skills/repo-setup/scripts/check-workspace.mjs` checks the documented workspace entry points and root scripts.

For implementation, choose the [development workflow by task](../repo-development/SKILL.md#decision-map). Read [service boundaries](references/services.md) for shared backend changes. For UI work, start with [shared UI](../repo-ui/SKILL.md) in `packages/ui` and shared tokens in `packages/ui/src/styles`. Use the [design system](../../../DESIGN.md) and the [app and package skill map](../../../AGENTS.md#package-and-app-skills).

Change public exports in the owning package and update callers together. Edit catalog guidance in `catalog.guide.md`; regenerate and check catalog output when its inputs change.
