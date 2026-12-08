# UI batches 1–3 implementation handoff

December 8, 2026. Start React and Code Connect work on the approved scopes while batch 4 reviews Planning, Socials, Displays and the remaining Customizers gaps. This report reconciles the folder decisions with the [ready register](figma-ui-ready.md). A register row can cover part of a family or a visual example. Check its mapping eligibility before assigning it.

| UI review batch | Recorded outcome | What stays open |
| --- | --- | --- |
| 1 · Actions, Feedback, Typography, Tokens & Themes | 30 ready scope rows across Actions (10), Feedback (14) and Typography (6). The foundations owner added the matched reduced-motion example. Feedback approved the repaired passive destructive Badge. | Emerald Light text and focus contrast still affect consumers using those roles. A passing Badge treatment does not clear all uses of the general destructive role. |
| 2 · Cards, Forms, Layout, Editors | 62 ready scope rows across Cards (6), Forms (36), Layout (8) and Editors (12). Checkbox, Select and Tabs have scoped handoffs. | CatalogItemCard still needs the Editors thumbnail defaults and swap contract. Keep its handoff separate from the approved base Card. |
| 3 · Overlays, Navigation, Assets, Chat | 22 ready scope rows across Overlays (15) and Navigation (7), plus 3 accepted artwork records. | Chat has 22 queued or waiting families and no ready handoff. Signal’s compact Project Card crop remains open. Use the exact Navigation scope for each viewport. |

## Start four parallel Codex Cloud tasks

Select the devhub-showcase environment and main branch. Assign one folder per task: Forms, Feedback, Actions and Typography. Each agent takes every Ready scope in its folder from the current register. The examples below are starting points. Group multiple rows for one master into one implementation and mapping review.

| Folder | First assignment | Evidence to return |
| --- | --- | --- |
| Forms | [Checkbox](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=209-2317) · compare the [existing React component](../../packages/ui/src/forms/checkbox/checkbox.tsx) against the six checked, unchecked and mixed × enabled and disabled states in the three approved themes. | Verify keyboard and mixed semantics, compare the rendered states, and check the [existing canonical mapping](../../code-connect/templates/forms/checkbox/Checkbox.figma.ts). Focus and error are visual examples with no additional standalone mapping. |
| Feedback | Start with the registered passive Badge variants, including destructive. Continue through the folder’s Ready rows. | Compare the changed Badge stories in the approved themes and inspect the generated snippet for the passive label. |
| Typography | [Eyebrow](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=947-18473) · compare the [existing React component](../../packages/ui/src/display/typography/Eyebrow.tsx) for intrinsic width and uppercase display with mixed-case input in Light, Dark and Platform Dark. | Show the three renders and validate editable Figma Text against React children. |
| Actions | [Toggle](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=240-4056) · compare the [existing React component](../../packages/ui/src/actions/toggle/Toggle.tsx) against the registered 36 px icon-only off, pressed and disabled states in Light and Dark, plus the keyboard and touch specimens. | Verify pressed, disabled and focus behavior in the story, then validate the mapping for the approved properties. |

Use the [implementation and Code Connect plan](../../.agents/plans/2026-12-08-ui-implementation-and-code-connect-plan.md) in each chat. Update existing code or mappings where comparison shows a gap. Record React parity, local mapping parse, authenticated validation and publication separately. The implementation owner adds evidence to the exact register row after verifying it.

For handoff or register edits alone, skip documentation lint, link checks and full verification. For component changes, run the affected tests and inspect the relevant stories. Strict-parse each affected mapping configuration once after the folder edits. Keep repository-wide checks for the existing PR or release workflow.

## Batch 4 dependencies to revisit

Start Planning with Board Card and Trello Card. Socials can compare ActivityItem and its loading state against the approved Avatar and Skeleton scopes. Displays should resolve the Project Card source and private playback dependencies before releasing those Carousel variants. Customizers already has six ready rows. Forms has since approved default NativeSelect at specific widths and themes, so recheck the selected and inherited CustomizerField specimens against that scope before promoting the field or group.
