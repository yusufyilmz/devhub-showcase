# MyDevStudio UI review master plan

December 8, 2026. Use this plan to select work, the folder plan to review each Figma family in place, and the [design-director skill](../skills/mydevstudio-design-director/SKILL.md) to judge visual quality and editable construction. The [ready register](../../docs/designs/figma-ui-ready.md) feeds the [implementation and Code Connect plan](2026-12-08-ui-implementation-and-code-connect-plan.md).

## Visual direction for every component and section

**Improve the design in Figma when the component looks generic, even if its dependencies and layout checks pass.** Use the owner’s references to decide what “chic and stylish” means for this particular component. In Studio Chat, the opening question leads the eye straight to the composer and the starters become a stack on mobile. In the home showcase, the cards share a surface while a miniature editor, type samples and an agenda make each feature recognizable. Choose the reference closest to the job. [Studio Chat](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19883) · [Home showcase](https://mydevstudio.vercel.app/) · [Owner-selected references by use case](../skills/mydevstudio-design-director/workflows/page-art-direction.md)

During a visual pass, identify one concrete weakness in the actual placement and fix it on the owning master. For example, if two short service descriptions float in large identical cards, try the approved editorial arrangement, align the headings and give the longer description room to wrap. For a small control, the best improvement may be a clearer selected state or a better-aligned label. Compare before and after at the same desktop and phone widths, with realistic content and the intended theme. For **Improve**, link the result and name the visible difference. For **Keep**, identify what already works against the reference. A dependency-only pass ends with the visual review queued.

## Scope and order

1. **UI folders.** Review existing families in their current Figma folders, including Tokens & Themes and Assets. UI / Colors, UI / Icons and UI / Core are accepted prerequisites for this pass. A documented defect in a consuming family can still block that family.
2. **Section Library.** Work through the fourteen folder plans below after the UI folders have a disposition for each family. Begin with Services. A section can proceed once its own required dependencies are accepted. Carry forward outstanding holds for the affected sections.
3. **Pages.** Stop this queue at the end of the Section Library. The portfolio-builder page and template review follows in the [broader design review plan](2026-12-08-figma-design-review-plan.md). An agent may inspect a consuming page for evidence at any stage.

The live December 8 inventory contains 258 UI masters or sets, 122 section masters or sets, and 12 foundation boards. Each row represents one standalone component or variant set, including reusable internal parts. Variants remain under their set. Archive, working copies, report previews and private prototype masters are outside the review inventory. Some current instances still point to those sources. The relevant folder rows identify them.

## First batch

- **Foundations.** Carry forward the nine verified criteria. Resolve the Emerald Light contrast findings, trace actual consumers of general Light destructive roles and pair the motion specimen with its static alternative. Hold the consumers affected by these particular roles or motion choices. [Evidence](2026-12-08-figma-design-review-evidence.md#december-8-2026--p1b1-foundation-review-results)
- **Actions and Typography.** In parallel, start with Button and Typography. Button’s directly nested icon is in the accepted Icons folder. Typography has no nested master. Its 21 role variants have editable Text bindings, and the earlier review compared them to React. Carry this evidence into the visual and theme checks. PageHeading waits for its Button and StudioButton contracts.
- **Cards and Navigation.** Start Card's appearance, accent and pattern parts while the Actions agent works. Review the two confirmed duplicate artwork pairs together under Navigation / Profile menu. Then check CatalogItemCard when its supporting Card, preview, badge and button contracts are ready.
- **Blocked sources.** Overlays / Menubar and Navigation / NavigationMenu / Destination reference masters under Archive. Locate the active owner and verify compatible states and overrides. The Project card dependency of Carousel and three section masters returned a local main set without an owning page. Verify its canonical source before accepting those scopes. The Carousel's two private playback sources require an explicit supported-behavior decision.

## Reviewing one family

Use the English design as the shared example. When it exists, skip a separate Turkish version of the same component, section or page. For a language selector or a text-fit check, use a temporary text override on the existing instance.

Open the family’s dependency checklist from its queue row. Tick each prerequisite when the owner’s evidence covers the variant, theme and placement being reviewed. Reuse an existing approval when it matches. If coverage differs by variant, split the item into named scopes and leave the outstanding scope open. Add newly discovered dependencies there and reopen affected boxes when their contract changes. The family verdict and ready register continue to record design approval.

1. Claim a row in its folder plan. Identify the canonical set, key, revision or dated snapshot and the intended public role. Read the [duplicate audit](../../docs/designs/figma-duplicate-component-audit.md) and [prior review evidence](2026-12-08-figma-design-review-evidence.md). Keep related duplicate entries together in their existing owner folder. Mark each as distinct, canonical or duplicate with a link to the keeper. Verify overrides, swap defaults, instance usage and external publication before proposing a destructive consolidation.
2. Refresh the direct dependencies listed on the row, including allowed swap values, inherited tokens and prototype/private sources where relevant. An accepted in-scope dependency has a ready record or a signed-off internal part/foundation record in its own folder. The three skipped folders satisfy the baseline gate. Review or accept an internal part alongside its parent when both are owned together. A nested variant of the same family is checked within that family. If two families genuinely depend on one another, review their contracts together. Record both decisions before releasing either.
3. Set the row to **Waiting** for an outstanding prerequisite or **Blocked** for an unresolved defect. Name the prerequisite, owner, affected variants and condition to resume. Continue independent rows in the same or another folder. Give each master one editor. If a parent uses the dependency only in a separable variant, promote only an explicitly named independent scope.
4. Review the actual component and at least one consumer or authored specimen. Check role, hierarchy, type, content, decoration and responsive behavior against an approved reference. Verify authored variants, editable properties, nested bindings, themes, contrast, focus, motion alternatives and realistic copy where applicable. Distinguish observed Figma behavior from runtime work. Reuse scoped prior evidence and record new renders or findings. [Component review procedure](../skills/mydevstudio-design-director/workflows/component-review.md)
5. Decide **Keep**, **Improve** or **Blocked** with a reason. Apply authorized fixes to the canonical source and recheck affected variants and a consumer. Record missing components in the owning folder with use case and known consumers, reconcile against the [library additions plan](2026-12-08-figma-design-library-plan.md), and add the canonical node to the table when created.
6. Close an accepted record as **Ready** for an eligible family or **Accepted internal / foundation / asset** with owner and reason. A confirmed duplicate points to its keeper and has no independent mapping. Promote a ready family immediately, even while other rows in its folder are open. Give a source or export if known, or mark implementation missing. Existing code, a passing parse, a clean audit or a historical Keep verdict alone does not establish current design readiness.
7. Upsert the row in the [ready register](../../docs/designs/figma-ui-ready.md) by Figma file, canonical node and approved scope. Link back from the folder row. A changed approved contract or broken dependency reopens affected rows and places the matching register intake on hold. Recheck dependent records before work resumes.

## UI folder plans

| Figma folder and plan | Inventory |
| --- | ---: |
| [01 - UI / Tokens & Themes](figma-ui-folders/01-tokens-and-themes.md) | 12 foundation boards |
| [02.04 - UI / Typography](figma-ui-folders/02.04-typography.md) | 4 |
| [02.05 - UI / Actions](figma-ui-folders/02.05-actions.md) | 12 |
| [02.06 - UI / Cards](figma-ui-folders/02.06-cards.md) | 12 |
| [02.07 - UI / Forms](figma-ui-folders/02.07-forms.md) | 22 |
| [02.08 - UI / Overlays](figma-ui-folders/02.08-overlays.md) | 18 |
| [02.09 - UI / Feedback](figma-ui-folders/02.09-feedback.md) | 13 |
| [02.10 - UI / Layout](figma-ui-folders/02.10-layout.md) | 25 |
| [02.11 - UI / Planning](figma-ui-folders/02.11-planning.md) | 19 |
| [02.12 - UI / Socials](figma-ui-folders/02.12-socials.md) | 9 |
| [02.13 - UI / Editors](figma-ui-folders/02.13-editors.md) | 19 |
| [02.14 - UI / Displays](figma-ui-folders/02.14-displays.md) | 21 |
| [02.15 - UI / Navigation](figma-ui-folders/02.15-navigation.md) | 44 |
| [02.16 - UI / Chat](figma-ui-folders/02.16-chat.md) | 22 |
| [02.17 - UI / Customizers](figma-ui-folders/02.17-customizers.md) | 14 |
| [02.18 - UI / Assets](figma-ui-folders/02.18-assets.md) | 4 |

## Section Library folder plans

Before creating or revising a section, check the [page-to-section analysis](../../docs/designs/figma-page-section-analysis.md) for an existing section, variant or approved page composition. Then work through the following reuse checks for the section you are building.

- [ ] **UI components.** Inspect the relevant UI folders for each visible part. For Services, start with SectionHeading, Card, disclosure icons and Button. Use linked instances of suitable masters and their existing variants. Use the section to control reading order, spacing and responsive layout. [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) · [Ready scopes](../../docs/designs/figma-ui-ready.md)
- [ ] **Typography.** Choose existing roles for the section heading, item titles, descriptions and actions. Check their relative emphasis and wrapping with real copy at phone width. [Typography](figma-ui-folders/02.04-typography.md)
- [ ] **Colors, tokens and themes.** Check UI / Colors and UI / Tokens & Themes for the semantic text, surface, accent, border and focus roles. Use existing spacing and radius tokens. Check the result in the section’s actual platform or customer theme, including nested overrides. [Tokens & Themes](figma-ui-folders/01-tokens-and-themes.md)
- [ ] **Record the reuse decision.** In the section’s own dependency checklist, link each master used and tick the exact scope its owner has approved. If no suitable component exists, record the missing capability and its owning folder. If a dependency is pending, continue with an independent section variant. Reuse existing evidence before spending another Figma call.

These checks apply per section. Record their outcome in the folder plan so concurrent agents can track their own work.

| Figma folder and plan | Inventory |
| --- | ---: |
| [03.01 - Sections / Services](figma-ui-folders/03.01-services.md) | 3 |
| [03.02 - Sections / Identity & Text](figma-ui-folders/03.02-identity-and-text.md) | 15 |
| [03.03 - Sections / Portfolio](figma-ui-folders/03.03-portfolio.md) | 13 |
| [03.04 - Sections / Media & Editorial](figma-ui-folders/03.04-media-and-editorial.md) | 17 |
| [03.05 - Sections / Offers & Conversion](figma-ui-folders/03.05-offers-and-conversion.md) | 13 |
| [03.06 - Sections / Work & Structured Data](figma-ui-folders/03.06-work-and-structured-data.md) | 23 |
| [03.07 - Sections / Interactive](figma-ui-folders/03.07-interactive.md) | 15 |
| [03.08 - Sections / Boards & Calendar](figma-ui-folders/03.08-boards-and-calendar.md) | 7 |
| [03.09 - Sections / Commerce & Collections](figma-ui-folders/03.09-commerce-and-collections.md) | 3 |
| [03.10 - Sections / Education & Events](figma-ui-folders/03.10-education-and-events.md) | 2 |
| [03.11 - Sections / Tasks & Productivity](figma-ui-folders/03.11-tasks-and-productivity.md) | 2 |
| [03.12 - Sections / Fitness & Nutrition](figma-ui-folders/03.12-fitness-and-nutrition.md) | 6 |
| [03.13 - Sections / Jobs & Career](figma-ui-folders/03.13-jobs-and-career.md) | 2 |
| [03.14 - Sections / Assistant & Chat](figma-ui-folders/03.14-assistant-and-chat.md) | 1 |

## Batch handoff

When reporting Figma progress, lead with the actual design outcome. Link the masters changed or visually verified, name any specific visual defect still needing an edit, and list verification or dependency holds separately. If a review pass ended with holds, say “review pass complete” and identify the remaining work. An absent ready-register row alone cannot establish that a design needs changing. Resume outstanding items in the owning chat and reuse its verified work.

The folder owner records each verdict and its dated evidence. Use the same update to promote eligible rows. Implementation agents consume only current ready scopes, retain Figma folder ownership, update an existing export or implement a missing one, and verify the source and mapping against the same master. Close a folder when every row has a recorded disposition and every remaining hold has an owner and resume condition. Reconcile newly added, moved and retired master IDs before closing the stage.
