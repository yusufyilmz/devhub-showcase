# MyDevStudio Design Director — installation and usage

This folder is the **complete Claude Code/Codex skill**. Its original MyDevStudio ten-step procedures are inspired by Figma Community techniques, but they are **not copies** of the original third-party skills or a replacement for official Figma MCP capabilities.

## Install or update in the devhub-showcase repository

Download `mydevstudio-design-director-v5.zip` and run the following command **from your repository root**:

```bash
cd /Users/yusufyilmaz/code/freelance/projects/devhub-showcase
unzip -o ~/Downloads/mydevstudio-design-director-v5.zip -d .
```

The archive contains just one top-level directory, `.agents/`. Nothing will be placed in the repository root except the already-existing `.agents/` hierarchy. Files go to `.agents/skills/mydevstudio-design-director/`. Existing matching files in that skill directory will be updated; unrelated project files will not be touched. If you have local changes to this skill, back it up before extracting. **On macOS, `.agents` is a hidden directory**, so use the terminal or `Cmd + Shift + .` in Finder to see it.

The repository's `.claude/skills` symlink already points to `.agents/skills`, so do **not** make a second copy under `.claude`.

## Files

- [SKILL.md](SKILL.md) — entry point, triggering and mandatory workflow routing.
- [Ten-step workflow](workflows/ten-step-figma-workflow.md) — operational design steps.
- [Premium finishing pass](workflows/premium-finishing-pass.md) — **mandatory composition-preserving style, interaction, motion and non-regression gate**, built from review feedback.
- [Section reconciliation](workflows/section-reconciliation.md) — continue already-started Figma families without recreating successful work.
- [Claude start prompt](workflows/start.md) — ready-to-paste first task; **optional** because the skill already routes relevant work.
- [Evaluation scenarios](references/evaluation.md) — acceptance criteria for validating agent quality; not a runtime dependency.
- [Figma native-agent edition](references/figma-native-agent.md) — optional standalone text for Figma's own AI agent, **not required for Claude Code**.
- [Figma craftsmanship](references/figma-craftsmanship.md), [library map](references/figma-library-map.md), and [review rubric](references/design-review-rubric.md) — reusable instructions and evidence standards.

## Validate

```bash
pnpm cli:skills validate
pnpm check:skills
pnpm check:docs
```

These commands must run in your own repository checkout. This archive was statically checked for internal Markdown links, zip integrity, and intended placement; actual Figma or Claude execution must be verified separately.

## First task

Ask Claude Code to use `mydevstudio-design-director`, follow [the reconciliation workflow](workflows/section-reconciliation.md) first, and then [the ten-step workflow](workflows/ten-step-figma-workflow.md). Inspect the completed Services pilot and existing section masters before beginning Timeline or any incomplete family. **Preserve the Sonnet composition direction and complete the finishing touches rather than replacing it with a plain structurally perfect design.** Don't spend AI/Make/image credits without approval.

## Continuation plan

For the active section-library rollout, use the [Figma library reconciliation and completion plan](../../plans/2026-12-05-figma-library-reconciliation.md). The current starting point is the native [Timeline masters node 306:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770), not a new Services or Timeline scratch design.

## v5 change from v4

The main change is **composition lock → premium finishing → native component integration → side-by-side non-regression check**. It is now forbidden to mark a newer section `Verified` merely because its variants, bindings, and source parity pass when the screenshot visibly regresses against an approved earlier design. Sonnet Projects/Blog and About/Team are the preferred _creative_ direction; Timeline's earlier review is its family-specific visual reference. No extra Figma Community skill installs are required for these adapted procedures.

This ZIP is intentionally **skill-only**: it updates `.agents/skills/mydevstudio-design-director/` and does not overwrite your ongoing `.agents/plans/2026-12-05-figma-library-reconciliation.md` or other repo files.
