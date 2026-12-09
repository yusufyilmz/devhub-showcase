# Documentation

## When to read

Use this index when the owning guide is unclear. For a known Markdown link with a fragment, read the matching heading through its subsections. For an unknown topic, search sections from the repository root:

```sh
pnpm --silent lookup docs "where code goes" --limit 1 --max-tokens 1000
```

Open the matching source when editing it. For Figma inventory data, use the [record lookup](designs/figma-ledgers.md#look-up-a-record).

## Hubs

- [Placement conventions](conventions.md#where-code-goes) for a new file, [workspace ownership](architecture.md#workspace-ownership) for a package move, [enforced boundaries](architecture.md#enforced-workspace-boundaries) for a dependency change.
- [Feature availability](features.md#availability) for product claims, [Studio guides](dev-studio/README.md) for implementation details.
- [Focused tests](testing.md#focused-runs), [CI jobs](testing.md#parallel-ci-jobs), [deployments](deployments.md), [logging and monitoring](observability.md).
- [Design and Figma](designs/README.md), [Trello integration](trello/README.md).

## App guides

- [MyDevStudio](dev-studio/README.md) covers Studio, portfolios and PageForge.
- [Mezatonline](../apps/mezatonline/docs/README.md) covers marketplace development, architecture and tests.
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

[Shared package reuse](reference/shared-packages.md) · [Tailwind](reference/tailwind.md) · [PageForge section migration](reference/pageforge-section-migration.md) · [historical portfolio RLS review](reference/portfolio-table-rls-review.md).
