# design-review in this repository

The products are MyStudio and PageForge. Repository rules are in [AGENTS.md](../../../../AGENTS.md).

## DESIGN.md sections

| Step | Sections |
| --- | --- |
| Overview and active plans | [design contract](../../../../DESIGN.md#overview), [owning plan](../../../../DESIGN.md#active-ui-plans), [library index](../../../../DESIGN.md#figma-library) |
| Scope and reuse | [scope and reuse](../../../../DESIGN.md#scope-and-reuse), [family register](../../../../DESIGN.md#look-up-a-record) |
| Baseline | [capture the baseline](../../../../DESIGN.md#capture-the-baseline) |
| Theme bindings | [compare bindings](../../../../DESIGN.md#compare-figma-bindings-with-the-active-theme), [spacing conversions](../../../../DESIGN.md#spacing-conversions), [shared themes](../../../../DESIGN.md#shared-interface-themes-in-figma) |
| Tokens in code | [tokens and effects](../../../../DESIGN.md#tokens-and-effects-in-code), [additional values](../../../../DESIGN.md#additional-theme-values) |
| Effects and shadows | [effects in Figma](../../../../DESIGN.md#effects-in-figma), [recipes](../../../../DESIGN.md#effects-and-motion-variables), [shadows](../../../../DESIGN.md#which-components-need-a-shadow) |
| Interaction and legibility | [verify interaction](../../../../DESIGN.md#verify-interaction-and-motion), [contrast targets](../../../../DESIGN.md#motion-and-interaction-language), [44px mobile preference](../../../../DESIGN.md#responsive-layout-and-density) |
| Visual checks | [visual verification](../../../../DESIGN.md#visual-verification-and-checks), [acceptance](../../../../DESIGN.md#visual-acceptance-checklist), [theme and state matrix](../../../../DESIGN.md#theme-and-state-matrix) |
| Library and reports | [library organization](../../../../DESIGN.md#library-organization), [batch report](../../../../DESIGN.md#batch-report), [execution checklist](../../../../DESIGN.md#execution-checklist) |

## Tools and sources

- Bounded extractor: [run a category check](../../../../public-packages/devtools/mystudio/design-library/design-library.md#run-a-category-check). Variable lookup: [look up one variable or frame](../../../../public-packages/devtools/mystudio/design-library/design-library.md#look-up-one-variable-or-frame).
- Duplicate check: `node public-packages/devtools/mystudio/design-library/audit-duplicate-components.cjs` prints a read-only Figma script.
- Shared tokens: [tokens/index.css](../../../../public-packages/ui/src/styles/tokens/index.css).
- Sections: the [section plan](../../../plans/2026-12-12-ui-sections.md), [section contract](../../../../packages/pageforge/docs/section-contract.md) and [repo-sections](../../repo-sections/SKILL.md). Test long Turkish text on the narrow specimen.
- Shared interface themes are Winter and Royal Indigo. Royal Indigo uses its own focus ring and primary color.
- When testing or changing this skill, use the [evaluation cases](evaluation.md).

## Approved examples by task

Pick the closest one and check that the node still matches before relying on it.

| Task | Example | What to carry over |
| --- | --- | --- |
| Make the primary action obvious or start a conversation | Studio Chat at [1280 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=466-10136) and [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=469-11471) | The eye moves from the mark and question into the composer. The background falls away, composer and starters share edges, and on mobile the input stays in reach as the starters stack |
| See the effect of an edit | [Site Structure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1197-19060) | A compact control rail beside an independently themed preview |
| Understand what just happened | [Publishing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1197-19065) | A clear outcome and the real URL next to a large preview of the published site |
| Compare many options | [Lead library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1197-19678) | Equal preview areas, told apart by artwork and type |
| Explore examples | [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1197-19056) | Wide features alternate with paired cards |
| Give editorial content a hierarchy | [Projects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3452-13683), [Recent articles](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=4661-456729), [About](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3368-38147), [Team](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3417-12602) | Featured work against an index, deliberate asymmetry, lead image, crop and reading order |
| Choose how to start | [Create](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=545-16994), still to be refined | Template fragments around the central prompt. Check the priority of prompt, blank start and templates |
| Decide what to do next | [Dashboard and site management](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1196-57983), still to be refined | Site previews with a "Needs you" list. Check the leading action |
| Keep quality through a refactor | [Timeline family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1164-16611), [Timeline set](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=947-18532) | Dates, connector and markers, with section layout and mobile wrapping checked separately |
| Calibrate a reusable section | [Services recipes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3221-6017), [older set](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=262-6256) | Build from the recipes and check existing overrides against the older set |

Studio Chat shows the quality the owner likes. Its cyan, orbits and centred hero belong to that screen only.
