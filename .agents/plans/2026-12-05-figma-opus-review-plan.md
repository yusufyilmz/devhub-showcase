# MyDevStudio — Opus Engineering Review, Refinement and Approval Plan

**Project:** MyDevStudio / PageForge  
**Figma file:** https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794  
**Registry:** https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/config/src/sections/authorable-sections.ts  
**Design skill:** `.agents/skills/mydevstudio-design-director/SKILL.md`  
**Checked scope:** 48 authorable registry families across Plans 1–5 and 7; Plan 6 has 10 separate built-in/preview areas. Plan 8 is the combined final quality audit.  
**Checklist convention:** All tasks start `[ ]`. Presence of a Figma frame or old proposal does **not** mean a task passed. Check only after evidence is recorded.

## Shared source and reference map

- Completed Services pilot: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=263-6086)
- Original Timeline review: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=187-1324); newer Timeline masters: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=306-7770)
- Original Gallery Grid review: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=188-1387)
- Sonnet composition baseline, Projects + Blog: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=284-8128)
- Sonnet composition baseline, About + Team: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=284-7881)
- Sonnet premium Projects: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=324-9042)
- Sonnet Plan 5: [Careers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9194), [Dashboard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9324), [How To](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9471), [Property](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9596), [Social Links](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9697), [Studies](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9827), [Technical Skills](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9921), [Work Experience](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-10020)
- GPT/Opus parity evidence: [Timeline review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=311-8026), [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=271-6433)
- GPT Work Plan 4 candidate board: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=329-9547)
- GPT Work Plan 6 candidate board: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=329-9551)
- Existing Plan 2 core editorial: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=272-6430)
- Existing Plan 3 media/editorial: [Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=271-6430)

**Source-of-truth distinction:** React + Storybook decide shipped behavior and supported data; approved Sonnet Figma proposals decide the creative benchmark. Improvements beyond React must stay labeled `PROPOSAL`, not `SHIPPED`.

## Responsibility and boundaries

**Owner:** Claude Opus. **Role:** Critical design reviewer + Figma design-system engineer + verified handoff specialist.

Sonnet chooses creative direction and creates proposals. Opus makes them **correct, accessible, reusable and implementation-aligned without making them uglier**. This is an independent plan, not a second creative-generation assignment.

- [ ] Load `mydevstudio-design-director`, Figma MCP skills, React section registry, DESIGN.md and Sonnet's handoff before any edits.
- [ ] Inspect the actual source component, renderer contract, section fixture, existing master, and Sonnet screenshot first.
- [ ] Work in a labeled `OPUS / REVIEW / <family>` area beside Sonnet originals. Keep approved original nodes intact.
- [ ] NEVER silently swap Sonnet artwork/composition for a simpler default or a generic card layout.
- [ ] Reject changes that lower visual quality, even if they make token or variant checks easier. Prefer a different technical implementation or return a focused request to Sonnet.
- [ ] Avoid design changes unless a specific defect, accessibility concern, token inconsistency or missing state is demonstrable.
- [ ] Distinguish **Figma static specimen**, **Figma prototype behavior**, and **verified React runtime behavior**; do not imply they are interchangeable.

## Mandatory Opus review pass for **each** family

- [ ] **O1 · Source audit:** Confirm source ID, `Section*` component, Storybook fixture, supported modes/renderers, empty/disabled behavior, and the correct Sonnet proposal/reference.
- [ ] **O2 · Visual approval:** Compare Sonnet original against prior best design and current proposal. Check hierarchy, spacing, surface depth, typography, artwork, contrast, density, and mobile readability. Write specific findings before modifying anything.
- [ ] **O3 · React parity:** Preserve shipped behavior; list any new Sonnet ideas that are only proposals. Check source content schema and alternate renderer layouts instead of inventing new production capabilities.
- [ ] **O4 · Component craftsmanship:** Use genuine component sets, variant/boolean/text/instance-swap properties, shared instances, meaningful names and nested component composition. Avoid detached duplicates.
- [ ] **O5 · Tokens, text and Auto Layout:** Verify bound semantic variables, existing palette modes, padding, radius, fills, styles, named typography styles, and correct hug/fill/responsive constraints. Don't create competing token collections.
- [ ] **O6 · Responsive and locale:** Inspect at 1440, 768 if layout changes, and 375; Light, Dark and Copper where relevant; Turkish long copy and missing/overflow media cases when useful.
- [ ] **O7 · States and motion:** Inspect relevant focus/hover/selected/disabled/error/loading/empty states, prototype transitions where applicable, reduced-motion design; label everything not runtime tested.
- [ ] **O8 · Finishing-only fixes:** Make the smallest effective fixes, not a redesign. For visuals, prioritize precise hierarchy, restrained shadows, micro-spacing, surface separation, clipping, target sizes, text overflow and accessible contrast.
- [ ] **O9 · Before/after regression:** Screenshot the **same width/theme/content fixture** before and after each meaningful edit. If the result looks worse, revert that edit or ask Sonnet for another composition.
- [ ] **O10 · Handoff and evidence:** Link source, Storybook, master and review nodes, report actual checks/tools used and limitations. Mark `OPUS APPROVED` only when both design and technical gates pass.

**Definition of Opus done:** All applicable checks evidenced, no aesthetic regression, remaining uncertainties explicitly classified, and Sonnet's approved composition preserved. Structural checks are not a substitute for visual review. Static Figma art is not proof of interactive behavior.

## Per-plan technical review checklists

### Plan 1 · Core collections and interaction (4 authorable families)

