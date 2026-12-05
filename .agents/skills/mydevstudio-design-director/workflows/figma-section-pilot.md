# Native Figma section pilot

Use [the quality loop](design-quality-loop.md), [the mandatory ten-step workflow](ten-step-figma-workflow.md), and (for previously started work) [section reconciliation](section-reconciliation.md), plus this source-driven coverage matrix. Work on one section family at a time; **Timeline** is the intended next pilot when requested. Preserve the completed **Services** reference unchanged.

## Phase 0 — Establish the source and safeguards

1. Verify native Figma MCP connectivity, edit authorization and tool/credit implications. Load official skills before mutations; do not trigger Figma AI/Make or image generation without authorization.
2. Inspect the target section's current renderer, layout/mode list, props/schema, supported content and actual Storybook fixtures. Do not guess its layouts from the Services family.
3. Inspect the finished [Services review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086) and [Services master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=262-6256): note hierarchy, native properties, true Card/Button instances, variables and specimen organization. Preserve nodes in place.
4. Record source changes since historical checkout `d145d187`; the original Services pilot's historical source is _context_, not proof of the current code.

## Phase 1 — Concept

1. Name the content task and key scanning/interaction requirement.
2. Explore **two different composition ideas in text**, then select one consistent with the site's design identity.
3. Define the exact requested layout/mode inventory; the number need not equal Services' six.

## Phase 2 — Build one representative native specimen

1. Audit existing Figma variables, text styles and components. Reuse shared instances, fonts, colors and motion semantics.
2. Create the first composition at **1440 px** if appropriate, with real Storybook fixture content and useful metadata; capture visual evidence before multiplying variants.
3. Verify that every important text override and optional link is real and that nested Card/Button instances remain bound to masters.
4. Keep library construction separate from the review specimens, in the file's existing organization. No flattened compositions.

## Phase 3 — Expand and stress-test

Use Services' historical matrix as a **default**, adapting it to the new section's actual needs:

| Viewport | Mode / content | Primary concern |
| --- | --- | --- |
| 1440 px | Page Default Light | Hierarchy, content width and chosen layout |
| 768 px | Page Default Dark | Wrapping, auto layout, semantic contrast |
| 375 px | Page Default Light | Stacking, focus/touch target and clipping |
| 375 px | Copper Light, long Turkish copy, authored link | Localization, alternate palette, variable and property bindings |

Include empty/description-only/error/interaction specimens only when meaningful to the source component and scope. Check current renderer breakpoint semantics instead of claiming the Services historical **700 px** collapse applies to Timeline. Where browser verification is available, test keyboard, tab selection, disclosure, carousel scrolling and reduced motion in the React renderer; Figma alone doesn't prove those behaviors.

## Phase 4 — Critique, repair, handoff

Apply [the creative and structural review tracks](../references/design-review-rubric.md), inspect each final variant at actual scale, fix red blockers, and run a post-fix check. Report:

- Native review frame and master links with real node IDs
- Current source path, exported renderer, fixtures/stories and supported layouts
- What was created versus reused, properties, variables, component identities
- Actual widths, themes, locales, content/states and behavior checks
- Figma versus React discrepancies, and what was not verified
- Code Connect status: verified, pending or out of scope
- Confirmation Services was left intact

Stop when this single family's accepted scope passes. Don't use remaining credits on expanding the rest of the library automatically.

## Required visual completion gate

Before certifying a native section pilot, run [the premium finishing pass](premium-finishing-pass.md). If an earlier design has been favorably reviewed, preserve its composition and compare matched before/after screenshots. Check backgrounds, shadows/elevation, typography, state treatments and meaningful motion even when the implementation uses already-linked primitives. **Do not declare completion based on variant count or parity alone**; a visually weaker new version remains `FIX`.
