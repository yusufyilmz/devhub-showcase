# Design system consistency

Scope: shared section typography, StudioButton Figma typography, and existing radius/spacing mappings. Code is local; Figma edits are saved in the existing file. No production data is involved.

## Prerequisites

Use fictional Storybook fixtures. Run `pnpm --filter storybook-app storybook` on port 6006 with the repository Node/pnpm versions. Use the same viewport and toolbar appearance for comparisons. Figma requires access to the existing MyDevStudio file.

## Manual checks

1. Open [SectionHeading stories](http://localhost:6006/?path=/docs/ui-src-sections-section-section-heading--docs), route `/?path=/docs/ui-src-sections-section-section-heading--docs`. Select Standard, Display Small, Display, and Display Large at 1440px. Expected title sizes: 42, 52, 60, and 64px; heading levels remain semantic. At 375px, check wrapping and the responsive minimums. Actual: **Not run**; Storybook cannot listen on a network port in this session. The source fixtures and focused unit tests are available.
2. Open [Section spacing contract](http://localhost:6006/?path=/story/ui-sections-section-spacing-contract--mixed-sections), route `/?path=/story/ui-sections-section-spacing-contract--mixed-sections`. Check Light, Dark and Cyan; Compact/Spacious; Square/Pill; and a non-Studio portfolio display font. Expected: semantic colors and font overrides remain effective; standard headings never exceed 42px. Actual: **Not run**; local server blocked. Do not treat Figma screenshots as runtime verification.
3. Open [Figma StudioButton](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=118-1103), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=118-1103`. Inspect all 30 variants and the Hero split/cover, canonical Project card and overview actions. Expected: Geist, linked styles/font/size variables, original IDs and label overrides, no clipped actions. Actual: structural audit passes for all 30 labels and all file consumers; matched before/after screenshots inspected. See [evidence](../design-system-consistency-2026-12-05.md).
4. Open [Figma SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=117-332), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=117-332`. Inspect the 3 levels × 4 visual variants. Expected: standard 42px; opt-in 52/60/64px; original standard component IDs retained. Actual: read-back and wrapper screenshot verified; responsive clamps are implemented in React, not simulated by resizing these fixed desktop Figma specimens.
5. Open [type role specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=416-325), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=416-325`. Inspect Type Small/Base/Large and Radius/Spacing token definitions. Expected: body 13.125/15/16.875px; item 16.625/19/21.375px; full radius 9999 in every mode; fixed spacing 40 in every density. Actual: variable values and bindings read back; manual mode switching **Not run**.
6. Open [legacy Projects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=344-15670), route `/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=344-15670`. Inspect set `344:16607` before considering archival. Expected: retain while dependencies exist. Actual: all 11 file pages scanned; 15 instances still reference this set within its review boards. Neither container nor set was archived. External-file dependencies were not verified.

## Automated and hosted evidence

Focused heading, section-frame and StudioButton unit tests: 13 passed. Full checks and current limitations are recorded in the [consistency checklist](../design-system-consistency-2026-12-05.md). Preview deployment and provider behavior: **Not run**. Persistence, authorization and conflict tests are not applicable to these presentation-only changes.