- [ ] Services remains the tested quality standard. For Timeline compare original [review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=187-1324) with current [masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=306-7770) and [Opus handoff](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=311-8026); do not accept a flattened aesthetic.
- [ ] **Services** (`services`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Preserve the completed Services pilot; audit before making a separate improvement proposal.
- [ ] **Timeline** (`timeline`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Compare the old reconciliation with the newer masters; use the stronger visual direction while retaining editable item and collection variants.
- [ ] **Gallery Grid** (`gallery-grid`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Make artwork central. Cover gallery, masonry, carousel, cards, and media/lightbox states.
- [ ] **FAQ** (`faq`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Use strong editorial hierarchy and clear accordion open/closed affordances.
- [ ] Record Opus verdict and evidence links for **every** Plan 1 family.

### Plan 2 · Identity, headings and editorial structure (10 authorable families)

- [ ] Distinguish source-faithful, inherently simple Text/Heading from richer About/Team proposals; do not force decoration onto plain text content.
- [ ] **About Hero** (`about-hero`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Give the hero a specific, differentiated composition, not a generic card grid.
- [ ] **About** (`about`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Preserve established About creative direction and support long-form content.
- [ ] **Hero** (`hero`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Show composition variety and responsive hero treatments.
- [ ] **Heading** (`heading`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Keep deliberate simplicity; refine rhythm, typography and alignment without decorative clutter.
- [ ] **Profile** (`profile`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Handle portrait, identity, metadata and compact states gracefully.
- [ ] **Team** (`team`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Start with the Sonnet About + Team visual benchmark.
- [ ] **Text** (`text`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Readable measure, typography, lists/links where source supports them.
- [ ] **Legal Text** (`legal-text`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Prioritize readability, anchors and long-form spacing.
- [ ] **Table of Contents** (`table-of-contents`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Define clear active/hover states and navigation rhythm.
- [ ] **Quickstart** (`quickstart`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Use a memorable step composition; reuse existing step styles where appropriate.
- [ ] Record Opus verdict and evidence links for **every** Plan 2 family.

### Plan 3 · Media and editorial (9 authorable families)

- [ ] Inspect [Showcase parity evidence](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=271-6433) and honor supported media/renderer fallback logic.
- [ ] **Showcase** (`showcase`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Respect image-first media, responsive art direction and renderer variants.
- [ ] **Video** (`video`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Design media poster, controls and fallback/error presentation.
- [ ] **YouTube** (`youtube`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Design embed, privacy/loading and unavailable states where supported.
- [ ] **Instagram** (`instagram`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Plan image rhythm, responsive grids and missing-media behavior.
- [ ] **Pinterest** (`pinterest`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Consider varied aspect ratios and masonry.
- [ ] **Blog Page** (`blog-page`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Use the approved Sonnet Projects + Blog editorial benchmark.
- [ ] **Posts Grid** (`posts-grid`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Distinct article/featured composition, mobile readable cards.
- [ ] **Clients** (`clients`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Logo density and readable groupings without excessive badges.
- [ ] **Awards** (`awards`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Make dates, titles and accomplishments scannable.
- [ ] Record Opus verdict and evidence links for **every** Plan 3 family.

### Plan 4 · Offers, contact and conversion (10 authorable families)

- [ ] Compare GPT Work [Plan 4 candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=329-9547) against new Sonnet proposals. Keep good source/state coverage without preserving mediocre visuals.
- [ ] **CTA** (`cta`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Distinct action-focused hierarchy and contrast.
- [ ] **Pricing** (`pricing`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Readable tiers, benefits, featured choice and billing explanation.
- [ ] **Plans** (`plans`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Related to Pricing but audit its own renderer and business contract.
- [ ] **Shop Items** (`shop-items`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Product imagery, information density, CTA, stock/empty behavior.
- [ ] **Menu** (`menu`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Menu items, pricing, categories and mobile scannability.
- [ ] **Contact Form** (`contact-form`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Useful validation, focus, error, success and progress states.
- [ ] **Contact Info** (`contact-info`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Clear contact details, icons and accessible links.
- [ ] **Newsletter** (`newsletter`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Simple high-conversion composition with validation states.
- [ ] **Calendar Link** (`calendar-link`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Clear scheduling affordance and unavailable state if source permits.
- [ ] **Map** (`map`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Map and location content with proper responsive and failure states.
- [ ] Record Opus verdict and evidence links for **every** Plan 4 family.

### Plan 5 · Specialized experiences and portfolios (8 authorable families)

- [ ] Treat existing Sonnet [Careers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9194) and [Dashboard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9324) as premium visual benchmarks; preserve Plan 5 aesthetic quality while fixing missing named text styles.
- [ ] **Careers** (`careers`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Protect Sonnet’s existing card depth, states and responsive work.
- [ ] **Dashboard** (`dashboard`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Protect Sonnet’s information hierarchy and dark mode.
- [ ] **How To** (`how-to`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Preserve the numbered step composition and state styling.
- [ ] **Property** (`property`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Preserve editorial property image and description composition.
- [ ] **Social Links** (`social-links`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Strong personality without overwhelming the interaction target.
- [ ] **Studies** (`studies`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Clear academic/learning progression with dates and content.
- [ ] **Technical Skills** (`technical-skills`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Keep Sonnet’s recognizably premium skill tiles.
- [ ] **Work Experience** (`work-experience`) — verify Sonnet review, source parity, linked components, tokens, responsive/themes, states, before/after screenshots. Focus: Preserve timeline rail, milestones and premium card layout.
- [ ] Record Opus verdict and evidence links for **every** Plan 5 family.

### Plan 6 · Built-in portfolio and preview areas (10; not extra registry types)

- [ ] Compare GPT Work candidate board https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=329-9551 to the new Sonnet creative treatments. Preserve its strong named text-style and responsive coverage while eliminating bland sections.
- [ ] **About Me** (`about-me`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-11969) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Original CV and links content, profile portrait/identity.
- [ ] **CV Download** (`cv-download`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12160) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Native button, destination and downloadable file state.
- [ ] **Education** (`education`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12297) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Academic chronology and supported modes.
- [ ] **Experience** (`experience`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12433) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Use Sonnet Work Experience as a creative reference; keep actual built-in contract.
- [ ] **Portfolio Projects** (`portfolio-projects`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12635) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Use Sonnet premium Projects benchmark for visuals, but keep public-only content behavior.
- [ ] **Referrals** (`referrals`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12796) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Private/public data boundaries and authorization states.
- [ ] **Reviews** (`reviews`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12941) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Pending, approved/rejected, empty and load-error states; clear moderation feedback.
- [ ] **Skills** (`skills`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-13166) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Distinct group/list/grid styles, supported skill types.
- [ ] **Summary** (`summary`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-13359) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Improve diagonal gradient and balance layout with source-supported actions.
- [ ] **Languages Preview** (`languages-preview`) — review [original candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-13565) and Sonnet replacement. Verify full native structure, precise source contract, visual quality, and states. Focus: Preview-only type; confirm its relationship to registry, not a separate authorable family.
- [ ] Require both light/dark and mobile screenshot acceptance, and avoid declaring runtime behavior verified from static previews.

### Plan 7 · Remaining authorable families (7)

- [ ] Reconcile the current 48-type registry against all Plan 1–5/7 checks; include new families if the source registry changed.
- [ ] **Accordion** (`accordion`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: General-purpose section, distinct from FAQ; check full renderer set.
- [ ] **Tabs** (`tabs`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: Keyboard/focus and selected/unselected design treatment.
- [ ] **Features** (`features`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: Develop a truly differentiated feature/bento composition.
- [ ] **Stats** (`stats`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: Highlight metric hierarchy and context, not decoration.
- [ ] **Testimonials** (`testimonials`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: Voice, attribution, source and quote hierarchy.
- [ ] **Projects** (`projects`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: Use Sonnet’s premium Plan 3 Projects composition and image direction.
- [ ] **Custom** (`custom`) — compare Sonnet design to actual renderer/modes, review named styles, linked instances, tokens, responsiveness and accessible states. Focus: Cover flexible content and supported renderer modes without inventing features.
- [ ] Document all family outcomes with clickable Figma masters and evidence.

### Plan 8 · Global completeness and final approval audit

- [ ] Re-read the live registry; ensure **every current authorable family** appears exactly once in the authorable checklist (48 in the audited snapshot).
- [ ] Audit the 10 built-in/preview areas separately and avoid treating them as extra authorable section IDs.
- [ ] Confirm no family is marked complete solely because a named Figma placeholder, disconnected screenshot or Sonnet proposal exists.
- [ ] Confirm every approved master has source/Storybook evidence, native component properties and actual variable bindings.
- [ ] Confirm every approved design meets the benchmark for premium composition and finish without systematic visual regressions.
- [ ] Validate named text styles, spacing scales and desktop/mobile readable secondary copy; check interactive control touch targets.
- [ ] Confirm full renderer coverage, responsive and theme variants, missing/error/empty states and overflow cases where applicable.
- [ ] Check the palette system is reused without redundant variable collections; ensure Copper behavior is verified when shown.
- [ ] Distinguish static Figma views from functional prototypes and browser-tested React interactions in the evidence tracker.
- [ ] Audit any intentional differences between shipped designs and proposals; identify any required future code work as **separate implementation tasks**.
- [ ] Run source/runtime checks when access exists; report exact commands, tested screens and pass/fail, never assume they passed.
- [ ] Produce a final review matrix with Figma links, source links, state status, Sonnet original, Opus refined version and acceptance decision.

## Opus review decision record (copy per family)

```md
### <family ID> — Opus review

- Sonnet original and screenshot:
- React component / Storybook fixture:
- Existing Figma native master and review:
- Visual score and concrete issues:
- Responsive and theme checks:
- Named text styles and variable binding checks:
- Interaction checks: static / prototype / runtime / not tested
- Fixes made (if any) and before/after screenshots:
- New proposal-only capabilities:
- Outstanding issues and blockers:
- Verdict: APPROVED / NEEDS SONNET REVISION / BLOCKED
```

**Start instruction for Opus:** Read Sonnet's completed handoff and this plan. Inspect source and Figma before any editing. Approve composition first, then audit React parity, native Figma components, typography styles, tokens, responsive/theme states and runtime limitations. Make only targeted finishing changes. Preserve Sonnet's original, provide before/after visual evidence and do not approve aesthetic regressions.

---

## Opus review log (live)

### Triage — what Sonnet actually delivered (inspected 2026-12-05, page `MyDevStudio UI` 116:794)

Sonnet's plan (`2026-12-05-figma-sonnet-creative-plan.md`) has **no S10 handoff records** filled in, so scope was taken from the canvas:

| Plan | Sonnet work found | Opus action |
| --- | --- | --- |
| 1 · Core collections | none (Services pilot 263:6086 pre-exists; Timeline 306:7770/311:8026 is Opus work, still reopened) | Not reviewable — no Sonnet handoff |
| 2 · Identity/editorial | none beyond older baseline 284:7881 | Not reviewable |
| 3 · Media/editorial | none for Blog/Posts/media families | Not reviewable |
| 4 · Offers/contact | GPT Work board 329:9547 + `Proposals / Plan 4 / *` sets (330/331:*) — not Sonnet | Out of Sonnet review scope |
| 5 · Specialized | **Careers 325:9194, Dashboard 325:9324, How To 325:9471, Property 325:9596, Social Links 325:9697, Studies 325:9827, Technical Skills 325:9921, Work Experience 325:10020** | Review in order |
| 6 · Built-in/preview | GPT Work board 329:9551 + `Proposals / Plan 6 / *` sets — not Sonnet | Out of Sonnet review scope |
| 7 · Remaining | **Projects premium 324:9042** (labelled “Plan 3” on canvas; registry family `projects` is Plan 7) | Review after Plan 5 |

**Library-level findings**

- 🔴 Duplicate master name: Sonnet's `MyDevStudio / Proposals / Project card` (324:9144) duplicates the existing set of the same name (318:8692, Opus enhanced Projects). One must be renamed or merged before either is approved.
- 🟡 Canvas overlap: Sonnet frame 324:9042 (x 5985, y 20222) overlaps Opus frame 318:8455 (x 5945, y 20222).
- Conflict-of-interest note: Opus also produced an enhanced Projects (318:8455). Projects review compares both against the 284:8128 baseline on evidence only.

### careers — Opus review

- Sonnet original and screenshot: `325:9194` (board), set `Proposals / Role row` `325:9232` — untouched.
- React component / Storybook fixture: `packages/ui/src/sections/careers-section/CareersSection.tsx` (layout `careers-openings` → 2fr/3fr split, `<details>` per role, first open, summary = title + ChevronDown, value/body inside the disclosure, `focus-visible:outline-ring`); fixture `createSectionExample('careers')` “Work with us”, 2 roles.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Careers` `340:12737`, refined set `OPUS / REVIEW / Careers / Role row` `340:12782`.
- Visual score and concrete issues (O2): composition, glows, elevated cards and mono meta chips are strong — preserved. 🔴 collapsed role still showed meta + body (React hides them in `<details>`); 🔴 “Hover” variant was used as the expanded card (hover ≠ open), no Focus; 🟡 no text properties; 🟡 “+/−” were text glyphs (React: rotating chevron).
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light, 375 Copper Light + Turkish long copy (`341:12443`) — no clipping; chevron top-aligned when open, centred when closed.
- Named text styles and variable binding checks: all fills/strokes bound to Storybook semantic variables (0 raw); 0 named text styles — the library text styles are Inter-based shadcn primitives, so applying them would replace Sonnet's Geist type. Left as a library-level gap, not a Careers defect.
- Interaction checks: **prototype** — closed/open Default → Hover (Smart Animate 180 ms), Hover click → toggles Open (220 ms). Focus static only. **Runtime: not tested.**
- Fixes made (O8, finishing only): variants re-modelled to `Layout × Open × State(Default/Hover/Focus)` (12); Open=false shows the title row only; chevron-down/up icon instances inside Sonnet's 44 px circle (colours keep foreground / primary-foreground); Focus = 2 px primary outline + 5 px primary/25 halo; text props Title/Meta/Body. No changes to surfaces, glows, spacing or type scale.
- Before/after: Sonnet `325:9194` vs Opus `340:12737`, same 1440/375/Dark fixtures — the only visible difference is the truthful collapsed “Studio intern” row and chevrons; no aesthetic regression.
- New proposal-only capabilities: card surface per role (React: divided list), circular toggle, mono meta chip (React renders `value` via `.section-item-value` at 2rem/650 — implementation task: style careers `value` as a meta label), ambient glows, “CAREERS” eyebrow (React passes no eyebrow).
- Outstanding issues and blockers: runtime keyboard/disclosure behaviour not verified; Code Connect out of scope.
- Feedback to Sonnet: model disclosure state separately from interaction state (Open × State), hide collapsed content, use icon instances, expose text props. Visual direction approved as-is.
- Verdict: **APPROVED (Opus-refined copy 340:12737)** — Sonnet original retained for comparison.

### dashboard — Opus review

- Sonnet original and screenshot: `325:9324`, set `Proposals / Metric tile` `325:9346` — untouched.
- React component / Storybook fixture: `dashboard-section/DashboardSection.tsx` (legacy h2 + description, no eyebrow) → `DashboardContent.tsx`: metric tiles = `Card interaction="static"` with `dt` label (text-sm muted) + `dd` value (text-3xl semibold tabular-nums), **no period**; then bordered detail list (title/body, period right, stacks below `sm`). Fixture “Atlas project dashboard”, 3 items.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Dashboard` `342:12367`, refined set `OPUS / REVIEW / Dashboard / Metric tile` `342:12457`, parity pair `342:12514`.
- Visual score and concrete issues (O2): strong metric hierarchy (64 px values, accent rule, mono period), detail list matches React exactly incl. mobile stacking — preserved. 🔴 Hover state (lift + primary border) on tiles that are static in React → false click affordance; 🟡 no text properties; 🟡 tile period + “LATEST RELEASE” eyebrow are proposal-only.
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light inspected — no clipping. Copper and Turkish: not tested (numeric content; low risk).
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist/Geist Mono; no named text styles (same library-level gap as Careers).
- Interaction checks: static only — correct for this section. Runtime not tested.
- Fixes made (O8): removed Hover variants in the Opus copy (set is now `Layout=Wide|Narrow`); text props Label/Value/Period; boolean `Show period` (default on = Sonnet look, off = shipped contract). Compositions unchanged — before/after identical.
- New proposal-only capabilities: period inside tiles, accent rule, eyebrow, ambient glow.
- Outstanding issues and blockers: none for design; implementation follow-up only if the tile period is adopted.
- Feedback to Sonnet: don't add hover/elevation to non-interactive tiles; expose text props on data components.
- Verdict: **APPROVED (Opus-refined copy 342:12367)**.

### how-to — Opus review

- Sonnet original and screenshot: `325:9471`, set `Proposals / Step` `325:9501` — untouched.
- React component / Storybook fixture: `how-to-section/StepList.tsx` — static `<ol>` of `Card plain` steps, 36 px neutral badge with zero-padded index (`01`), title + body, two columns from `@xs`; steps stack vertically. Fixture “How to prepare a design brief”, 3 steps.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / How To` `343:12411`, refined set `343:12453`.
- Visual score and concrete issues (O2): strong premium finish (filled primary badges, elevated cards, glows) — preserved. 🔴 Hover state on static steps (false affordance); 🟡 numbers “1/2/3” vs shipped “01/02/03”; 🟡 connector rules lead nowhere in the 375 vertical stack; 🟡 no text props.
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light — no clipping. Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist; no named text styles (library gap).
- Interaction checks: static — correct.
- Fixes made (O8): Hover variants removed (set = `Layout=Wide|Narrow`); text props Number/Title/Body; numbers zero-padded in all compositions; Narrow hides the connector. Before/after: desktop + dark identical apart from “01”; mobile cleaner.
- New proposal-only capabilities: 3-across desktop row with connector rules; filled primary badge (React: neutral muted badge); eyebrow; glows.
- Outstanding issues and blockers: implementation task if the horizontal step row is adopted (React `StepList` is single-column).
- Feedback to Sonnet: no hover on static content; match source index formatting; decorations that express sequence must still make sense when the layout stacks.
- Verdict: **APPROVED (Opus-refined copy 343:12411)**.

### property — Opus review

- Sonnet original and screenshot: `325:9596`, set `Proposals / Listing` `325:9638` — untouched.
- React component / Storybook fixture: `property-section/PropertySection.tsx` (legacy h2 + description) → `CollectionView` renderer `cards` → `ItemContent`: media, `value` at 2rem/650, body; title h3; link only when `item.url`. Fixture “Workshop space”, 1 item (form artwork, “45 m²”), `columns: 1`.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Property` `344:12465`, refined set `344:12498`.
- Visual score and concrete issues (O2): editorial photo-left split and the large value match the shipped emphasis — preserved. 🔴 Hover on a non-link card; 🔴 “STUDIO SPACE” kind chip and “FLOOR AREA” fact label have no schema field (invented data); 🟡 no text props; 11 px mono labels legible but at the floor.
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light — no clipping; artwork is fixed-colour media (bright on Dark, intentional). Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist; artwork is image fill (7 nodes) rather than a shared media component — acceptable for raster media.
- Interaction checks: static — correct.
- Fixes made (O8): Hover removed (`Layout=Wide|Narrow`); text props Title/Value/Body/Kind/Fact label; booleans `Show kind`, `Show fact label` (default on = Sonnet look). Parity pair `Parity · proposal fields on / off` shows the shipped-data version still holds. Compositions unchanged.
- New proposal-only capabilities: kind chip, fact label, photo-left wide card, eyebrow, glows. Implementation task if adopted: a schema field for kind and per-value label.
- Feedback to Sonnet: label invented fields as proposals and make them optional; no hover on static cards.
- Verdict: **APPROVED (Opus-refined copy 344:12465)** with proposal fields flagged.

### social-links — Opus review

- Sonnet original and screenshot: `325:9697`, set `Proposals / Link row` `325:9735` — untouched.
- React component / Storybook fixture: `social-links-section/SocialLinksSection.tsx` (legacy h2 + description) → `CollectionView` renderer `cards` → `ItemContent` inline “Title ↗” link when `item.url` is safe. (`SocialLinks.tsx` icon buttons belong to the built-in profile header, not this registry family.) Fixture “Find me online”, 2 links.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Social Links` `344:12725`, refined set `344:12770`.
- Visual score and concrete issues (O2): split composition, monogram, arrow chip and hover state are strong and correct for links — preserved. 🔴 no Focus state on keyboard-reachable links; 🔴 URLs rendered uppercase (“EXAMPLE.COM/PORTFOLIO”) at 11 px — misrepresents case-sensitive paths; 🟡 “↗” glyph text; 🟡 no text props.
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light — no clipping. Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist/Geist Mono; no named text styles (library gap).
- Interaction checks: **prototype** Default → Hover (Smart Animate 180 ms); Focus static. Runtime not tested.
- Fixes made (O8): Focus variants (2 px primary outline + halo) for both layouts; arrow = `icon/arrow-up-right` instance keeping the glyph's colour variable; domain in original case at 12 px; text props Title/Body/Domain/Initial. Compositions otherwise identical.
- New proposal-only capabilities: whole-row link, derived domain line, monogram mark, eyebrow, glows (React: card with inline “Title ↗”).
- Feedback to Sonnet: every link component needs a Focus state; never transform URL case.
- Verdict: **APPROVED (Opus-refined copy 344:12725)**.

### studies — Opus review

- Sonnet original and screenshot: `325:9827`, set `Proposals / Study entry` `325:9853` — untouched.
- React component / Storybook fixture: `studies-section/StudiesSection.tsx` → SectionFrame + SectionHeading + `CollectionView` (renderers `timeline` default / `list` / `cards`); static; returns null when empty. Fixture “Education”, 2 entries (period, title, body).
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Studies` `344:13196`, refined set `344:13235`.
- Visual score and concrete issues (O2): period-gutter ledger with 32 px primary years is confident and scannable — preserved. 🔴 Hover on static entries; 🟡 no text props; 🟡 replaces the shipped timeline rail (proposal).
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light — no clipping. Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist.
- Interaction checks: static — correct.
- Fixes made (O8): Hover removed (`Layout=Wide|Narrow`); text props Period/Title/Body. Compositions identical before/after.
- New proposal-only capabilities: period-gutter card layout instead of the rail; eyebrow; glows.
- Feedback to Sonnet: no hover on static entries; when a family shares the `timeline` view, show how the proposal maps to the shipped rail renderer.
- Verdict: **APPROVED (Opus-refined copy 344:13196)**.

### technical-skills — Opus review

- Sonnet original and screenshot: `325:9921` (set inside) — untouched.
- React component / Storybook fixture: `technical-skills-section/TechnicalSkillsSection.tsx` (legacy h2 + description) → `CollectionView` renderer `cards` → title + body; static. Fixture “Tools and skills”, 3 items, no URLs.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Technical Skills` `344:14156`, refined set `344:14198`.
- Visual score and concrete issues (O2): clean premium tile grid, good dark adaptation — preserved. 🔴 Hover on static tiles; 🟡 monogram marks “TS / A11y / DV” are not data (hand-authored); 🟡 no text props.
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light — no clipping. Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist.
- Interaction checks: static — correct.
- Fixes made (O8): Hover removed (`Layout=Wide|Narrow`); text props Title/Body/Mark; boolean `Show mark` (default on). Parity pair shows the shipped title+body tile holds. Compositions identical.
- New proposal-only capabilities: monogram mark (needs a schema field or a derivation rule), eyebrow, glows.
- Feedback to Sonnet: no hover on static tiles; flag hand-authored marks as proposal fields.
- Verdict: **APPROVED (Opus-refined copy 344:14156)**.

### work-experience — Opus review

- Sonnet original and screenshot: `325:10020`, set `Proposals / Role entry` `325:10062` — untouched.
- React component / Storybook fixture: `work-experience-section/WorkExperienceSection.tsx` → SectionFrame + `CollectionView` (timeline rail default; list/cards). Fixture “Work experience”: titles “Design lead · Atlas Lab”, “Product designer · Civic Works”; period; body.
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Work Experience` `344:14704`, refined set `344:14749`.
- Visual score and concrete issues (O2): rail + elevated cards is the closest Plan 5 match to the shipped renderer, with an excellent finish — preserved. 🔴 rail broken: each entry drew its own segment, so the line stopped at every 20 px gap and dangled after the last marker; 🔴 Hover on static entries (filled marker implies a “current” state the data lacks); 🟡 Employer split from the title is not a schema field; 🟡 no text props.
- Responsive and theme checks: 1440 Light, 1440 Dark, 375 Light — no clipping. Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints, 0 broken instances, Geist/Geist Mono.
- Interaction checks: static — correct.
- Fixes made (O8): Hover removed (`Layout=Wide|Narrow`); continuous rail (Line above / Line below per entry, gap moved inside the component, booleans `Rail above` / `Rail below` set on first/last); text props Period/Role/Employer/Body; `Show employer` (default on). Card spacing and styling unchanged.
- New proposal-only capabilities: employer line (derived from “ · ” split), period chip, eyebrow, glows.
- Feedback to Sonnet: rails must be continuous across items — own the segments inside the item; don't encode “current” via hover.
- Verdict: **APPROVED (Opus-refined copy 344:14704)**.

### Plan 5 summary

All 8 Sonnet Plan 5 families reviewed and **approved as Opus-refined copies** (originals untouched): careers `340:12737`, dashboard `342:12367`, how-to `343:12411`, property `344:12465`, social-links `344:12725`, studies `344:13196`, technical-skills `344:14156`, work-experience `344:14704`. Recurring Sonnet patterns to fix at source: (1) Hover/elevation states on static content (7 of 8 families); (2) no text/boolean component properties (8 of 8); (3) disclosure/selection modelled as hover (careers); (4) invented data fields without a toggle (property, technical-skills, work-experience); (5) missing Focus on links (social-links); (6) zero named text styles — library styles are Inter-based, so this is a design-system decision, not a per-family fix. Not verified anywhere: runtime React behaviour, Copper/Turkish beyond Careers, Code Connect.

### projects — Opus review (Plan 7; canvas label “Plan 3”)

- Sonnet original and screenshot: `324:9042` (1440/375 Light, 1440 Dark, 768 Light+Dark), set `MyDevStudio / Proposals / Project card` `324:9144` — untouched.
- React component / Storybook fixture: `projects-section` registry family `projects` (view `projects`); baseline composition `284:8128`. Composition and fictional copy are PROPOSAL (no shipped renderer matches this layout).
- Existing Figma native master and review: Opus copy `OPUS / REVIEW / Projects` `344:15670`, refined set `OPUS / REVIEW / Projects / Project card` `344:16607`.
- Visual score and concrete issues (O2): composition lock vs 284:8128 holds; real fixture artwork, dot-grid accent and elevated surfaces are a clear premium step up. 🔴 compact category tags rendered as solid teal with invisible labels; 🔴 CTA arrow invisible (“→” glyph and its circle both bound to `primary`); 🔴 the Featured variant's internal Glow sat at 100 % opacity over the info column, lowering description contrast; 🔴 duplicate master name with the older Opus set 318:8692; 🟡 artwork is raster image fill (35 nodes) — no Artwork swap property.
- Root cause: bound-paint opacity is dropped by `clone()` and explicit-mode changes (verified: glows 0.16/0.09 → 1.0 after clone; Sonnet's compact tags already stored at 1.0 on instances). Reported to Figma via send_feedback.
- Fixes made (O8): tags and CTA circles use the semantic `primary-tint` token (no alpha needed); arrow = `icon/arrow-right` instance (primary; primary-foreground on Hover/Pressed); glows use layer opacity (page 0.16/0.09, card 0.14) instead of paint opacity; older Opus set renamed `OPUS / ARCHIVE / Project card (…superseded…)` so Sonnet's name is unique.
- Before/after: Sonnet `324:9147` vs Opus `344:15670` at 1440/375 Light and 1440 Dark — composition, type and artwork identical; tags, arrows and featured description now legible. Known delta: `primary-tint` resolves as a softer, more neutral wash in Default Light than Sonnet's intended 12 % teal.
- Responsive and theme checks: 1440 Light, 375 Light, 1440 Dark inspected; 768 Light/Dark present (not re-inspected after fix). Copper/Turkish not tested.
- Named text styles and variable binding checks: 0 raw paints; Tag/Title/Description text props; Default/Hover/Focus/Pressed states with Smart Animate.
- Interaction checks: prototype hover reactions present (Sonnet); runtime not tested.
- Feedback to Sonnet: avoid alpha-on-token tints (use `primary-tint` / layer opacity); never put a glyph and its container on the same colour token; keep decorative glows below content; check master names for collisions; prefer media components over image fills so artwork is swappable.
- Verdict: **APPROVED (Opus-refined copy 344:15670)**.

### Review status after this pass

- Reviewed and approved (Opus-refined copies): careers, dashboard, how-to, property, social-links, studies, technical-skills, work-experience, projects.
- Not reviewable (no Sonnet deliverable on canvas): all Plan 1–3 families, Plan 4 and Plan 6 (GPT Work boards only), Plan 7 except projects.
- Plan 8 global audit: not started — depends on Sonnet delivering the remaining families.

---

## Opus review — pass 2 (Sonnet Plans 1–3, delivered after pass 1)

Sonnet is concurrently working on Plan 4 (x ≥ 26 800). Opus review copies for Plans 1–3 live in a separate column at **x −2200** to avoid collisions; no Plan 4 nodes are touched.

### Batch structural audit (22 families, read-only)

- 🟢 All text uses named text styles; 0 raw paints; 0 broken instances.
- 🔴 **Competing type ramps:** `Sonnet/*` (8 Geist styles) duplicates `MyDevStudio / Sections / Geist / *` (10 Geist styles) — e.g. display 60 vs Display 58, title 26 vs Heading 24, label Mono 12 vs Meta Mono 14. Needs one consolidated ramp; **not changed** because Sonnet is using `Sonnet/*` for Plan 4 right now — design-system decision for the user.
- 🔴 0 instances of shared library masters (SectionHeading, Card, Badge, Button, icons) in all 22.
- 🔴 0 text/boolean/swap properties on any component set; 15/22 families have no component set at all (incl. repeated items: Clients, Awards, Posts Grid, Blog).
- 🟡 Glyph icons: Gallery 13, FAQ 8, Posts Grid 10, TOC 2. Hover on likely-static items: Timeline, Team, Quickstart.

### timeline — Opus review (pass 2)

- Sonnet original: `340:11962`, set `SONNET / Timeline milestone` `340:12018` — untouched. Compared with original reference `187:1324` and Opus masters `306:7770`.
- React: `timeline-section/TimelineSection.tsx` → SectionFrame + SectionHeading + `<ol class=section-timeline>` rail; renderers timeline/list/cards; fixture “Project milestones”, 3 items.
- Visual (O2): **clearly better than 187:1324 and 306:7770** — horizontal rail across three milestone columns on desktop with large month numerals, vertical rail on mobile, genuine TR localisation (Oca/Mar/Haz); Dark, Copper TR, list and cards renderers covered. 🔴 rail broken at every 24/16 px gap and trailing past the last marker; 🔴 Hover on static milestones; 🟡 `Current` emphasis has no data field; 🟡 month numeral derived from period (fails for “2024–Present”); 🟡 no text props; no SectionHeading reuse (recorded only).
- Fixes (O8) on `OPUS / REVIEW / Timeline` `352:13498`, set `352:13609`: Hover removed; `State=Current` → `Emphasis=Current (proposal)`; container gap moved inside the component so the rail is continuous; `Rail after` off on the last item; text props Month/Period/Milestone/Body; `Show month`. Before/after: identical composition, rail now continuous, no trailing line.
- Not tested: runtime; 768 re-inspection after fix.
- Feedback to Sonnet: own rail segments inside items; label invented emphasis states; make derived numerals optional; expose text props; reuse SectionHeading.
- Verdict: **APPROVED (Opus-refined copy 352:13498).** Sonnet's direction becomes the Timeline creative direction; Opus masters 306:7770 remain the source-parity structure reference — the reopened Timeline item in the reconciliation plan is closed as superseded.

### gallery-grid — Opus review (pass 2)

- Sonnet original: `340:12206`, set `SONNET / Gallery artwork` `340:12298` (Size Feature/Wide/Tile/Phone × State Default/Hover/Focus) — untouched.
- React: `gallery-grid-section/GalleryCollection.tsx` — each image item is an outline Button (4:3 image + title); opens `GalleryLightbox` (DialogTitle, description, visible Close X, prev/next + “n / total”, thumbnail nav with `aria-pressed`). Renderers gallery/masonry/carousel/cards. Fixture “Selected artwork”: Atlas, Orbit, Form, Signal.
- Visual (O2): richest Sonnet board — bento feature/wide/tiles, Dark, Copper TR, lightbox, masonry, cards, carousel, **missing-media** state. Hover/Focus are legitimate (buttons). 🔴 lightbox had no visible Close (only “Esc closes”) and no thumbnail strip — shipped controls dropped; 🟡 lightbox lacked dialog title/description; 🟡 13 glyph icons (↗ ← →); 🟡 no text props; artwork is image fill (no swap prop).
- Fixes (O8) on `OPUS / REVIEW / Gallery Grid` `355:13061`, set `355:13242`: 13 glyphs → `icon/arrow-up-right|arrow-left|arrow-right` instances keeping colour variables; text props Title/Index; lightbox gains header (title + fixture description), Close button styled like Sonnet's nav (icon/x), “1 / 4” counter, 4-thumbnail strip with the selected one ringed in primary. Compositions unchanged.
- New proposal-only capabilities: bento sizing, index numerals, open chip, lightbox dark staging.
- Feedback to Sonnet: restyle dialogs freely but keep every shipped control (close, counter, thumbnails); use icon instances.
- Verdict: **APPROVED (Opus-refined copy 355:13061)**.

### faq — Opus review (pass 2)

- Sonnet original: `340:12512`, set `SONNET / FAQ item` `340:12566` (Wide/Phone × Closed/Hover/Focus/Open) — untouched.
- React: `faq-section/FAQBlock.tsx` → `SectionAccordion`; layouts standard (2fr/3fr intro left), `faq-stacked` (centred intro above), `faq-reversed` (questions left). Fixture “Frequently asked questions”, 3 items.
- Visual (O2): correct disclosure model (answer only when Open), numbered questions, Dark / Copper TR / 375 all hold. 🔴 only the standard split was shown — named registry layouts `faq-stacked` and `faq-reversed` missing; 🟡 “+/−” glyphs; 🟡 no text props.
- Fixes (O8) on `OPUS / REVIEW / FAQ` `356:13245`, set `356:13324`: chevron-down/up instances (consistent with Careers) keeping colour variables; text props Number/Question/Answer; layout specimens `356:13508` (faq-stacked: centred intro, 760 list) and `356:13523` (faq-reversed: questions left, intro right) composed only from Sonnet's own heading + item instances. Fixed a FILL→HUG clipping in the stacked specimen.
- New proposal-only capabilities: question numbers, card-per-item surfaces (React: accordion rows).
- Feedback to Sonnet: show every named registry layout; icon instances for toggles.
- Verdict: **APPROVED (Opus-refined copy 356:13245)**.

### Plan 1 status

Services (pre-existing verified pilot, no Sonnet change) · Timeline ✅ `352:13498` · Gallery Grid ✅ `355:13061` · FAQ ✅ `356:13245`.

### about-hero — Opus review (pass 2)

- Sonnet original: `344:12909` (flat frames; 1440 Light/Dark, 375, 768 + Copper TR).
- React: `about-hero-section/AboutHeroSection.tsx` → SectionHeading + optional `mediaUrl` image.
- Visual (O2): arched media mask + split heading, media-first mobile, Dark and Copper TR all strong and consistent with the React structure. No visual or parity defects found.
- Structure: single-instance editorial section → flat frames acceptable; no shared SectionHeading instance (library-level note).
- Fixes: none.
- Verdict: **APPROVED (Sonnet original as-is)**.

### hero — Opus review (pass 2)

- Sonnet original: `344:13019` — untouched.
- React: `hero-section/HeroSection.tsx` + `HeroBlock.tsx`: layouts **default split** (copy 1.1fr / visual 1fr), **hero-centered** (copy centred, visual below), **hero-cover** (copy over image with `from-black/90 via-black/45 to-black/15` scrim, white text, rounded-xl, min-h 27rem); `StudioButton variant=default` “Explore my work ↗” when `actionUrl` (stories WithAction / CenteredIntroduction / FullWidthImage).
- Visual (O2): strong centred composition with browser-framed artwork; matches `hero-centered` (default fixture has no action — correct). 🔴 default split and `hero-cover` layouts missing; 🟡 no with-action state.
- Fixes (O8) on `OPUS / REVIEW / Hero` `357:13393`: specimens `357:13463` (default split + action) and `357:13487` (hero-cover + action) composed from Sonnet's own copy/stage; CTA = `MyDevStudio / StudioButton` default instance. Cover scrim and white text use raw black/white exactly as React's literal classes (documented media exception).
- Verdict: **APPROVED (Opus-refined copy 357:13393)**.

### about — Opus review (pass 2)

- Sonnet `344:12960` (flat). React `about-section/AboutSection.tsx` layout `about-editorial`: lead + details split. Visual: title demoted to mono eyebrow, description promoted to display statement, ruled “How I work” row — strong; Dark / Copper TR hold.
- Parity note: keep `title` as the real `h2` (styled as eyebrow) when implemented. No fixes. **Verdict: APPROVED (original, proposal hierarchy noted).**

### profile — Opus review (pass 2)

- Sonnet `344:13122` (flat). React profile view renders item media (180 px round) + value + body. Visual: strong identity card, Dark / Copper TR hold.
- Proposal: initials avatar (fixture has no image; React renders none), “BASED IN” label over the generic `value`. 🟡 library `MyDevStudio / Avatar` not reused — not swapped to avoid changing the 88 px primary circle. **Verdict: APPROVED (original, proposals labelled).**

### heading — Opus review (pass 2)

- Sonnet `344:13088`. Centred per fixture `alignment: center`; restrained accent rule; TR wraps cleanly. **Verdict: APPROVED (original).**

### text — Opus review (pass 2)

- Sonnet `344:13417`. Body 19 px / 150 %, 720 px measure — good long-form readability; paragraph breaks preserved. 🟡 paragraphs use `Sonnet/lead` instead of a body style (fold into ramp consolidation). **Verdict: APPROVED (original).**

### legal-text — Opus review (pass 2)

- Sonnet `344:13466`. Readable 19 px body, 790 px measure. Proposal: “ON THIS PAGE / §1” in-page index — React renders no item anchors; adopting it needs per-item ids and Hover/Focus on index links. **Verdict: APPROVED (original, proposal labelled).**

### team — Opus review (pass 2)

- Sonnet `344:13290`, set `344:13308`. React team view → static cards (180 px round media). 🔴 Hover (primary-flooded portrait) on static cards; 🟡 no text props; initials mark = proposal fallback.
- Fixes on `OPUS / REVIEW / Team` `359:16581`, set `359:16620`: Hover removed; props Initials/Role/Name/Bio. Compositions unchanged. **Verdict: APPROVED (Opus-refined).**

### table-of-contents — Opus review (pass 2)

- Sonnet `344:13540`, set `344:13550`. React `TableOfContents.tsx`: `<nav>` of `#id` anchor links. 🔴 no Focus on links; 🟡 glyph arrows; 🟡 4 illustrative entries vs fixture anchors “Introduction”, “Selected work”.
- Fixes on `OPUS / REVIEW / Table of Contents` `359:16707`, set `359:16766`: Default/Hover/**Focus** (2 px primary outline); `icon/arrow-right` instances; props Index/Label. **Verdict: APPROVED (Opus-refined).**

### quickstart — Opus review (pass 2)

- Sonnet `344:13669`, set `344:13691`. React renders steps with `<pre><code>` via ItemContent. Visual: terminal-style command blocks excellent (dark-on-light / light-on-dark inversion). 🔴 Hover on static steps; 🟡 Copy button not in React; 🟡 no text props.
- Fixes on `OPUS / REVIEW / Quickstart` `359:16863`, set `359:16902`: Hover removed; props Number/Step/Detail/Command; boolean `Show copy (proposal)` (off = shipped). **Verdict: APPROVED (Opus-refined).**

### Plan 2 status

All 10 reviewed: about-hero, about, heading, profile, text, legal-text approved as Sonnet originals; hero `357:13393`, team `359:16581`, table-of-contents `359:16707`, quickstart `359:16863` approved as Opus-refined copies.

### Plan 3 — Opus review (pass 2)

| Family | Sonnet | React contract checked | Findings | Fix / copy | Verdict |
| --- | --- | --- | --- | --- | --- |
| showcase | `344:14268` | gallery-view renderers; fixture Orbit + Signal | alternating editorial rows + index numerals, strong; 🟡 existing Showcase masters `271:7247` not reused (library-merge task) | — | APPROVED (original) |
| video | `344:14362` | `ItemMedia`: native `<video controls playsInline preload=none>`, poster, captions track | polished poster + play; Loading/Error/No-poster states; custom progress bar and “Try again” = proposal (React uses native controls) | — | APPROVED (original, proposals labelled) |
| youtube | `344:14457` | `WorkMedia` consent-before-load: “Load YouTube video” / “Unload video” | consent pattern modelled correctly; 🟡 label “Load player” ≠ shipped copy; 🟡 no loaded/“Unload video” state | `OPUS / REVIEW / YouTube` `360:13665`: label → “Load YouTube video” | APPROVED (Opus-refined); loaded state → Sonnet |
| instagram | `344:14543` | social work link; fixture 1 item | single post card, “View on Instagram ↗”, missing-image state | — | APPROVED (original) |
| pinterest | `344:14631` | social work link; fixture 1 item | portrait pin card, “Open pin ↗”, missing-image state | — | APPROVED (original) |
| blog-page | `344:14852` | `BlogPageSection` layout `blog-featured` split; `PostPreview` links | matches featured split (category = `value`, period, list); 🟡 no Hover/Focus specimens for post links | — | APPROVED (original); link states → Sonnet |
| posts-grid | `344:14966` | posts renderer; fixture 2 items | overlapping caption cards on artwork, distinctive; 🟡 10 “→” glyphs; 🟡 no Focus on post links | `OPUS / REVIEW / Posts Grid` `360:13751`: 10 glyphs → `icon/arrow-right` instances | APPROVED (Opus-refined); link states → Sonnet |
| clients | `344:15060` | clients view (gallery/masonry/carousel/cards; logos contain) | restrained two-up ruled logo strip — meets “no excessive badges” | — | APPROVED (original) |
| awards | `344:15134` | period / title / body | 1:1 with fixture; scannable year + divider | — | APPROVED (original) |

### Pass-2 summary

- Plans 1–3: **22/22 Sonnet families reviewed and approved** (12 as Sonnet originals, 10 as Opus-refined copies in the x −2200 column).
- Return to Sonnet (no Opus edit, needs creative input): YouTube loaded/“Unload video” state; Hover/Focus specimens for Blog Page and Posts Grid post links; reuse SectionHeading / Avatar / Showcase masters where it doesn't change the look; text props on every component set.
- Library decisions for the user: consolidate `Sonnet/*` and `MyDevStudio / Sections / Geist / *` type ramps; merge Showcase masters `271:7247` with Sonnet's Showcase.
- Not verified: runtime React behaviour; Code Connect.
- Sonnet now working on Plans 4 and 6 — Opus has not touched those areas; they are next once Sonnet hands off.

---

## Opus review — pass 3 (Sonnet Plan 6 built-in / preview areas)

Sonnet frames `359:14748`–`359:15547` (x 41 600–43 700). Compared against the GPT Work candidates (`331:*` sets) per plan: Sonnet is visually stronger in every family; GPT candidates remain the reference for state coverage. Opus copies in the x −2200 column.

**Batch structure:** 0 raw paints, 0 broken instances, `Sonnet/*` type throughout, Dark + Copper TR in all 10. 🔴 all flat frames — 0 component sets and 0 library instances (CV/Summary/About actions are not StudioButton instances). Only Reviews had a states frame.

| Area | Sonnet | React contract | Findings | Fix | Verdict |
| --- | --- | --- | --- | --- | --- |
| about-me | `359:14748` | `AboutMeSection`: about paragraphs, Résumé StudioButton outline + PDF icon (new tab), **SocialLinks** icon buttons (LinkedIn, Email, GitHub, Phone; 44 px) | identity plate (initials/name/role) is a strong proposal; 🔴 shipped SocialLinks missing | `OPUS / REVIEW / Built-in About Me` `362:14188`: social row of 4 `MyDevStudio / IconButton` outline instances with `icon/linkedin, mail, github ,phone`, 44 px targets, in all 5 compositions | APPROVED (Opus-refined) |
| cv-download | `359:14822` | `CVSection`: one full-width `StudioButton kind=download` “Download CV” | label + leading-download intent match; PDF preview card, heading and description are proposal additions; download-progress/failure states don't exist in React (native download) | — | APPROVED (original, proposals labelled) |
| education | `359:14931` | education items (period, degree, school, body) | strong year block + school accent; Dark/Copper hold | — | APPROVED (original) |
| experience | `359:14990` | `ExperienceItem`: company link, period, projects + skills | “Current” derivable from open end date; Selected-work panel maps to `experience.projects` | — | APPROVED (original) |
| portfolio-projects | `359:15069` | public project list | public-archive framing respects public-only content | — | APPROVED (original) |
| referrals | `359:15143` | `ReferralItem`: static Card figure, quote icon, blockquote, first-letter avatar, name + relationship; null when empty | large editorial pull-quote is a proposal composition (React: cards); two-letter monogram vs shipped single letter (🟡); no private data exposed | — | APPROVED (original, proposal labelled) |
| reviews | `359:15202` | owner queue: “N pending” Badge (role=status), Reject (subtle) / Approve StudioButtons, “Testimonial approved./rejected.”, “Couldn’t save your decision. Try again.”, empty + load-error with Refresh | queue, pending badge, empty and load-failure modelled well; 🔴 decision results and save error missing; 🟡 ✓ glyph | `OPUS / REVIEW / Built-in Reviews` `362:14392`: ✓ → `icon/check` instances (6); `States · decisions` `362:14526` — Approved, Rejected, Save error using shipped copy, built from Sonnet's ticket | APPROVED (Opus-refined) |
| skills | `359:15324` | `SkillCategoryItem`: gradient Card per category, 2 columns | ruled category rows with chips = proposal layout; readable, good mobile | — | APPROVED (original, proposal labelled) |
| summary | `359:15453` | links “Explore my work ↗”, “Download CV”, mailto contact, featured project link | CTAs and selected-work card match | — | APPROVED (original) |
| languages-preview | `359:15547` | preview of the `languages` source field (not a registry family) | compact pill rows; correct framing as preview | — | APPROVED (original) |

**Return to Sonnet:** build components (with text props) for repeated rows — skills chips, education/experience entries, review tickets; use StudioButton / IconButton instances for every action; single-letter referral avatar to match `ReferralItem`. **Plan 6 status:** 10/10 reviewed and approved (8 originals, 2 Opus-refined).

---

## Opus review — pass 4 (Sonnet update: Plan 4, Plan 7, Skills/Languages A)

**Status correction.** Sonnet's handoff (creative plan §Plan 4/6/7 records) supersedes earlier triage: GPT boards are ignored; superseded boards moved to page **Trash** `371:14881` (incl. `324:9042`, `324:9144`, `318:8455`, `306:7770`, `311:8026`); in-use components gathered in `371:14882`. OPUS boards were left in place.

**Canonical Project card: `318:8692`** (renamed back to `MyDevStudio / Proposals / Project card`). Reasons: used by current Projects `361:14288`; built on library masters (Card elevated, Badge, StudioButton, icon/arrow-right); real `Artwork` instance-swap over Showcase media; Compact mobile variant. Superseded: Sonnet `324:9144` (Trash, raster fills, no swap) and Opus copy `344:16607` (renamed “…superseded by canonical 318:8692”). Name is unique on the main page.

### Plan 4 — Opus review

Map: no design (user decision) — shipped `LocationMap` renders the real map; not reviewed.

| Family | Sonnet | React contract | Findings | Fix | Verdict |
| --- | --- | --- | --- | --- | --- |
| cta | `351:12821` | `CTASection` → StudioButton default + ArrowUpRight per linked item; body as detail | matches; hover/focus belong to StudioButton master | — | APPROVED (original) |
| contact-form | `352:12941` | `SectionContactView` → mailto ContactForm; null without email | honest mailto copy; focus / native-required / disabled-preview states — strong | — | APPROVED (original) |
| newsletter | `352:13200` | external Subscribe StudioButton to `actionUrl`; null without URL | correct — no fake field | — | APPROVED (original) |
| calendar-link | `352:13249` | links view; fixture title/body/url | “20 MIN” dial derived from description = proposal | — | APPROVED (original, proposal labelled) |
| pricing | `351:12870` | `PlanCards`: value, optional period, `details` with Check icon per row, outline StudioButton labelled **item.title** + ArrowUpRight | strong price hierarchy; featured inverse = proposal; 🔴 CTA “Commission this” ≠ item title; 🔴 checklist as one multi-line text with “✓” characters; 🟡 Hover on static card. “Billing explanation”: not applicable (fixture has no period) | `OPUS / REVIEW / Pricing` `374:8850`: CTA labels = item titles (13); Price tier master restructured into Feature 1–3 rows (icon/check + text, props Feature 1/2/3, Show feature 2/3), 10 instances migrated, 0 text ticks left; Hover removed | APPROVED (Opus-refined) |
| plans | `351:13005` | default `PlanCards` (same as pricing); `pricing-comparison` → `PlanComparison` table, rows = union of `details`, header cell “Features”, keyboard-scrollable | table rows correct; 🟡 header “INCLUDED” ≠ “Features”; cards renderer covered by the Pricing tier | `OPUS / REVIEW / Plans` `374:9036`: header → “Features” / “ÖZELLİKLER” (5) | APPROVED (Opus-refined) |
| shop-items | `351:13260` | collection cards: media, title, value | matches data; 🟡 Hover on static product. Sonnet gap “stock and empty”: **not applicable** — no stock field; null when no items/description | `OPUS / REVIEW / Shop Items` `374:9321`: Hover removed | APPROVED (Opus-refined) |
| menu | `351:13363` | collection: title, body, value | printed-menu sheet matches fields. Sonnet gap “categories, dietary, no-price”: **not applicable** (no schema fields; missing value simply omits price) | — | APPROVED (original) |
| contact-info | `352:13121` | links view: title + body (email not a link without url) | confident detail rows; 🟡 “@” text glyph. Link / missing-field gap: not applicable | `OPUS / REVIEW / Contact Info` `374:9423`: “@” → `icon/mail` (5) | APPROVED (Opus-refined) |

Return to Sonnet: use StudioButton instances for actions; do **not** design stock/category/dietary features without schema fields.

### Plan 7 — Opus review

Batch audit: 0 raw paints, 0 broken instances, 0 unstyled text across all seven boards; Light 1440 + 375, Dark 1440, 768 Light and Copper TR 375 present on each.

| Family | Sonnet | React contract | Findings | Fix | Verdict |
| --- | --- | --- | --- | --- | --- |
| accordion | `361:13685` | `SectionAccordion` → `SectionItemCard accordion`: `<details>/<summary>` with title + rotating **ChevronDown**; renderers accordion / cards / list | chaptered index composition is strong; 🔴 arrow-up/down ≠ shipped chevron; 🔴 closed index bound to `border` → near-invisible in Dark; 🟡 no hover/focus. 01/02 numerals are a proposal (React has none; decorative, `aria-hidden` when built). Cards/list renderers reuse the Card and list designs already approved | `OPUS / REVIEW / Accordion` `376:9036`: 10 icons → `icon/chevron-up/down` (colour vars kept); closed index → `muted-foreground` @55 % (all 5 specimens incl. Copper); `States · closed hover / keyboard focus` `376:15389` (muted row + foreground chevron; 2px primary ring + halo, `spacing/sm` inline padding) | APPROVED (Opus-refined) |
| tabs | `361:13779` | `SectionTabs`: tablist, selected tab, keyboard focus; renderers tabs / accordion / list | segmented control + panel card holds in all themes; selected = filled pill + weight (not colour-only); focus ring specimen present | — | APPROVED (original) |
| features | `361:13872` | `features-bento`: `@lg` 2 cols / `@3xl` 3 cols, lead media tile + supporting Card tiles | bento with atlas media lead, inverse + primary supporting tiles; Dark inverts supporting tiles correctly; Copper tiles legible | — | APPROVED (original) |
| stats | `361:13971` | statistics: value, title, body | ruled figure rows, first value in primary; Copper TR long labels fit | — | APPROVED (original) |
| testimonials | `361:14085` | `TestimonialCards`: quote, name, role | staggered light/inverse quote cards, initials avatars; mobile stacks cleanly | — | APPROVED (original) |
| custom | `361:14214` | `list` default; ten renderers (list, cards, gallery, masonry, carousel, accordion, tabs, timeline, steps, text) | list layout is clean in all themes. Sonnet gap “only list designed”: **not a blocker** — every other renderer is the shared view already approved for its own family (cards → Features/CTA, gallery/masonry/carousel → Gallery Grid, accordion → Accordion, tabs → Tabs, timeline → Timeline, steps → How To/Quickstart, text → Text). 🟡 hand-built rows, no instances | — | APPROVED (original); component follow-up below |
| projects | `361:14288` | `CollectionView type=projects` → `ItemContent`: media, value, period, body, link **“{title} ↗” only when `item.url` is safe and non-social** | uses canonical card `318:8692` (15 instances, Artwork swap, Featured + Compact); 🟡 fixture items have no category/url, so the “Editorial” badge and “View project” link can't be shown for them — the card had no way to hide either | Canonical card `318:8692`: added booleans `Show category#376:0` and `Show link#376:10` (default true, 18 layers wired, 9 variants) + description of the React rule. Existing instances unchanged | APPROVED (original); React gap logged |

**React gaps (code follow-up, not Figma):** project card category badge needs a data source (profile project `technologies`/category) or stays hidden; project link label is `{title} ↗` in React vs “View project” in the proposal — decide which wins before implementation.

### Skills / Languages — variant A (live-site based)

| Board | Findings | Verdict |
| --- | --- | --- |
| Skills A `367:14262` | follows the live site: 2-col category cards with tinted header wash and 174 `MyDevStudio / Tag` (Geist) instances; Dark and Copper TR legible; 0 raw paints / unstyled text. 🟡 Copper TR 375 shows 2 of 4 categories (label it as an excerpt or add the rest); 🟡 category card is a hand-built frame repeated 16× | APPROVED (original) |
| Languages A `367:14741` | icon tile (`icon/languages`) + name + level cards, 3-up desktop, stacked mobile; Copper TR translated levels; 0 raw paints | APPROVED (original) |

Variant B (`359:15324`, `359:15547`) kept unchanged as the editorial alternative.

**Return to Sonnet (Plan 7 + variant A):** promote repeated hand-built frames to components with text props — Skills A category card, Languages A item, Custom list row, Accordion chapter row (with Open/Closed × Default/Hover/Focus using the Opus states as spec). Use the new `Show category` / `Show link` toggles on Projects specimens when an item has no category or url.

**Status:** Plan 4 9/9 + Map N/A; Plan 7 7/7; variant A 2/2 — all approved. Plan 8 (global audit) is unblocked.

---

## Opus review — pass 5 (app sections, Plan 8 pass 2, token binding)

### New app sections (sections only, no page shell)

Structure on all four: 0 raw paints, 0 unstyled text, padding/radius bound; built from `MyDevStudio / Button`, `Badge`, `NativeSelect`, `Input`, `Separator`.

| Section | Sonnet | Code contract | Findings | Verdict |
| --- | --- | --- | --- | --- |
| Calendar | `389:8994` | `calendar-workspace.tsx`, `@shared/calendar` `CalendarGrid`, `DayAgenda`/`AgendaItem`, `EventRow` | 🔴 grid toolbar: missing Month/Week toggle (`aria-pressed`, selected = outline, other = ghost) and **Today** outline button; prev/next are **icon-only chevron** buttons (“Previous month”/“Next month” labels), not text. 🔴 month entries drawn as filled Badges; React `ItemSummary` = bordered block, **2 px left border** (primary for events, muted-foreground/60 for tasks), 11 px muted time above a truncated xs title, completed = line-through. 🔴 375: React shows a **count button** per day (ghost; outline when previewed) and a “Selected day items” list under the grid — not dots. 🟡 “Show” label before the source select; drag hint “Drag an item to another day to reschedule it.” under the toolbar; “Add task for this day” sits in the agenda **header** (top right), not at the bottom; agenda item = meta row (muted time + secondary source Badge) above the title — time is not primary/mono; “Edit task” outline button sits **below** the item card. 🟡 Google connection has 4 states (Connect Google Calendar · Google connected + Disconnect Google · Reconnect Google · “Google integration is unavailable on this deployment.”) — draw at least connected. Today = bold underlined date (`aria-current`), separate from selected-day tint | RETURN |
| Board list | `389:9596` | `TrelloBoardDirectory` | header gradient tile, icon tile, visibility Badge, line-clamped description, Open board (outline) / Open in Trello (ghost) match. 🟡 “Open in Trello” needs the trailing external-link icon; 🟡 hover = shadow-sm → shadow-md; empty state (`Empty`: inbox icon, “No open boards”, “Create a board for your next project.”, Create board) still to draw (known gap) | APPROVED (original) + empty state |
| Board | `389:9915` | `TrelloBoardWorkspace` | header gradient, Add list / Edit board / Open in Trello, horizontal list rail with count chip and “+ Add card” ghost all match. 🟡 375 header drops the “Open in Trello” ghost (React wraps it, does not hide it); 🟡 card hover = border primary/40; 🟡 TrelloCard and list column are frames — make them components | APPROVED (original) |
| Card detail | `389:10221` | edit dialog + `CardComments` | 🔴 composer: Label **“New comment”**, 2-row **Textarea**, button **“Post comment”** (disabled while empty) — Figma has single-line “Write a comment” / “Add comment”. 🟡 React comments show **author name + text only**; “· 2 days ago” is invented — remove or log as a React gap. 🟡 Description must be the Textarea component (known). States to add with the Turkish/Copper pass: “Loading comments…”, “No comments yet.”, “Could not load comments.” | RETURN (small) |

### Re-checks after Plan 8 pass 2

- **CTA `376:15325`** (replaces `351:12821`): larger headline, pale glass surface, StudioButton + caption; Dark/Copper TR hold. **APPROVED (original)** — my approval of `351:12821` is withdrawn.
- **Glow on 28 boards:** 593 `Glow` ellipses, every fill bound; renders as a smooth radial wash at 1:1. Spot-checked Accordion (Opus copy), Testimonials, Contact Form, CTA, Stats proof — no contrast loss. ✅
- **Stats proof `381:8998`:** Sans and Mono work. Serif: the code never defines `--font-serif` (only the fallback `var(--font-serif, Georgia, serif)` in `system-props.ts`), so **Source Serif 4 is a Figma-only value** under the user's rule → decision below.
- **Spacing binding claim confirmed** with a nuance: approved boards are bound (0–8 stragglers each: CTA 8, Contact Form 8, Tabs 6, Portfolio Projects 6, About Me Opus 4). The 15 Sonnet originals replaced by Opus copies are fully unbound and still on the main page (Timeline `340:11962`, Gallery `340:12206`, FAQ `340:12512`, Hero `344:13019`, Team `344:13290`, TOC `344:13540`, Quickstart `344:13669`, YouTube `344:14457`, Posts Grid `344:14966`, Pricing `351:12870`, Plans `351:13005`, Shop `351:13260`, About Me `359:14748`, Reviews `359:15202`, Accordion `361:13685`) plus my old `OPUS / REVIEW / Projects` `344:15670` (holds superseded set `344:16607`) → move to Trash so audits and the canonical set are unambiguous.

### Token-name rule (“same names as code, no Figma-only values”)

Matches code: spacing names/values in all three modes (Compact/Comfortable/Spacious = `data-spacing`), radius scale ×5 modes (= `--radius-scale` 0/0.5/1/1.5/9999), text sizes × Small/Base/Large (= `--text-scale`), `font/sans`, `font/mono`, easing.

| # | Finding | Fix |
| --- | --- | --- |
| 🔴 T1 | `border/thin`, `border/base`, `border/thick` are three variables all mapped to `var(--border-width)`; code has **one** `--border-width` switched by `data-border` thin/base/thick/none | one variable `border-width` (`var(--border-width)`) with modes Thin/Base/Thick/None = 1/2/3/0 |
| 🔴 T2 | `weight/light…bold` all map to `var(--font-weight)` (the single customizer value) | text roles use Tailwind weights: rename to `font-weight/medium` etc. → `var(--font-weight-medium)`; add one mode-switched `font-weight` only for the customizer |
| 🔴 T3 | `font/body` → `var(--font-family)`: name differs from code | rename `font-family`; Serif value = decision D1 |
| 🔴 T4 | 506 drop shadows without a style (42 styled). Most common `0 16 36 −14 @16 %` (×172), `0 14 32 −14` (×70), `0 20 44 −16` (×59) — none exist in code (`--shadow-xl` 0 8 16, `--shadow-2xl` 0 16 32, no spread, opacity × `--shadow-level`) | decision D2 — do not keep as Figma-only |
| 🔴 T5 | 583 pill radii `999` unbound; code has `--radius-full: 9999px` | add `radius/full` (`var(--radius-full)`, 9999 in every mode) and bind |
| 🔴 T6 | radii 18/20/22/24/28/32/36 and spacings 80–120 have no code token. `SectionFrame` tops out at `py-(--spacing-3xl)` | snap radii to `radius/xl`/`2xl`, section padding to `spacing/3xl`; screenshot each snapped board |
| 🟡 T7 | `MyDevStudio · Layout` contains a `radius/xl` alias (duplicate of the Radius collection) | remove after rebinding |
| 🟡 T8 | `duration/fast-ms` etc. vs code `--transition-fast/medium/slow` | rename `transition/fast/medium/slow` |

**Decisions for the user**

- **D1 Serif:** define `--font-serif` in code (then Figma uses that family), or use Georgia in Figma to match today's fallback.
- **D2 Shadows:** snap Figma to `shadow/xl`/`shadow/2xl` (flatter, matches code now) **or** add an elevation token in code first (e.g. `--shadow-card` = the 16/36/−14 shadow) and bind Figma to it. Recommendation: add the token in code — the soft negative-spread shadow is a large part of the approved look.

**Status:** Calendar and Card detail returned; Board list and Board approved with follow-ups; CTA approved; token rule has six red items (T1–T6).

**D2 resolved (user, 2026-12-05): use the existing code shadows.** Figma `shadow/xs…2xl` already equal `tailwind.css` at `--shadow-level: 1` (default, `data-shadow="soft"`). Snap custom shadows: `16/36/−14 @16%` ×172 → `shadow/xl`; `14/32/−14 @14%` ×70 → `shadow/xl`; `20/44/−16 @18%`, `24/56/−18 @24%`, `28/48/−14 @32%` → `shadow/2xl`; `4/12/−4 @10%` → `shadow/lg`; `2/4/0 @6%` → `shadow/md`; `1/2/0 @5%`, `1/3/0 @10%` → `shadow/sm`. `0/8/2 @70%` (×5) is not elevation — check whether it is a focus halo and leave it on the focus spec. Remove the Figma-only style `shadow` (0 4 6 @9%, no `--shadow` in code). Screenshot before/after on Pricing, Testimonials, CTA and Board list; if cards lose their lift, raise one step (xl → 2xl), never back to a custom value.

**Elevation rule (corrected 2026-12-05, supersedes the size-matched snap above):** pick a shadow by role, not by blur size. Cards and repeated panels: `shadow/sm` (code `Card variant="elevated"` = `shadow-sm`) or none, separated by their border (DESIGN.md › Elevation). Hover and popovers/menus: `shadow/md`. Lead or floating panels and side-by-side site windows: `shadow/lg` at most. `shadow/xl` and `shadow/2xl` only for true overlays: dialogs, the floating Studio Chat and its launcher, and chart tooltips (the only code uses). The earlier mapping of `16/36/−14` and `14/32/−14` to `shadow/xl`, and of the larger shadows to `shadow/2xl`, was wrong. The user had every `shadow/xl` replaced with `shadow/lg`; the 220 `shadow/2xl` uses still need a by-role review.

**Shadow level, how the code actually resolves it (checked 2026-12-05).**

- `tailwind.css` is `@theme inline`, so the `shadow-*` utilities (83 uses in `packages/ui`) compile the formula itself: `0 8px 16px rgb(0 0 0 / calc(0.16 * var(--shadow-level)))`. Only `--shadow-level` changes them at runtime.
- `--shadow-level`: `:root` 1 (`primitives.css`); `data-shadow` none 0 · soft 1 · medium 2 · strong 3 · subtle 1. Customizer options (`config/src/theme/index.ts`): none, soft, subtle, medium, strong, deep; default soft.
- So for utilities: subtle = soft, and **deep has no CSS rule** (= soft). `minimal`, `pronounced`, `dramatic` blocks are not offered by the customizer (dead CSS).
- The fixed `--shadow-*` values in `primitives.css` (Tailwind defaults) and the `data-shadow="subtle"` overrides only reach the 5 direct `var(--shadow-*)` uses, which therefore render differently from the utilities.
- Figma: `shadow/xs…2xl` = utilities at level 1 → correct for the default. Optional: a `MyDevStudio · Shadow` collection with `shadow-level` (`var(--shadow-level)`), modes None/Soft/Medium/Strong = 0/1/2/3, used for a customizer proof board; do not draw subtle/deep separately until the code gives them distinct values.
- Code follow-ups (not done): give `deep` a level or drop it from options; drop or wire the dead blocks; make `primitives.css` `--shadow-*` match `tailwind.css` (or remove them) so `var()` users match utilities.

### Library: `MyDevStudio / Background` (Opus, 2026-12-05)

- Component set `398:8978` = `packages/ui/src/layout/background/Background.tsx`. Variants **Effect** None/Aurora × **Surface** Default (`background`)/Card/Muted/Transparent (= `variant`).
- Aurora built from `background.css`: washes at 76% 28% (primary 20% → transparent 61%) and 18% −10% (primary 10% → 53%), farthest-corner geometry; 22px dot grid (primary 23%, Ø1.75) masked by ellipse at 77% 42% → 70%. Colour = `primary` (follows Light/Dark/palettes); masks are alpha-only (no colour token). Washes scale with the instance; dots keep 22px spacing up to 1980×1100.
- Review board `398:8979`: 1440 Light, 1440 Dark, 375 Copper TR, 375 Light — all legible.
- Plugin limits found: bound gradient stops force alpha 1; PATTERN fills cannot be set → mask + solid-bound fill, single vector for dots.
- Not verified: side-by-side with the live home hero (browser busy). Not drawn: mesh, orbs, grid, spotlight, waves, grain; `pattern`/`overlay`/`gradient` props.
- Sections not changed yet (user: later). The 593 `Glow` ellipses remain until then.
- Moved into the library: frame `13 · Masters / Background` `401:4743` (MyDevStudio UI page, below `08 · Masters`), variants renamed to code props `effect` (none|aurora) × `variant` (default|card|muted|transparent), resized to 720×360, labelled.
- Code Connect: `packages/ui/src/layout/background/Background.figma.ts` (matches `figma.config.json` include; Biome clean). Publishing through the Figma MCP was refused (“code connections only in Organization/Enterprise libraries”); the existing Card mapping was published by the Figma GitHub integration (`figma[bot]`), so this one goes live when the file is committed and pushed. Not committed.

## Opus review — pass 6 (Sections page `287:7464` after reorganisation, 2026-12-05)

Scope: open quality gaps on completed families; no rebuilds, no Sonnet in-progress families (text, legal-text, TOC original, showcase, instagram, pinterest, clients, pricing, plans, shop-items, menu, contact-info, built-in education/experience/portfolio/reviews/skills, accordion, custom), no Header/Footer/Chat.

### Batch audit (59 family containers, read-only)

- Colour fills/strokes: bound everywhere (2–5 raw per family = container labels only), except Projects (112 raw, inside the superseded container `344:15670`).
- Text styles: every Opus/Sonnet approved board is styled **except the 8 Plan 5 Opus boards** (409 text layers, 0 styles, 0 font variables) and the superseded Projects container. Built-in Skills (204 unstyled chips) is Sonnet in-progress → not touched.
- Unbound spacing/radius remaining is mainly 999 pill radii (T5, waits for `radius/full`) and off-scale values (T6).

### Fixes made (no visual change; Studies `344:13196` before/after screenshots identical)

Boards: Careers `340:12737`, Dashboard `342:12367`, How To `343:12411`, Property `344:12465`, Social Links `344:12725`, Studies `344:13196`, Technical Skills `344:14156`, Work Experience `344:14704`.

- 71 text layers (Geist Regular 16/150%) → text style `Code/Text/base`.
- 338 remaining text layers: `fontFamily` bound to `font/body` (Geist) or `font/mono` (Geist Mono); 94 on-scale sizes bound to `text/xs…3xl`.
- 8 more padding/gap values bound to `spacing/*` (bind-then-verify; 0 reverted).
- Shadows on these boards: only focus specimens (ring + shadow) and Glow layer blurs — nothing to snap.

### Still open (not changed)

- 🟡 **Off-scale type on Plan 5 Opus boards** (315 layers): 11, 15, 17, 19, 22, 26, 28, 32–64 px. Code check: `sections/styles.ts` folio sections use `h2 clamp(27px,3vw,42px)`, `h3 19px`, `p/li/dd 15px` — so **15 and 19 are code values** without a Figma token, while **52/56/64 px titles exceed the code maximum (42 px at 1440)**. Decision for the user: add `text/[15]`/`[19]`/heading tokens to the Type collection (token owner), and either accept 52–64 px titles as art direction (React gap) or scale them to 42 px.
- 🔴 **`MyDevStudio / StudioButton` `118:1103` uses Inter** (Medium/Semi Bold 14, no style, no font variable); code inherits `--font-body` (Geist). Visible inside Hero Opus `357:13393` and every StudioButton instance. Fix on the master (bind `font/body`, `text/sm`) — library owner; reflows button widths, so screenshot boards that use it afterwards.
- 🟡 40 px padding ×32 on Plan 5 Opus boards (paddingRight/Bottom or wrap gaps) — no code token; snap with T6.
- 🟡 Accordion Opus `376:9036`: two state annotations unstyled (documentation, acceptable).
- Projects superseded container `344:15670` (156 unstyled, 112 raw): move to Trash once the user confirms `344:16607` is not needed.
- Not verified this pass: 768 widths, Turkish copy, runtime React; StudioButton reflow.

## Opus review — pass 7 (Sonnet "Fixes after Opus review pass 5")

Structure on all four app sections: 0 raw paints, 0 unstyled shadows, built from library Button/Badge/NativeSelect/Input/Textarea/Separator. Only unstyled text is inside library Button/Badge/NativeSelect instances (master issue, see StudioButton finding in pass 6).

| Section | Checked | Findings | Verdict |
| --- | --- | --- | --- |
| Calendar `389:8994` | screenshot 1440 L/D + 375; React `calendar-grid.tsx` | ✅ Month/Week toggle, Today, icon-only chevrons (named Previous/Next), 2 px accent entries, completed strike-through, phone count buttons + selected-day list. 🟡 entry type: React `time` = `text-[11px]` muted, title = `text-xs font-medium`, box `rounded-md` (6), `px-2 py-1.5`; Figma = 14 Medium for both, radius 8 → cells heavier than the app. `Code/Text/xs` (12) exists; bind title to `text/xs`, time to 11 px muted (no token — same gap as 15/19 px). Not drawn: week view, task dialog, loading/error (known). | **APPROVED** with 🟡 follow-up |
| Card detail `389:10221` | screenshot 1440 L/D + 375; React `TrelloCardComments.tsx` | ✅ “New comment” Label, Textarea ×2, disabled “Post comment”, invented timestamps removed. 🟡 comment item: React `rounded-lg border border-border bg-muted/40 p-3`, author in `<strong>` (foreground, bold); Figma = no border, `muted` at 100 %, author `Label` in muted-foreground → add border, muted 40 %, author foreground semibold. Loading/empty/error states still to draw (known). | **APPROVED** with 🟡 follow-up |
| Board list `389:9596` | screenshot | ✅ external-link icon, empty state (`No open boards`, inbox, Create board), phone layout. 🟡 the caption “State shown when there are no boards” sits inside the product card at heading size — make it an annotation outside the specimen. Icon leading vs React trailing (library Button gap, known). | **APPROVED** |
| Board `389:9915` | screenshot | ✅ 375 keeps Open in Trello. 🟡 1440 L/D “Open in Trello” has no external-link icon while 375 and Board list do — make consistent. 🟡 header `from-primary/10 to-card` gradient barely visible at 1440 Light. Hover + TrelloCard/list components still open (known). | **APPROVED** |

**Shadows on `Sections` (verified):** 877 drop-shadow layers; **815 linked** (`shadow/xl` 662, `shadow/2xl` 148, `shadow/lg` 5). Remaining 62: 35 combined with inner shadow, 7 focus halos, 5 `0/8/2 @70`, 1 `0/0/5 @25`, and **15 × `0 10 24 0 @14` not mentioned in the handoff** → link to `shadow/xl`. Spot-check Timeline Opus `352:13498` after the change: elevation still reads, no harsh edges. ✅ Open: `MyDevStudio UI` page not swept; delete the Figma-only `shadow` style once unused.

**Still not done (carried):** T1–T8, D1, components for Skills A card / Languages A item / Custom row / Accordion row, StudioButton/Button/Badge masters in Inter (pass 6), 16 superseded boards now paired in families (acceptable as history if labelled).

---

## Pass 8 — remaining section and component work (handoff §12, 2026-12-06)

Owner: Opus (handoff supersedes earlier ownership). All changes are on page `Sections` `287:7464` unless noted. Screenshots were checked after each change: Light, Dark, Copper TR where the board has them.

| Item | Result | Nodes |
| --- | --- | --- |
| Skills A category card | ✅ New component `MyDevStudio / Sections / Skills A / Category card` (Title prop, up to 14 Tag instances; unused tags hidden). 18 hand-built frames replaced in place; Light/Dark/Copper TR unchanged visually. | `599:44771`, board `367:14262` |
| Languages A item | ✅ New component `… / Languages A / Item` (Language, Level props). 15 frames replaced. | `599:46184`, board `367:14741` |
| Custom list row | ✅ New component `… / Custom / List row` (Title, Body props). 10 frames replaced; padding kept per viewport. | `599:46375`, board `361:14214` |
| Accordion chapter row | ✅ New set `… / Accordion / Chapter row`: Size (Desktop/Phone) × Open × State (Default/Hover/Focus) = 12 variants; Number, Title, Body props; hover = muted fill, focus = 2px primary ring (Opus spec `376:15389`). 10 chapters + 2 state specimens on the approved Opus board replaced. Sonnet original `361:13685` left as history. | `604:6716`, board `376:9036` |
| Trello card + list column | ✅ New `MyDevStudio / Apps / Trello / Card` (Title, Description, Show description) and `… / List column` (List title, count badge, 3 cards, Add card). 12 columns in Board 1440 L/D + 375 replaced. | `618:26591`, `618:26616`, board `389:9915` |
| Calendar entry type | ✅ 15 entries: title `Code/Text/xs` Geist Medium (foreground), time `Code/Text/xs` muted, radius `radius/md`, padding `spacing/s` × 6px (no 6px token — React `py-1.5`). | `389:8994` |
| Calendar week view, task dialog, loading, error | ✅ New board `APP / Calendar / States`: week view (Time column, No time row, hourly rows, today marked), Edit task dialog 1440 and Add task + save failure 375 (library Dialog with Body/Actions slots, Label/Input/Textarea/Checkbox/Button), Loading + Google not connected, Load error + Google expired (Alert). Copy from `calendar-workspace.tsx`, `task-form.tsx`, `calendar.ts`. | `604:44050` (`604:44554`, `612:6863`, `612:7011`, `612:7158`, `612:7376`) |
| Card detail comments | ✅ Comment items: border, `muted` 40%, author Geist Bold foreground, body `Code/Text/sm` (React `TrelloBoardWorkspace`). New board `APP / Card detail / Comment states`: Loading comments…, No comments yet. (composer kept), Could not load comments. + Reload comments. | `389:10221`, `618:7058` |
| Board list caption | ✅ Moved out of the product card as a mono annotation above it (3 frames). | `389:9596` |
| Board "Open in Trello" | ✅ external-link icon on 1440 Light/Dark (matches 375 and Board list). | `389:9915` |
| Superseded Projects | ✅ Container `344:15670` (incl. set `344:16607`, all 15 uses inside it) moved to Trash, renamed `SUPERSEDED · …`. Canonical card `318:8692` unchanged. | Trash `371:14881` |
| Map | N/A — user decision: real `LocationMap` component, no mockup. | — |
| Alternate renderer layouts (custom) | Not a blocker — each renderer is the approved view of its own family (pass 4). | — |
| Timeline | Approved Opus copy `352:13498` stays the creative direction; masters `306:7770` stay the structure reference. No change. | — |

**Fix found while verifying:** paints bound with a placeholder colour kept that colour in other theme modes (Calendar Dark entries, Card detail Dark comments). 32 paints were re-bound from their resolved value, and Dark was re-checked.

**Still open (foundations, deferred per handoff §13):**

- T1–T8 and D1.
- StudioButton, Button and Dialog masters still render in Inter, which shows in the new dialogs.
- No 6px or 11px tokens.
- Trello card hover/drag state not drawn (React uses keyboard/menu move, see the app plan).

**T1–T8 status (2026-12-06):** T1, T2, T3, T5, T6, T7 and T8 are done, and T4 was done earlier. D1 is decided (Georgia in code; Figma uses Source Serif 4 as a stand-in because Georgia is not installed). Details are in the §13 execution log of `2026-12-05-figma-effects-foundations-followups.md`.
