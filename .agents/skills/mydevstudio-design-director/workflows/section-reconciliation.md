# Section library reconciliation — resume instead of rebuilding

Use this **before** the [ten-step workflow](ten-step-figma-workflow.md) when completing the native Figma section rollout. The original source plan at the user's local `Documents/Codex/2026-12-05/.../outputs/` may be unavailable to the agent. If it is available, read and merge it into the current scope; otherwise clearly identify it as unverified. Never infer contents from the path alone.

## One-time library inventory (read-only)

1. Inspect the present code checkout and record branch/commit. Read `packages/config` section registry, `packages/ui/src/sections`, the current renderer layouts and fixtures. Count **authorable families**, not directories including infrastructure.
2. Inspect [the Figma library map](../references/figma-library-map.md) and current Figma file. Compare shared foundations, linked code components, masters, review frames and proposal frames. Preserve the existing Header/Footer, shadcn primitives/components, typography, icons and custom UI. Do not copy any third-party token collection over MyDevStudio's existing one.
3. Build a tracked table with **one row per current authorable family**. Minimum columns: `section ID | React path/commit | renderer layouts | fixture/story | Figma master ID | review ID | proposal IDs | bindings/instances | theme+viewport coverage | Code Connect | status | next smallest fix`.
4. Status definitions: `Verified` = evidence-backed native master and required specimens; `Improve` = useful but flawed; `Partial` = missing modes/states/evidence; `Missing` = no meaningful artifact; `Proposal` = alternative design not shipped; `Blocked` = missing prerequisite/tool/permissions.
5. **Do not bulk-edit** during inventory. The user asked to reuse and improve existing work, not to reset progress. Capture a **visual-baseline node** for each family alongside the native master. Prior good compositions are not automatically replaced by technically newer masters.

## Family order and reuse policy

1. **Core collections:** Re-check completed Services (don't edit without a demonstrated defect), then Timeline, Gallery Grid and FAQ. Continue additional core families discovered in current registry.
2. **Identity/editorial:** Validate existing Heading, Text, Legal Text and Table of Contents masters; then fill empty/partial About Hero, About, Hero, Profile, Team and Quickstart. Use older About/Team proposals only when the design translates to current props and layouts.
3. **Media/editorial:** Verify Showcase review/masters, then Video, YouTube, Instagram, Pinterest, Blog Page, Posts Grid, Clients, Awards and other currently authorable media families. Distinguish missing media, invalid URLs, lightboxes, gallery fallbacks and iframe states.
4. **Remaining registry families:** Group by shared infrastructure (Projects, Experience, Pricing, Stats, Commerce, Property, Calendars, etc.) and follow dependency order, preserving current Figma and code artifacts.

For art direction, consider the user-preferred Sonnet [Projects/Blog (284:8128)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) and [About/Team (284:7881)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881) proposals. Their compositions are a creative baseline, **not** verified shipped fixtures or token-complete designs. For Timeline, [earlier review (187:1324)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324) has better visual balance than the later plain-rail specimens at [306:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770): retain current component wiring, but do not continue past Timeline until the composition and finishing are repaired.

Treat every phase above as a **selection order**, not permission to redesign entire phase in one run. Select the next **single** `Partial/Improve/Missing` family, then execute [the 10-step workflow](ten-step-figma-workflow.md).

## Source-faithful specimen versus proposal

Keep two explicit tracks:

- **Shipped parity:** Same supported renderer and real fixture, with actual source behavior. Run 1440 default Light, 768 default Dark, 375 default Light, and 375 alternate palette/Turkish stress when applicable. Adjust matrix only with documented rationale. Test interactive behavior in real React/Storybook if accessible; static Figma cannot verify it.
- **Design proposal:** Separate, named visual exploration using our Design Director. It can propose improvements beyond React, but label those deviations and never mark source parity verified until code supports them.

Run the [mandatory premium finishing pass](premium-finishing-pass.md) after preserving the approved composition and before claiming completion. Report before/after views. A native master may be structurally reusable yet **visually regressed**; mark it `Improve` or `Partial` until its art-direction non-regression gate passes.

For shared components, check **nested dependency instance IDs**, component props, variant mapping, semantic bindings and real text overrides. Figma frames and disconnected copies do not count as component masters. Use review screenshots for visual checks and programmatic node reads for structural checks.

## Completion and checkpoint

After a family passes **approved-composition non-regression**, **premium finishing**, Creative/UX, and Figma-structure gates:

1. Record verified native node URLs, source mapping, variants and state specimen IDs.
2. Update the inventory status with actual evidence; say `Not tested` for inaccessible runtime interactions and Code Connect.
3. Preserve originals, separate proposals, and record new/reused/changed assets. Keep visual documentation compact.
4. Move to the next incomplete family only if requested scope allows further work. Do not spend AI credits on speculative generation.

Stop if edits cannot be made safely, or if expected source behavior cannot be established; provide a read-only gap report and next safe action instead of declaring completion.
