# MyDevStudio Design Director

The canonical skill belongs in `.agents/skills/mydevstudio-design-director/`. It is a project-specific design workflow for Claude Code/Codex. It complements the official Figma MCP and Storybook skills; it does not install or impersonate them.

The same skill serves MyDevStudio, PageForge and Mezatonline. Resolve the product first and retain its own behavior, content and app boundaries while reusing compatible shared UI and sections. Mezatonline work uses the [marketplace profile](references/mezatonline.md).

## Install or review the updated bundle

The ZIP contains a single `mydevstudio-design-director/` folder. Extract to a temporary directory, compare against your local skill, and merge intentionally so uncommitted changes are not overwritten. Do not duplicate the skill under `.claude/skills` or `.cursor/skills` if those are already linked to `.agents/skills`.

```sh
cd /Users/yusufyilmaz/code/freelance/projects/devhub-showcase
tmp_dir=$(mktemp -d)
unzip ~/Downloads/skill.zip -d "$tmp_dir"
diff -ru .agents/skills/mydevstudio-design-director "$tmp_dir/mydevstudio-design-director" || true
```

After reviewing the diff, merge the approved files into the canonical directory. The archive is skill-only; it does not contain project plans, source code, credentials or other skills.

## Choose an execution mode

| Mode | Example |
| --- | --- |
| Plan | Categorize Mezatonline routes and create category review and missing-design tasks. |
| Review | Review these Figma components, no edits. |
| Organize | Relocate an existing master and preserve its linked instances and prototypes. |
| Polish | Review Studio & editor and improve styles only where useful. |
| Design | Create a new reusable Board template or redesign an approved screen as a separate proposal. |

For continuation, use the [start prompt](workflows/start.md) to select the relevant plan and family evidence. The [master UI audit](../../../docs/designs/ui-token-effect-audit.md#active-ui-plans) links the five current plans. The [Figma UI Ready log](../../../docs/designs/figma-ui-ready.md) records verified handoffs. The skill defaults to the narrowest authorized mode. A design that already works can receive Keep unchanged. A recoverable baseline is required for substantial edits, and shared-master changes must account for consumers before mutation. The full ten-step workflow applies to substantial design work, not every review or minor polish.

## Files

- [SKILL.md](SKILL.md): entry point and rules.
- [Mezatonline profile](references/mezatonline.md): product sources, marketplace states, reuse and app boundaries.
- [App design planning](workflows/app-design-planning.md): evidence register, category tasks, confirmed gaps and incremental handoff.
- [Execution modes](workflows/execution-modes.md): scope, safety, coverage and evidence.
- [Component and variant review](workflows/component-review.md) covers canonical masters, design tokens, source parity, Code Connect and severity-based findings.
- [Page art direction](workflows/page-art-direction.md) explains the approved Studio Chat reference and how to create or update an editable page.
- [Ten-step workflow](workflows/ten-step-figma-workflow.md): full creation/reconciliation procedure.
- [Premium finishing](workflows/premium-finishing-pass.md): composition lock and non-regression.
- [Section reconciliation](workflows/section-reconciliation.md): preserve and continue existing section families.
- [Quality loop](workflows/design-quality-loop.md) and [section pilot](workflows/figma-section-pilot.md): targeted supporting procedures.
- [Storybook integration](references/storybook-integration.md): official skills and runtime evidence; do not fork `/ui-review`.
- [Figma craftsmanship](references/figma-craftsmanship.md), [library map](references/figma-library-map.md), [review rubric](references/design-review-rubric.md): reusable standards and project references.
- [Evaluation scenarios](references/evaluation.md): behavior tests, not evidence that they ran.
- [Native-agent edition](references/figma-native-agent.md): optional text for the Figma-native agent.
- [Start prompt](workflows/start.md) resumes a design batch.

## Validate in the repository

```sh
pnpm cli:skills validate
pnpm check:skills
pnpm check:docs
pnpm check:links --no-external
```

These checks must run in the actual checkout; they do not prove visual quality or agent behavior. Test representative [evaluation scenarios](references/evaluation.md) against the connected Figma/Storybook runtime before declaring the workflow proven.
