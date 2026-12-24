# Documentation

## When to read

Use this index when the owning guide is unclear. For a known Markdown link with a fragment, read the matching heading through its subsections. For an unknown topic, search sections from the repository root:

```sh
pnpm --silent lookup "where code goes" --limit 1 --max-tokens 1000
```

Open the matching source when editing it. For Figma inventory data, use the [record lookup](../DESIGN.md#look-up-a-record).

## Hubs

- [Placement conventions](conventions.md#where-code-goes) for a new file, [workspace ownership](architecture.md#workspace-ownership) for a package move, [enforced boundaries](architecture.md#enforced-workspace-boundaries) for a dependency change.
- [Feature availability](features.md#availability) for product claims, [Studio guides](dev-studio/README.md) for implementation details.
- [Focused tests](testing.md#focused-runs), [CI jobs](testing.md#parallel-ci-jobs), [deployments](deployments.md), [logging and monitoring](observability.md).
- [Evidence records](evidence/README.md) for dated rollout and handoff notes.
- [Reference records](reference/README.md) for ownership and access decisions, [design registers](designs/README.md) for UI plans.
- [Design and Figma](../DESIGN.md#figma-library), [Trello integration](../packages/trello/README.md).

## App guides

- [Mystudio](dev-studio/README.md) covers Studio, portfolios and PageForge.
- [Local database commands](../README.md#local-database-commands) selects the Supabase project for each app.

## Features

The Studio index groups [accounts and editing](dev-studio/README.md#accounts-and-editing), [sections and CV](dev-studio/README.md#sections-and-cv), and [premium, billing and assistants](dev-studio/README.md#premium-billing-and-assistants).

## Current Studio workflows

The [manual testing guide](testing/manual-testing.md#contents) holds one checklist per feature. Read the [shared prerequisites](testing/manual-testing.md#before-you-start) and the target feature. For example, this prints the complete localization checklist, including its evidence and nested headings:

```sh
awk -v topic='i18n' '/^## / { if (show) exit; show = ($0 == "## " topic) } show' docs/testing/manual-testing.md
```

For another feature, substitute its heading, such as `onboarding`, `job-hunter` or `scheduled-publication`. Find matching headings with `rg -n '^## .*publication' docs/testing/manual-testing.md`. When authoring a checklist, also read the [template](testing/manual-testing.md#template).

## Reference

| Task | Start here |
| --- | --- |
| Install UI or customize a control | [UI guide](../public-packages/ui/README.md) · [Styles and themes](../public-packages/ui/docs/styling.md) · [Component index](../.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) |
| Design a screen or check an effect | [Design rules](../DESIGN.md) · [Figma library](../DESIGN.md#figma-library) · [Storybook and Code Connect](../public-packages/ui/docs/storybook.md) |
| Arrange a page | [Move sections and combine columns](../packages/pageforge/README.md#arrange-sections-in-page-builder) · [Full-width hero](../packages/pageforge/README.md#build-a-full-width-hero) · [Desktop and phone checks](testing/manual-testing.md#pageforge-grouped-layout) |
| Change a section | [PageForge guide](../packages/pageforge/README.md#section-builder-reference) · [Section contract](../packages/pageforge/docs/section-contract.md) · [Family inventory](../packages/pageforge/docs/section-builder-inventory.md) |
| Connect an app to shared services | [Shared packages in Mystudio](reference/shared-packages.md) |
| Review server access and publishing | [PageForge release boundaries](reference/pageforge-release-boundaries.md) · [Historical portfolio RLS review](reference/portfolio-table-rls-review.md) |

Keep package setup and implementation guides beside their code. Use `docs/reference` for decisions spanning apps and packages. [DESIGN.md](../DESIGN.md#ui-review) covers design reviews. The UI package owns the [Figma family register](../public-packages/ui/docs/figma/ui-migration-register.csv).
