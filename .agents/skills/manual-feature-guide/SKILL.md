---
name: manual-feature-guide
description: "Write or update a feature’s manual testing checklist, its contents
  and index entries, and the related Notion How to test steps."
disable-model-invocation: true
---

# Write the manual feature section

Someone who did not build the feature should be able to test it from its section in `docs/testing/manual-testing.md` alone. Read the [manual review contract](references/manual-feature-review.md) first. It sets what each section and step must contain and how to record evidence.

The guide is over 5,000 lines, so do not read it whole. Find headings with `rg -n '^## ' docs/testing/manual-testing.md` and print one section, here `onboarding`:

```sh
awk -v topic='onboarding' '/^## / { if (show) exit; show = ($0 == "## " topic) } show' docs/testing/manual-testing.md
```

## Steps

1. **Read the diff.** List the routes, controls, permissions and saved data it changes. Take URLs from `apps/my-dev-studio/src/app` and control names from the component or its `en` messages. Never guess either.
2. **Find the section.** Search for the feature name, route and controls. Update a section that already covers it. Otherwise copy the [template](../../../docs/testing/manual-testing.md#template) to a new `## short-kebab-name` heading. Link the [shared prerequisites](../../../docs/testing/manual-testing.md#before-you-start) instead of repeating them.
3. **Write the steps.** Put the main task first, then the contract's access, persistence and failure checks that the change can affect. Add empty and long content, phone width, keyboard, and light and dark themes for UI changes.
4. **Reset old results.** When a change alters a step, set its result back to **Not run**. The old result describes the old behavior.
5. **Link the section** under `## Contents` and in the **Feature guides** table under `## index`.
6. **Update Notion** for a roadmap task, as the contract describes.
7. **Check** with `pnpm check:docs` and `pnpm check:links`.

Each step has one action and a result the tester can see:

| Example | Action | Expected result |
| --- | --- | --- |
| Vague | Test saving. | It works. |
| Testable | Change **Headline**, click **Save draft**, then reload. | The new headline is still there. The public page shows the old one. |

Finish with the section link, the steps you ran and the steps that remain.
