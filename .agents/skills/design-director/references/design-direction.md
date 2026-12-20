# Design direction for MyDevStudio and PageForge

## When to read

Use the relevant section to plan a product journey, critique a composition or design a page or section. Start with the [requested mode](../SKILL.md#choose-a-mode). Planning ends with the requested plan. A critique returns observations. Apply the [shared work safeguards](figma-review.md#protect-shared-work) before changing any approved work.

## Plan by user task

Identify the audience, intended result and starting point. Use the [product model](../../repo-product-direction/references/product-model.md), linked requirement and existing tasks. V12 supplies content and flow. Approved masters supply visual direction. Check both against the current app before promising functionality.

1. Follow the route into its actual view. Look for sheets, dialogs, embedded sections, permission states and alternate entry points. Search inside relevant Figma frames as well as page titles. Distinguish redirects and handlers from visible screens.
2. Record one row per journey. Include the route or embedded view, code owner and revision, native link or inspected scope, rendered evidence, approval status and related task. Mark each dimension independently. Use **Not verified** for missing access and **Missing** only after inspecting the relevant scope.
3. Choose the smallest next action. Review existing screens. When a coded experience lacks a native design, plan an editable baseline from the actual view. Design a new surface only for a confirmed unmet need. For example, an inline address editor may only need a retry state. Check whether it preserves entered fields before proposing a separate address page.
4. Group by stable category ID and shared dependencies. Separate launch requirements from optional ideas. Give uncertain gaps a decision to resolve before scheduling design. Order the primary journey and recovery paths by what blocks the next step. For each task record audience, scope, exclusions, owner, reusable master or export, expected result, acceptance checks and first unblocked action. Keep plan completion separate from design approval and implementation.

When task writes are requested, check the existing schema, status names and related work first. Update the existing category or link a distinct follow-up both ways. Preserve prior evidence. Include the next mode, widths, locales and **How to test** with unexecuted steps marked **Not run**. Planning alone leaves the queued work untouched.

On resumption, check acceptance, live IDs and dependencies against the [owning plan](../../../../DESIGN.md#active-ui-plans). For staged rollouts, start with shared UI, then sections, then dependent pages. Skip accepted work that still matches. Resume the first open item and continue independent categories when blocked.

## Choose a visual reference

Use one relevant example to explain a decision. Confirm the current [library and master](../../../../DESIGN.md#figma-library) first. These are current examples by purpose. Verify approval separately. A new example cannot establish what a missing proposal looked like.

| Decision | Reference | What to examine |
| --- | --- | --- |
| Make the primary action obvious | Studio Chat at [1280 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=466-10136) and [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=469-11471) | Follow the eye from the mark and question into the composer. Notice how the background recedes, the composer and starters align, and mobile keeps the input reachable as secondary choices stack. |
| Show the effect of an edit | [Site Structure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19060) and [Publishing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19065) | Keep the control rail distinct from the independently themed preview. Tie confirmation and the actual public URL to the confirmed release. |
| Give editorial content a hierarchy | [Projects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3452-13683), [Recent articles](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4661-456729), [About](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3368-38147) and [Team](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3417-12602) | Compare featured work with an index. Preserve deliberate asymmetry, lead image, crop and reading order during polish. |
| Preserve visual quality through a refactor | [Timeline family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1164-16611) and [Timeline set](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=947-18532) | Inspect the shared control’s dates, connector and markers. Check section composition and mobile wrapping separately. |
| Calibrate a reusable section | [Services builder recipes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3221-6017) and [compatibility set](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=262-6256) | Use the recipes for current construction. Check existing overrides against the older set. Preserve both and derive each new family’s breakpoints from its own renderer. |

## Compose one example

For new work, compare two arrangements that change the first decision. A portfolio with one strong case study could lead with the product and contribution. A portfolio built around career progression could lead with the timeline. Choose from the fixture, explain what should draw attention first and identify the next action. For polish, record the existing hierarchy, ordering, alignment, focal point and responsive behavior to preserve.

1. Trace the visible interaction through its consuming view, imported styles, selectors, scoped theme and container queries. Two controls with “theme” in their names can open entirely different experiences. Verify the trigger before assigning ownership.
2. Compose editable content using linked masters, exposed text, swaps and appropriate sizing. Keep page-specific headings, counts and actions outside reusable masters. For image editing, offer a picker or upload with a real preview unless URL entry is required. Inspect the heading, focal content and action together at fit-to-frame and actual size. Test headline breaks, label contrast, image crops, optional content and the final reachable item in scrolling rows.
3. Check the sequence into the next section or screen. Use repetition for comparable items and vary emphasis when one item leads. Check mixed surfaces with decoration disabled. Keep shadows outside media masks and overlays readable over the busiest crop. Reuse semantic effects only where they help identify focus, depth or change.
4. Inspect the actual transitions. Keep manual and AI-assisted editing on the same draft, preserve user input on retry and distinguish a proposal from a confirmed save or publish. Keep static feedback when motion is reduced. Do not animate every streamed token or replay history on mount.
5. Compare matched renders. Name the strongest detail to retain and the highest-impact issue. For authorized changes, correct that issue at its owner and render again. Keep a materially different layout in a separate proposal. A reasoned **Keep** is a valid result.

## Verify a section pilot

Open the relevant [section plan](../../../plans/2026-12-12-ui-sections.md), [section contract](../../../../packages/pageforge/docs/section-contract.md) and [editor and renderer workflow](../../repo-sections/SKILL.md). Establish which layouts, fields and interactions the current schema, editor and renderer support. Distinguish authorable sections, built-in examples, support components and proposed layouts. Check the real story fixture and a mixed page.

Trace frame, background, cover, header, content, layout, footer and action slots where used. Check the actual grid, flex, masonry, tab or disclosure behavior before adding another wrapper. Keep authored content independent of layout and preserve real overrides. For reconciliation, record stable section and instance IDs. Resolve archived dependencies at the owning master, move originals only within scope, then verify replacements, bindings, overrides and a mixed page before expanding.

Use actual breakpoints and widths just above and below them. When appropriate, start with these specimens and extend the [verification matrix](../../../../DESIGN.md#visual-verification-and-checks) for the claim being made.

| Specimen | Inspect |
| --- | --- |
| 1440 px, Light | Focal point, content width, display hierarchy and transition to the next section. |
| 768 px, Dark | Wrapping, gaps, layout changes, contrast and focus visibility. |
| 375 px, Light | Stacking, touch targets, navigation, scroll ends, image crop and missing optional media. |
| Narrow container, alternate brand such as Copper | Long Turkish labels and dates, authored links, localized errors, overflowing text and nearby theme isolation. |

Use actual control dimensions for individual components. Keep the primary Section Templates catalog in Platform Dark with the Platform brand where specified by the plan. Keep Light, alternate themes and responsive QA separate from that default and from a creator’s site choices. Check visual quality and native construction separately using the [family report](figma-review.md#report-one-result-per-family). If either regresses, stop expanding. Keep the original and the useful structural work available for comparison. Report renderer support, tested interaction and mapping status independently.
