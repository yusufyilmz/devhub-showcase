---
name: mydevstudio-development
description: "Set up the workspace, choose package boundaries and checks, or
  diagnose build and CI failures."
---

# MyDevStudio development

Use the [workspace map](references/workspace.md) to identify the owner and the [verification workflow](references/workflow.md) to select checks. From the repository root, `node .agents/skills/mydevstudio-development/scripts/check-workspace.mjs` checks the documented workspace entry points and root scripts.

Read [service boundaries](references/services.md) for shared backend changes. For UI work, start with [shared UI](../developing-ui-package/SKILL.md) in `packages/ui` and shared tokens in `packages/theme`. Use the [design system](../../../DESIGN.md) and the [app and package skill map](../../../AGENTS.md#package-and-app-skills).

Change public exports in the owning package and update callers together. Edit catalog guidance in `catalog.template.md`; regenerate and check catalog output when its inputs change.
