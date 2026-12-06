# Section library reconciliation: resume instead of rebuilding

Use only for an explicitly authorized library rollout or continuation. The [active plan](../../../plans/2026-12-05-figma-library-reconciliation.md) and [library map](../references/figma-library-map.md) are navigation/context, not permission to redesign unrelated assets. If an earlier local plan at `Documents/Codex/2026-12-05/.../outputs/` is unavailable, state that rather than guessing its content.

## Read-only inventory

1. Confirm current code checkout, branch/commit and applicable instructions. Inspect current `packages/config` section registry, `packages/ui/src/sections`, renderer layouts and fixtures. Count authorable families, not infrastructure directories.
2. Inspect actual Figma shared foundations, linked code, masters, reviews, proposals, modes and dependencies. Preserve Header/Footer, shadcn primitives/components, typography, icons and custom UI. No parallel foundations or bulk edits.
3. Make one row per requested current family: `section ID | React path/commit | renderer layouts | fixture/story | Figma master ID | baseline/review ID | proposal IDs | bindings/instances | theme+viewport coverage | Code Connect | status | next smallest fix`.
4. Classify Verified (evidence-backed), Improve (useful but flawed), Partial (missing modes/states/evidence), Missing, Proposal (not shipped), or Blocked. A verified family can remain unchanged. Preserve both the visual baseline and native structure; prior good compositions are not automatically replaced by technically newer masters.

## Prior continuation order

Use only if the active plan and requested scope still apply; inspect the current registry and live nodes first.

1. Core collections: Services (preserve), Timeline, Gallery Grid, FAQ, remaining core families.
2. Identity/editorial: Heading, Text, Legal Text, TOC, About Hero, About, Hero, Profile, Team, Quickstart.
3. Media/editorial: Showcase, Video, YouTube, Instagram, Pinterest, Blog Page, Posts Grid, Clients, Awards and other registered families.
4. Remaining shared infrastructure: Projects, Experience, Pricing, Stats, Commerce, Property, Calendars, etc., in dependency order.

Select the first genuinely incomplete authorized family, not the next historical label. The [library map](../references/figma-library-map.md) and [premium finishing](premium-finishing-pass.md#reference-roles) contain the prior Sonnet/Opus and Timeline art-direction references. Recheck them; never discard reusable masters just because a prior composition was visually stronger.

## Work one scoped family at a time

Choose `polish` for bounded repairs and `design` for new/major design work using [execution modes](execution-modes.md). Apply the baseline/dependency gate before edits, and preserve an independently recoverable baseline for substantial changes. For design, use the [full workflow](ten-step-figma-workflow.md) and [section pilot coverage](figma-section-pilot.md). Keep proposals and shipped parity separate:

- Shipped parity: real fixture, actual renderer and source behavior; inspect actual applicable widths/themes/locales. Test behavior in React/Storybook only when accessible.
- Design proposal: separate, named exploration with known deviations; do not mark as shipped parity until verified.

Before marking Verified, require applicable visual non-regression, premium finishing, native editability, bindings, nested instance/property checks and actual theme/viewport evidence. Record source/Code Connect gaps. Update inventory with true IDs and actual checks, preserve originals, and stop after the requested family/families. If safe edits or source evidence cannot be established, report Blocked/Not verified rather than inventing completion.
