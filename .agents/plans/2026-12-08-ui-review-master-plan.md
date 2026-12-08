# MyDevStudio UI review master plan

December 8, 2026. Use this plan to select work, the folder plan to review each Figma family in place, and the [design-director skill](../skills/mydevstudio-design-director/SKILL.md) to judge visual quality and editable construction. The [ready register](../../docs/designs/figma-ui-ready.md) feeds the [implementation and Code Connect plan](2026-12-08-ui-implementation-and-code-connect-plan.md).

## Reuse first and organize at handoff

Before reviewing or drawing, consult the [UI component catalog](../../docs/designs/figma-ui-catalog.md). Match the section’s title, media, card, action and navigation roles against existing masters. Reuse the matching instances. Improve the owning component if the design needs a better shared pattern. Record any dependency outside the folder and continue independent work.

Before closing a category, group each public family with its variants and supporting parts in Figma. Order desktop, tablet and phone consistently within each layout. Keep related specimens together, give each board a descriptive title and leave enough space for every frame. Preserve IDs, overrides, working links and the existing folder owners. Inspect the folder overview and the authored layouts before marking it complete. Refresh the catalog entries when a public master is added, moved, retired or renamed. Update the ready register only for the verified scope.

## Visual direction for every component and section

**Improve the design in Figma when the component looks generic, even if its dependencies and layout checks pass.** Use the owner’s references to decide what “chic and stylish” means for this particular component. In Studio Chat, the opening question leads the eye straight to the composer and the starters become a stack on mobile. In the home showcase, the cards share a surface while a miniature editor, type samples and an agenda make each feature recognizable. Choose the reference closest to the job. [Studio Chat](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19883) · [Home showcase](https://mydevstudio.vercel.app/) · [Owner-selected references by use case](../skills/mydevstudio-design-director/workflows/page-art-direction.md)

During a visual pass, identify one concrete weakness in the actual placement and fix it on the owning master. For example, if two short service descriptions float in large identical cards, try the approved editorial arrangement, align the headings and give the longer description room to wrap. For a small control, the best improvement may be a clearer selected state or a better-aligned label. Compare before and after at the same desktop and phone widths, with realistic content and the intended theme. For **Improve**, link the result and name the visible difference. For **Keep**, identify what already works against the reference. A dependency-only pass ends with the visual review queued.

## Scope and order

1. **UI folders.** Review existing families in their current Figma folders, including Tokens & Themes and Assets. UI / Colors, UI / Icons and UI / Core are accepted prerequisites for this pass. A documented defect in a consuming family can still block that family.
2. **Section Library.** Start section work with the approved UI components it uses. Minor visual polish can wait in the owning UI folder until the component is used in a section. If a missing or broken dependency prevents that section from working, hold the affected variant and continue with the rest.
3. **Pages.** Stop this queue at the end of the Section Library. The portfolio-builder page and template review follows in the [broader design review plan](2026-12-08-figma-design-review-plan.md). An agent may inspect a consuming page for evidence at any stage.

The initial December 8 inventory contained 258 UI masters or sets, 122 section masters or sets, and 12 foundation boards. Each row represents one standalone component or variant set, including reusable internal parts. Variants remain under their set. Archive, working copies, report previews and private prototype masters are outside the review inventory. Some current instances still point to those sources. The relevant folder rows identify them.

## First UI batch

- **Foundations.** Carry forward the nine verified criteria. Resolve the Emerald Light contrast findings, trace actual consumers of general Light destructive roles and pair the motion specimen with its static alternative. Hold the consumers affected by these particular roles or motion choices. [Evidence](2026-12-08-figma-design-review-evidence.md#december-8-2026--p1b1-foundation-review-results)
- **Actions and Typography.** In parallel, start with Button and Typography. Button’s directly nested icon is in the accepted Icons folder. Typography has no nested master. Its 21 role variants have editable Text bindings, and the earlier review compared them to React. Carry this evidence into the visual and theme checks. PageHeading waits for its Button and StudioButton contracts.
- **Cards and Navigation.** Start Card's appearance, accent and pattern parts while the Actions agent works. Review the two confirmed duplicate artwork pairs together under Navigation / Profile menu. Then check CatalogItemCard when its supporting Card, preview, badge and button contracts are ready.
- **Blocked sources.** Overlays / Menubar and Navigation / NavigationMenu / Destination reference masters under Archive. Locate the active owner and verify compatible states and overrides. The Project card dependency of Carousel and three section masters returned a local main set without an owning page. Verify its canonical source before accepting those scopes. The Carousel's two private playback sources require an explicit supported-behavior decision.

## Reviewing one family

Use the English design as the shared example. When it exists, skip a separate Turkish version of the same component, section or page. For a language selector or a text-fit check, use a temporary text override on the existing instance.

For Section Library folders, use the [section review below](#section-library-folder-plans). The detailed UI family procedure follows.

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
| [02.13 - UI / Editors](figma-ui-folders/02.13-editors.md) | 25 |
| [02.14 - UI / Displays](figma-ui-folders/02.14-displays.md) | 21 |
| [02.15 - UI / Navigation](figma-ui-folders/02.15-navigation.md) | 44 |
| [02.16 - UI / Chat](figma-ui-folders/02.16-chat.md) | 22 |
| [02.17 - UI / Customizers](figma-ui-folders/02.17-customizers.md) | 14 |
| [02.18 - UI / Assets](figma-ui-folders/02.18-assets.md) | 4 |

Editors and Customizers now share [Editors & Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=860-16836). The two owner plans track 25 editor families and parts and 14 customizer families and parts. The section library picker belongs to Editors.

## Section Library folder plans

Give generic section frames the same **opaque semantic background fill** as the page. Put Platform Dark on the library preview board and let the section inherit the surrounding mode. An ordinary section needs no nested Background component. Preserve intentional media and branded art direction.

Use a linked [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-332) for a conventional title, eyebrow or description. Expose only the fields the page author needs. Keep a custom hero or editorial title where it defines the composition. When updating a master with public title properties, verify that editing an existing instance still changes its visible title.

**Check layout variants for every public section.** After checking the [UI component catalog](../../docs/designs/figma-ui-catalog.md), compare the family’s existing layouts with the pages that will use them. When page authors would benefit from different ways to present their content, create or refine **2–5 distinct layouts in total** in the existing Figma family. Count existing layouts toward that range. Keep a single layout when it serves the use case well.

Choose each layout for a concrete editorial purpose. An About section might pair a biography with a work sample or tell a studio’s story through process steps. A blog section might spotlight one lead story, present a visual issue index or offer a compact archive. Use the closest Once UI gallery and an approved MyDevStudio page to guide the composition. [Once UI About](https://docs.once-ui.com/blocks/about#About5) · [Once UI Blog](https://docs.once-ui.com/blocks/blog) · [Owner’s Figma references](../skills/mydevstudio-design-director/workflows/page-art-direction.md#choose-a-reference-by-the-decision-it-supports)

Name each layout for the choice a page author makes. Track viewport, theme and interaction state separately. Pair the desktop and phone examples for each layout, check that its featured content can be replaced, and record the approved layout names in the folder handoff.

1. **Start with the section people see.** Each folder names a first family and a short list of later checks. Use its linked desktop and phone examples with the authored theme and plausible English content. Use the [page comparison](../../docs/designs/figma-page-section-analysis.md) when looking for an existing composition or a missing variant. Review the section and its internal parts together. Independent folders can run in parallel with one editor per master.
2. **Spend Figma calls on visual decisions.** Compare hierarchy, imagery, reading order and the main action. Fix generic presentation, clipping, unreadable content or a broken primary interaction where it appears. Review related variants together when they share the same composition. Reuse an existing render if it still represents the design. After an edit, recheck the affected placement.
3. **Trust matching dependencies.** Carry forward an approved component, text role or theme treatment used the same way. Open the nested master only for a new use, a meaningful override, a changed source or a visible defect. An empty checkbox is an inventory reminder. Mark a variant **Waiting** only when a named dependency actually prevents its use.
4. **Hand off the usable scope.** Record the variant, width or theme reviewed and a Figma link, then add eligible scopes to the [ready register](../../docs/designs/figma-ui-ready.md). Keep a confirmed blocker beside its affected variant and continue with independent work. Leave minor polish, extra widths, unused themes and rare content combinations under **Later**. Revisit them when a page uses that case or a defect appears. Runtime and Code Connect checks belong to implementation.

**Current handoff.** [Identity & Text](figma-ui-folders/03.02-identity-and-text.md#folder-handoff) has ten ready static families. See its [desktop and phone page composition](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1823-1443). Hero video playback is the remaining exception. Portfolio can start independently. [Media & Editorial](figma-ui-folders/03.04-media-and-editorial.md#folder-handoff) has twelve public static families ready. Only Showcase’s template Gallery layout still needs the interactive Project card. Posts Grid’s Filtered index now uses the shared Card. [Interactive](figma-ui-folders/03.07-interactive.md#folder-handoff) has seven ready scopes. The generic Projects layout still depends on the proposal Project card. Boards & Calendar can proceed independently. [Services](figma-ui-folders/03.01-services.md#revised-services-handoff) now previews all ten generic specimens in inherited Platform Dark. The [Text family](figma-ui-folders/03.02-identity-and-text.md#revised-identity--text-handoff) includes Reading column and Pull quote essay at all three widths. [Tasks & Productivity](figma-ui-folders/03.11-tasks-and-productivity.md#folder-handoff) has two static-ready families and one internal Task entry set added after the inventory. [Fitness & Nutrition](figma-ui-folders/03.12-fitness-and-nutrition.md#folder-handoff) has seven static-ready families. The Metrics Dashboard layout awaits three Planning cards. [Education & Events](figma-ui-folders/03.10-education-and-events.md#folder-handoff) now covers the academic and community programme patterns from the starter templates. [Portfolio](figma-ui-folders/03.03-portfolio.md#folder-handoff) has eleven static-ready families. Portfolio Projects and Experience each include the compact layout from the Engineer example.

| Figma folder and plan | Inventory |
| --- | ---: |
| [03.01 - Sections / Services](figma-ui-folders/03.01-services.md) | 3 |
| [03.02 - Sections / Identity & Text](figma-ui-folders/03.02-identity-and-text.md) | 19 |
| [03.03 - Sections / Portfolio](figma-ui-folders/03.03-portfolio.md) | 13 |
| [03.04 - Sections / Media & Editorial](figma-ui-folders/03.04-media-and-editorial.md) | 17 |
| [03.05 - Sections / Offers & Conversion](figma-ui-folders/03.05-offers-and-conversion.md) | 0 |
| [03.06 - Sections / Work & Structured Data](figma-ui-folders/03.06-work-and-structured-data.md) | 23 |
| [03.07 - Sections / Interactive](figma-ui-folders/03.07-interactive.md) | 11 |
| [03.08 - Sections / Boards & Calendar](figma-ui-folders/03.08-boards-and-calendar.md) | 7 |
| [03.09 - Sections / Commerce & Collections](figma-ui-folders/03.09-commerce-and-collections.md) | 11 |
| [03.10 - Sections / Education & Events](figma-ui-folders/03.10-education-and-events.md) | 9 |
| [03.11 - Sections / Tasks & Productivity](figma-ui-folders/03.11-tasks-and-productivity.md) | 3 |
| [03.12 - Sections / Fitness & Nutrition](figma-ui-folders/03.12-fitness-and-nutrition.md) | 10 |
| [03.13 - Sections / Jobs & Career](figma-ui-folders/03.13-jobs-and-career.md) | 2 |
| [03.14 - Sections / Assistant & Chat](figma-ui-folders/03.14-assistant-and-chat.md) | 1 |

## Batch handoff

When reporting Figma progress, lead with the actual design outcome. Link the masters changed or visually verified, name any specific visual defect still needing an edit, and list verification or dependency holds separately. If a review pass ended with holds, say “review pass complete” and identify the remaining work. An absent ready-register row alone cannot establish that a design needs changing. Resume outstanding items in the owning chat and reuse its verified work.

The folder owner records each verdict and its dated evidence. Use the same update to promote eligible rows. Implementation agents consume only current ready scopes, retain Figma folder ownership, update an existing export or implement a missing one, and verify the source and mapping against the same master. Close a folder when every row has a recorded disposition and every remaining hold has an owner and resume condition. Reconcile newly added, moved and retired master IDs before closing the stage.
