# Native Figma section pilot

Use this source-driven coverage matrix for a new section or substantial section redesign in `design` mode. Existing small improvements use [polish mode](execution-modes.md#polish-bounded-improvement). Reconcile previously started work using [section reconciliation](section-reconciliation.md). Preserve the completed Services reference.

1. Verify native tools, permissions and credit implications. Follow the [baseline and dependency gate](execution-modes.md#baseline-and-dependency-gate). Inspect the current renderer, layout/mode list, props/schema, supported content and actual Storybook fixtures. Historical commit `d145d187` is context, not proof.
2. Inspect applicable art-direction and craft examples from the [library map](../references/figma-library-map.md), particularly [Services review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086) and [Services master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=262-6256); preserve them. Do not assume their six layouts or historical 700px collapse apply elsewhere.
3. Use [the ten-step workflow](ten-step-figma-workflow.md) to choose a concept for new work or lock an approved composition, reuse native styles/variables/components, and build one representative specimen. Verify actual overrides and nested master links. Apply [premium finishing](premium-finishing-pass.md) before scaling.
4. Extend only the requested layouts and relevant states. Use this default section matrix when applicable, adapting to real renderer/container widths:

| Viewport | Mode / content | Primary concern |
| --- | --- | --- |
| 1440 px | Page Default Light | Hierarchy, content width and chosen layout |
| 768 px | Page Default Dark | Wrapping, auto layout, semantic contrast |
| 375 px | Page Default Light | Stacking, focus/touch target and clipping |
| 375 px | Copper Light, long Turkish copy, authored link | Localization, alternate palette, variable and property bindings |

Include missing media, optional links, empty/partial/error or interactive states only when source-supported or explicitly proposed. Test runtime keyboard, disclosure, carousel, scrolling and reduced-motion behavior in React/Storybook only when accessible; Figma does not prove behavior.

1. Use [the rubric](../references/design-review-rubric.md) to inspect visual non-regression and native construction separately. Report real node URLs, current source symbol/story, states and actual dimensions/themes, created/reused assets and dependencies, verified overrides/bindings, source drift, Code Connect status and remaining gaps. No automatic expansion to another family.
