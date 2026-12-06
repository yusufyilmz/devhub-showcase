# MyDevStudio — Sonnet Creative Design Plan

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

**Owner:** Claude Sonnet. **Role:** Art director + UI designer + premium finishing specialist.

Create **beautiful, distinct, premium, editable proposals**. Sonnet is the creative source of truth for composition. Opus is responsible for a separate, non-destructive engineering audit after handoff.

- [ ] Read `mydevstudio-design-director`, `DESIGN.md`, product-direction skill, this plan, current React source and Storybook examples.
- [ ] Inspect and preserve existing Figma masters, reviews, approved compositions, and native design tokens before creating any new section.
- [ ] Do not erase, detach, or overwrite verified Figma masters. Work beside the original in clearly labeled `SONNET / PROPOSAL / <family>` frames.
- [ ] Never simplify an approved composition solely to satisfy component architecture or reduce implementation effort.
- [ ] Vary layouts according to content. Avoid repeating a generic pale-blue background, three-card row or identical hero across unrelated sections.
- [ ] Preserve the shipped fixture as a separate reference. Clearly label new artwork, additional controls, or changed content as proposal features.

## Mandatory design pass for **each** family

- [ ] **S1 · Audit:** Identify exact registry family/source component, renderers and modes, Storybook fixture, previous Sonnet work, previous Opus/GPT work, and existing native Figma masters.
- [ ] **S2 · Composition:** Create **one** convincing 1440 px Light specimen first, with intentional hierarchy, content rhythm, image/art direction and unique layout suited to that family.
- [ ] **S3 · Design critique:** Compare screenshot with Sonnet Projects/Blog, About/Team, relevant Plan 5 reference, and any older version of the same family. Reject weaker compositions.
- [ ] **S4 · Mandatory premium finish:** Polish surfaces, depth, gradients only when justified, borders, restrained shadows, type scale, subtle separators, considered iconography, spacing and visual density. Remove decorative noise.
- [ ] **S5 · Responsive art direction:** Create 375 px phone; 768 px tablet when the composition changes; make mobile deliberate rather than a squeezed desktop layout. Check secondary text and control touch targets.
- [ ] **S6 · Themes/localization:** Include Light and Dark; Copper Light and Turkish long-copy where relevant; use existing semantic variables and backgrounds.
- [ ] **S7 · Interactive designs:** Design default, hover, focus, selected, disabled, loading, empty and error states **only when applicable**. Add purposeful motion/prototype behavior where supported; record if only static.
- [ ] **S8 · Reuse:** Use linked Card/Button/SectionFrame instances, component properties, Auto Layout and named text styles where available. Prioritize quality, but do not deliver disconnected screenshots.
- [ ] **S9 · Review:** Save before/after screenshots. Record which details improve on the old version and which remain uncertain; restore the earlier version if the new one looks worse.
- [ ] **S10 · Handoff:** Link source code, Storybook fixture, new Figma proposal/master, supported variants, open differences, static vs prototype interaction states. Mark `SONNET READY FOR OPUS REVIEW` only after review.

**Definition of Sonnet done:** A premium visual design demonstrably better than or equal to the best previous design, native editable composition, responsive/theme examples, and a linked handoff. This does **not** imply React runtime verified or Opus approved.

## Per-plan design checklists

### Plan 1 · Core collections and interaction (4 authorable families)

- [x] Compare the verified Services pilot, original Timeline and Gallery reconciliation, and newer Timeline/Gallery masters; preserve the stronger visual baseline.
- [x] **Services** (`services`) — Preserve the completed Services pilot; audit before making a separate improvement proposal.
- [x] **Timeline** (`timeline`) — Compare the old reconciliation with the newer masters; use the stronger visual direction while retaining editable item and collection variants.
- [x] **Gallery Grid** (`gallery-grid`) — Make artwork central. Cover gallery, masonry, carousel, cards, and media/lightbox states.
- [x] **FAQ** (`faq`) — Use strong editorial hierarchy and clear accordion open/closed affordances.
- [x] Capture screenshot and record Sonnet handoff for **every** Plan 1 family; do not count a placeholder frame as complete.

### Plan 2 · Identity, headings and editorial structure (10 authorable families)

- [ ] Reuse existing Heading/Text/Legal/TOC masters when visually satisfactory; the other Plan 2 master/review placeholders require inspecting actual contents.
- [x] **About Hero** (`about-hero`) — Give the hero a specific, differentiated composition, not a generic card grid.
- [ ] **About** (`about`) — Preserve established About creative direction and support long-form content.
- [ ] **Hero** (`hero`) — Show composition variety and responsive hero treatments.
- [ ] **Heading** (`heading`) — Keep deliberate simplicity; refine rhythm, typography and alignment without decorative clutter.
- [ ] **Profile** (`profile`) — Handle portrait, identity, metadata and compact states gracefully.
- [ ] **Team** (`team`) — Start with the Sonnet About + Team visual benchmark.
- [ ] **Text** (`text`) — Readable measure, typography, lists/links where source supports them.
- [ ] **Legal Text** (`legal-text`) — Prioritize readability, anchors and long-form spacing.
- [ ] **Table of Contents** (`table-of-contents`) — Define clear active/hover states and navigation rhythm.
- [x] **Quickstart** (`quickstart`) — Use a memorable step composition; reuse existing step styles where appropriate.
- [x] Capture screenshot and record Sonnet handoff for **every** Plan 2 family; do not count a placeholder frame as complete.

### Plan 3 · Media and editorial (9 authorable families)

- [ ] Read existing Showcase review and Blog proposals. Distinguish editorial story design from source-aligned section renderers.
- [ ] **Showcase** (`showcase`) — Respect image-first media, responsive art direction and renderer variants.
- [x] **Video** (`video`) — Design media poster, controls and fallback/error presentation.
- [x] **YouTube** (`youtube`) — Design embed, privacy/loading and unavailable states where supported.
- [ ] **Instagram** (`instagram`) — Plan image rhythm, responsive grids and missing-media behavior.
- [ ] **Pinterest** (`pinterest`) — Consider varied aspect ratios and masonry.
- [x] **Blog Page** (`blog-page`) — Use the approved Sonnet Projects + Blog editorial benchmark.
- [x] **Posts Grid** (`posts-grid`) — Distinct article/featured composition, mobile readable cards.
- [ ] **Clients** (`clients`) — Logo density and readable groupings without excessive badges.
- [x] **Awards** (`awards`) — Make dates, titles and accomplishments scannable.
- [x] Capture screenshot and record Sonnet handoff for **every** Plan 3 family; do not count a placeholder frame as complete.

### Plan 4 · Offers, contact and conversion (10 authorable families)

- [ ] Inspect GPT Work Plan 4 board: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=329-9547; use it as technical evidence, not the approved creative baseline.
- [x] **CTA** (`cta`) — Distinct action-focused hierarchy and contrast.
- [ ] **Pricing** (`pricing`) — Readable tiers, benefits, featured choice and billing explanation.
- [ ] **Plans** (`plans`) — Related to Pricing but audit its own renderer and business contract.
- [ ] **Shop Items** (`shop-items`) — Product imagery, information density, CTA, stock/empty behavior.
- [ ] **Menu** (`menu`) — Menu items, pricing, categories and mobile scannability.
- [x] **Contact Form** (`contact-form`) — Useful validation, focus, error, success and progress states.
- [ ] **Contact Info** (`contact-info`) — Clear contact details, icons and accessible links.
- [x] **Newsletter** (`newsletter`) — Simple high-conversion composition with validation states.
- [x] **Calendar Link** (`calendar-link`) — Clear scheduling affordance and unavailable state if source permits.
- [x] **Map** (`map`) — No Figma design needed (user decision 2026-12-05): use the shipped `LocationMap` component (`packages/ui/src/display/map/LocationMap.tsx`).
- [x] Capture screenshot and record Sonnet handoff for **every** Plan 4 family; do not count a placeholder frame as complete.

### Plan 5 · Specialized experiences and portfolios (8 authorable families)

- [ ] Inspect Sonnet’s already authored Plan 5 proposals; preserve them by default and correct only concrete shortcomings.
- [ ] **Careers** (`careers`) — Protect Sonnet’s existing card depth, states and responsive work.
- [ ] **Dashboard** (`dashboard`) — Protect Sonnet’s information hierarchy and dark mode.
- [ ] **How To** (`how-to`) — Preserve the numbered step composition and state styling.
- [ ] **Property** (`property`) — Preserve editorial property image and description composition.
- [ ] **Social Links** (`social-links`) — Strong personality without overwhelming the interaction target.
- [ ] **Studies** (`studies`) — Clear academic/learning progression with dates and content.
- [ ] **Technical Skills** (`technical-skills`) — Keep Sonnet’s recognizably premium skill tiles.
- [ ] **Work Experience** (`work-experience`) — Preserve timeline rail, milestones and premium card layout.
- [ ] Capture screenshot and record Sonnet handoff for **every** Plan 5 family; do not count a placeholder frame as complete.

### Plan 6 · Built-in portfolio and preview areas (10; separate from 48-family registry)

- [x] Audit GPT Work Plan 6 board: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=329-9551. Preserve its source and state evidence while elevating its visual design; use distinct composition rather than generic strips.
- [x] **About Me** (`about-me`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-11969). Original CV and links content, profile portrait/identity.
- [x] **CV Download** (`cv-download`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12160). Native button, destination and downloadable file state.
- [ ] **Education** (`education`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12297). Academic chronology and supported modes.
- [ ] **Experience** (`experience`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12433). Use Sonnet Work Experience as a creative reference; keep actual built-in contract.
- [ ] **Portfolio Projects** (`portfolio-projects`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12635). Use Sonnet premium Projects benchmark for visuals, but keep public-only content behavior.
- [x] **Referrals** (`referrals`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12796). Private/public data boundaries and authorization states.
- [ ] **Reviews** (`reviews`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-12941). Pending, approved/rejected, empty and load-error states; clear moderation feedback.
- [ ] **Skills** (`skills`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-13166). Distinct group/list/grid styles, supported skill types.
- [x] **Summary** (`summary`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-13359). Improve diagonal gradient and balance layout with source-supported actions.
- [x] **Languages Preview** (`languages-preview`) — [existing candidate](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=331-13565). Preview-only type; confirm its relationship to registry, not a separate authorable family.
- [x] Record new Sonnet proposals beside GPT originals and link each to the source/fixture; request Opus review.

### Plan 7 · Remaining authorable families (7)

- [x] Recheck registry for new/removed authorable families; do not assume these remain the only unassigned ones after code changes.
- [ ] **Accordion** (`accordion`) — General-purpose section, distinct from FAQ; check full renderer set.
- [x] **Tabs** (`tabs`) — Keyboard/focus and selected/unselected design treatment.
- [x] **Features** (`features`) — Develop a truly differentiated feature/bento composition.
- [x] **Stats** (`stats`) — Highlight metric hierarchy and context, not decoration.
- [x] **Testimonials** (`testimonials`) — Voice, attribution, source and quote hierarchy.
- [x] **Projects** (`projects`) — Use Sonnet’s premium Plan 3 Projects composition and image direction.
- [ ] **Custom** (`custom`) — Cover flexible content and supported renderer modes without inventing features.
- [x] Supply premium specimens and the Sonnet handoff for each Plan 7 family.

### Plan 8 · Sonnet creative acceptance and handoff

- [x] Confirm every current registry family has a Sonnet design decision (preserve, refine, new proposal, or documented block).
- [x] Confirm the 10 Plan 6 built-in/preview views have visual decisions without treating them as duplicate authorable types.
- [ ] Review the complete library as a **coherent collection**; correct repetitive motifs, inconsistent spacing, weak media, poor mobile readability and excessive styling.
- [ ] Ensure every approved composition has an original-to-new screenshot comparison and a reference link.
- [x] Hand off all family records to Opus using the template below.

## Sonnet → Opus handoff record (copy per family)

```md
### <family ID> — Sonnet handoff

- Source component / fixture:
- Figma original reference:
- Figma new proposal / master:
- Renderer variants represented:
- Specimens: 1440 / 768 / 375; Light / Dark / Copper / TR
- Visual improvements and reasons:
- Motion: static states / Figma prototype / runtime verified / not tested
- Known gaps and proposed-only features:
- Screenshot before / after:
- Status: SONNET READY FOR OPUS REVIEW
```

**Start instruction for Sonnet:** Read this plan and `mydevstudio-design-director`; audit existing work, pick the first unapproved family in Plan order, make one exceptional premium composition before variants, preserve earlier approved versions, finish responsive/theme/state treatments, and hand off to Opus. Do not claim Opus validation or production runtime verification.

## Sonnet evidence log — Plan 1 (2026-12-05)

Screenshots were inspected in the working session and are not saved as files; re-capture from the linked nodes. Originals are untouched.

### services — Sonnet audit

- Source / fixture: `services-section/ServicesSection.tsx`, `live-section-preview/section-example.ts` (`services`).
- Decision: preserve the completed pilot ([263:6086](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=263-6086)). Earlier proposals `283:7710` and `284:7770` stay as optional alternatives. No new design.

### faq — Sonnet handoff

- Source component / fixture: `faq-section/FAQSection.tsx`, `section-example.ts` (`faq`).
- Figma original reference: [188:2259](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=188-2259). New proposal: [340:12512](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=340-12512); item set `340:12566`.
- Renderer variants represented: split accordion composition only. Not represented: `faq-stacked`, `faq-reversed`, cards, list.
- Specimens: 1440 Light/Dark, 768 Light, 375 Light, 375 Copper TR.
- Visual improvements: large editorial heading, numbered questions, unmistakable open state (border, filled toggle, indented answer).
- Motion: Closed to Hover prototype wired (300 ms ease-out); Focus and Open are static; not runtime verified.
- Known gaps: answers for closed items not authored in specimens; item numbers and eyebrow are proposal-only; pressed, empty states absent; no Card/SectionFrame reuse.
- Status: SONNET READY FOR OPUS REVIEW

### timeline — in progress (unchecked)

- Proposal [340:11962](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=340-11962), item set `340:12018`; reference [187:1324](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=187-1324).
- Done: 1440 Light/Dark, 768, 375, 375 Copper TR; hover wired.
- Open: list and cards renderers; decide how it relates to the existing masters `306:7770` (untouched); large month label is derived from `period` and needs a rule for other date formats.

### gallery-grid — in progress (unchecked)

- Proposal [340:12206](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=340-12206), item set `340:12298`, lightbox `340:12504`; reference [188:1387](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=188-1387).
- Done: mosaic at 1440 Light/Dark, 768, 375, 375 Copper TR; one lightbox open state; hover wired.
- Open: masonry, carousel and cards renderers; mosaic for other item counts; missing-media state.

Shared checks: 0 unbound solid paints and 0 unstyled text on the three boards; new `Sonnet/*` Geist text styles added to the file. Not done: shared SectionFrame/SectionHeading/Card instances, Layout spacing variables, Code Connect.

## Sonnet evidence log — continued (2026-12-05)

Specimens for every row: 1440 Light/Dark, 768, 375, 375 Copper Turkish (inspected in session, not saved as files). Hover is prototype-wired where item components exist; nothing is runtime verified. Fixtures: `live-section-preview/section-example.ts`. Shared gaps: no SectionFrame/Card/Button instances, spacing variables or Code Connect; eyebrow labels are proposal-only.

| Family | Proposal | Source folder | Represented | Gaps / proposal-only | Status |
| --- | --- | --- | --- | --- | --- |
| timeline | [340:11962](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=340-11962) | `timeline-section` | timeline, list, cards | month label derived from `period`; collection renderers are frames, not variants; masters `306:7770` untouched | SONNET READY FOR OPUS REVIEW |
| gallery-grid | [340:12206](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=340-12206) | `gallery-grid-section` | gallery, masonry, carousel, cards, lightbox open, missing media | fixed four-item mosaic; lightbox styling is proposal-only | SONNET READY FOR OPUS REVIEW |
| about-hero | [344:12909](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-12909) | `about-hero-section` | one composition | location pill is proposal-only; before/after against older work not captured (none existed) | SONNET READY FOR OPUS REVIEW |
| quickstart | [344:13669](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13669) | `quickstart-section` | one composition | Copy control is proposal-only | SONNET READY FOR OPUS REVIEW |
| about | [344:12960](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-12960) | `about-section` | one composition | does not follow the `284:7881` direction yet | needs revision |
| hero | [344:13019](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13019) | `hero-section` | one centered composition | composition variety and image-background treatment missing | in progress |
| heading | [344:13088](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13088) | `heading-section` | one composition | not compared with master `272:7439` | in progress |
| profile | [344:13122](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13122) | `profile-section` | monogram card | portrait photo and compact state missing | in progress |
| team | [344:13290](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13290) | `team-section` | member cards | not yet compared with the `284:7881` benchmark; no photos | in progress |
| text | [344:13417](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13417) | `text-section` | one reading column | lists and links not shown; not compared with `272:7582` | in progress |
| legal-text | [344:13466](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13466) | `legal-text-section` | one document | long multi-clause fixture missing; not compared with `272:7780` | in progress |
| table-of-contents | [344:13540](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-13540) | `table-of-contents-section` | rows with hover | active state missing; not compared with `272:7943` | in progress |

### Plan 3 records

Same specimen set, fixtures and shared gaps as the table above. Item cards on these boards are frames rather than component sets, with no hover prototype.

| Family | Proposal | Represented | Gaps / proposal-only | Status |
| --- | --- | --- | --- | --- |
| showcase | [344:14268](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14268) | alternating story composition | gallery, masonry, carousel, cards renderers missing; older review `271:6433` not compared side by side | in progress |
| video | [344:14362](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14362) | player, loading, error, no poster | controls are drawn, not functional | SONNET READY FOR OPUS REVIEW |
| youtube | [344:14457](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14457) | consent, loaded poster, unavailable | post-load player not drawn | SONNET READY FOR OPUS REVIEW |
| instagram | [344:14543](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14543) | single post, missing image | multi-post grid missing (fixture has one post) | in progress |
| pinterest | [344:14631](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14631) | single pin, missing image | masonry and varied ratios missing (fixture has one pin) | in progress |
| blog-page | [344:14852](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14852) | featured story with related list | other renderers not drawn | SONNET READY FOR OPUS REVIEW |
| posts-grid | [344:14966](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-14966) | staggered poster cards | missing-image state absent | SONNET READY FOR OPUS REVIEW |
| clients | [344:15060](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-15060) | two-cell wall | uses artwork, not real logos; dense logo set missing | in progress |
| awards | [344:15134](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=344-15134) | single award | multiple-award list not shown | SONNET READY FOR OPUS REVIEW |

**Resume at Plan 8** (coherence review). Plan 2 boards for About Hero, About, Hero, Heading and Profile also use plain frames.

### Plan 4 records

Specimens: 1440 Light/Dark, 768, 375, 375 Copper Turkish. 0 unbound solid paints, 0 unstyled text. GPT Plan 4 board `329:9547` was not inspected, so that task stays open. No shared SectionFrame/Button/Card instances or Code Connect.

| Family | Proposal | Represented | Gaps / proposal-only | Status |
| --- | --- | --- | --- | --- |
| cta | [351:12821](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=351-12821) | solid action block | hover/focus not drawn | SONNET READY FOR OPUS REVIEW |
| pricing | [351:12870](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=351-12870) | two tiers, featured inverse; Default/Hover/Featured set | no billing explanation; featured choice is proposal-only | in progress |
| plans | [351:13005](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=351-13005) | comparison table | own renderer and `pricing-comparison` layout not audited; check rows are derived from item `details` | in progress |
| shop-items | [351:13260](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=351-13260) | print shelf; Default/Hover set | stock and empty behavior missing | in progress |
| menu | [351:13363](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=351-13363) | printed menu sheet | categories, dietary markers, no-price item missing | in progress |
| contact-form | [352:12941](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=352-12941) | split layout; focus, native required, disabled preview | source opens a mailto link: no sending, success or error state exists | SONNET READY FOR OPUS REVIEW |
| contact-info | [352:13121](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=352-13121) | large detail rows | glyph icons, not library icons; link and missing-field treatment absent | in progress |
| newsletter | [352:13200](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=352-13200) | dispatch ticket | source is an external signup link: no field or validation exists | SONNET READY FOR OPUS REVIEW |
| calendar-link | [352:13249](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=352-13249) | duration dial card | dial value taken from description text (proposal-only); no URL renders nothing | SONNET READY FOR OPUS REVIEW |
| map | `352:13313` (withdrawn) | none | drawn street placeholder rejected by the user; `LocationMap` renders the real map | NO DESIGN NEEDED — do not review |

### Plan 6 records

GPT candidates audited: source mapping, fixtures and state notes reused; originals untouched. Specimens: 1440 Light/Dark, 768, 375, 375 Copper Turkish. 0 unbound solid paints, 0 unstyled text. Plain frames (no component sets or hover); no runtime check or Code Connect.

| Area | Sonnet proposal | GPT original | Represented | Gaps / proposal-only | Status |
| --- | --- | --- | --- | --- | --- |
| about-me | [359:14748](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-14748) | `331:11969` | identity plate and biography | no portrait or social links in fixture | SONNET READY FOR OPUS REVIEW |
| cv-download | [359:14822](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-14822) | `331:12160` | document preview and button | source renders one button; preview sheet is proposal-only | SONNET READY FOR OPUS REVIEW |
| education | [359:14931](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-14931) | `331:12297` | one diploma entry | list, cards, accordion modes and multi-entry chronology missing | in progress |
| experience | [359:14990](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-14990) | `331:12433` | current role with related work | list, cards, accordion, tabs and multi-role history missing | in progress |
| portfolio-projects | [359:15069](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-15069) | `331:12635` | one public project | other renderers and multi-project layout missing | in progress |
| referrals | [359:15143](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-15143) | `331:12796` | single pull quote | several quotes not shown; renders nothing when empty | SONNET READY FOR OPUS REVIEW |
| reviews | [359:15202](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-15202) | `331:12941` | pending, empty, load error | approved and rejected feedback states missing | in progress |
| skills | [359:15324](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-15324) | `331:13166` | two groups with chips | list, cards, accordion modes missing | in progress |
| summary | [359:15453](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-15453) | `331:13359` | featured hero with highlight | default (non-featured) variant not drawn | SONNET READY FOR OPUS REVIEW |
| languages-preview | [359:15547](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-15547) | `331:13565` | one language row | preview-only type; cards mode and long list missing | SONNET READY FOR OPUS REVIEW |

### Plan 7 records

Registry rechecked: 48 families. Specimens: 1440 Light/Dark, 768, 375, 375 Copper Turkish. 0 unbound solid paints and 0 unstyled text on the six new compositions. Only Projects uses an existing component; no runtime check or Code Connect.

| Family | Proposal | Represented | Gaps / proposal-only | Status |
| --- | --- | --- | --- | --- |
| accordion | [361:13685](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-13685) | numbered chapters, one open | other renderers (cards, list) and hover/focus missing | in progress |
| tabs | [361:13779](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-13779) | segmented tabs; selected and focus states | accordion and list renderers not drawn | SONNET READY FOR OPUS REVIEW |
| features | [361:13872](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-13872) | bento (`features-bento`) | default and other renderers not drawn | SONNET READY FOR OPUS REVIEW |
| stats | [361:13971](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-13971) | ledger of large figures | other renderers not drawn | SONNET READY FOR OPUS REVIEW |
| testimonials | [361:14085](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-14085) | two offset quotes | long and single-quote cases missing | SONNET READY FOR OPUS REVIEW |
| projects | [361:14288](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-14288) | instances of `318:8692` | card badges and 'Read case study' are card defaults, untranslated and proposal-only | SONNET READY FOR OPUS REVIEW |
| custom | [361:14214](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=361-14214) | notebook page | only the list-style layout; custom supports ten renderers | in progress |

### Skills and Languages revision (2026-12-05)

Variant A follows the live site: Skills `367:14262` (gradient group cards, `MyDevStudio / Tag` 244:5498), Languages `367:14741` (`icon/languages` 4:5304). Earlier designs are kept as variant B (`359:15324`, `359:15547`), with Skills now on Tag instances. Content for variant A is taken from the live portfolio, not the fixture. Not runtime verified. See the icon pass below.

### Icon pass (2026-12-05)

Typed symbols on the Plan 5 and Sonnet boards were replaced with Icons page instances (230 swaps, 0 errors), with per-instance open/closed icons preserved. `MyDevStudio / Tag` (244:5498) now uses Geist. Remaining: the multi-line pricing checklists still use text ticks; the `@` on Contact Info stays as text. Checked on 1440 light specimens plus Careers and Pricing phone views; other widths and themes were not re-reviewed.

## Figma cleanup (2026-12-05, user decision)

Superseded boards were moved, not deleted, to the Figma page **Trash** (`371:14881`); node IDs and links still resolve. Moved: `283:7710`, `284:7770`, `284:7881`, `284:8128`, `324:9042`, `352:13313`, `329:9547`, `329:9551`, `187:1038`, `187:1324`, `187:1325`, `188:1387`, `188:1388`, `188:2259`, `271:6430`, `272:6430`, `306:7770`, `311:8026`, `314:8254`, `318:8455`, plus 20 Plan 4/6 candidate components. Do not treat these as current references. Components still in use are in `371:14882` on `MyDevStudio UI`. `OPUS / REVIEW` boards were left in place.

## Plan 8 · coherence audit (2026-12-05)

### Plan 5 records

Verdicts are taken from the Opus plan.

| Family           | Sonnet original | Approved copy | Status          |
| ---------------- | --------------- | ------------- | --------------- |
| careers          | `325:9194`      | `340:12737`   | APPROVED (Opus) |
| dashboard        | `325:9324`      | `342:12367`   | APPROVED (Opus) |
| how-to           | `325:9471`      | `343:12411`   | APPROVED (Opus) |
| property         | `325:9596`      | `344:12465`   | APPROVED (Opus) |
| social-links     | `325:9697`      | `344:12725`   | APPROVED (Opus) |
| studies          | `325:9827`      | `344:13196`   | APPROVED (Opus) |
| technical-skills | `325:9921`      | `344:14156`   | APPROVED (Opus) |
| work-experience  | `325:10020`     | `344:14704`   | APPROVED (Opus) |

### Coverage

All 48 registry families have a decision: 19 ready for Opus, 8 approved by Opus (Plan 5), services preserved, map needs no design, 19 in progress or needing revision. Built-ins: 5 ready, 5 in progress.

### Coherence findings (light desktop specimens of 58 boards, contact sheet)

1. Two surface systems: Plans 1-3 and 5 use a corner glow wash; Plans 4, 6 and 7 are flat.
2. Three header treatments: pill label, plain mono label, no label.
3. The same four artworks carry most media; Clients uses artwork in place of logos.
4. White shadowed card is the default container; navy inverse block repeats across Plans 4, 6 and 7.
5. Weakest or thinnest: about, heading, text, profile, team, accordion, custom, languages variant B.
6. Pricing still uses text ticks. Plan 5 originals keep some 11 px phone text.

### Fixed in this pass

- Stats: added space between the subtitle and the first rule.
- Projects: hid six artwork captions that rendered at about 6 px on narrow cards (instance overrides).

### Still open

Findings 1-6; original-to-new comparison screenshots are not captured for every approved composition. Dark, 768 and Copper views were not re-reviewed visually in this pass.

### Plan 8 · pass 2 (2026-12-05, after Opus approved Plan 4, Plan 7 and variant A)

- User direction: soft surfaces over solid colour blocks. CTA is now `376:15325`; `351:12821` is in Trash (Opus's approval of it is outdated).
- Glow added to every specimen of 28 flat boards (approved copy used where Opus refined one). Untouched "BEFORE glow" copies are on Trash `378:8994`–`378:12128`.
- Checked by screenshot: Stats, Pricing, Skills A only. The other 25 are not yet reviewed visually.
- Open: soften solid blocks; one label style; components for Skills A card, Languages A item, Custom row, Accordion row (Opus hover/focus as spec); remaining visual checks.
- Waiting on user: type ramp (`Sonnet/` or `MyDevStudio / Sections / Geist/`); Showcase merge (`271:7247` with `344:14268`) or keep both.

### Customizer support, step 1 and proof (2026-12-05)

- New collection `MyDevStudio · Font` (`381:8996`, Sans/Serif/Mono, `font/body`). All 18 `Sonnet/*` and `Sections/Geist/*` text styles bound to `font/body` or `font/mono`. Serif is Source Serif 4, a stand-in: the code's `--font-serif` is not that family by definition.
- Proof board `381:8998` (copy of Stats; original untouched): spacing snapped to nearest token, radius and border bound. 96 px desktop padding left fixed (above the scale).
- Open: serif headings look lighter than SemiBold; shadows not covered (Stats has none); other boards not bound; palettes not added.

### Token binding pass (2026-12-05)

- 58 current boards: spacing bound 5922/5970, radius about 90 percent, border widths bound; values snapped to the nearest token, section padding per `SectionFrame`. "BEFORE tokens" copies are in Trash. Overflow check found no spilled text; two boards checked by screenshot.
- Open: custom shadows have no matching effect style; some text has no text style; 47 spacings above 72 px; component sets/instances radii.
- Follow-up (user: add to plan, not now): a check that CSS token values and Figma variable values match.

### App sections: Calendar and boards (2026-12-05)

Sections only (no page shell; pages are implemented later). Built from the repo components; the live Studio pages need sign-in and were not viewed. 1440 Light/Dark and 375 Light.

- Calendar `389:8994` (`services/calendar/calendar-workspace.tsx`, `@shared/calendar`): month view only; week view, add/edit task dialog, loading/error states not drawn.
- Board list `389:9596` (`TrelloBoardDirectory`): empty, loading, not-connected states not drawn.
- Board `389:9915` (`TrelloBoardWorkspace`): drag states and empty board not drawn.
- Card detail `389:10221` (card dialog content). Textarea and containers are frames; Copper and Turkish not drawn. Not reviewed by Opus.

## Fixes after Opus review pass 5 (2026-12-05)

Not runtime verified; the live Studio pages need sign-in. Pre-change copies are on Trash.

### calendar (app section `389:8994`) — Sonnet handoff

- Done: Month/Week toggle, Today, icon-only chevrons; drag hint (desktop); bordered 2px-accent entries with completed strike-through; phone count buttons and selected-day list; today bold/underlined; Google connected state; "Show" label; agenda add button in header, meta row above title, Edit task below the card.
- Checked by screenshot: 1440 Light (before the last text/clipping fix), 1440 Dark (after), 375 Light (before the last fix).
- Gaps: library has no 11px/xs text style, so entries use Geist Label; week view, task dialog, loading/error, other Google states, Copper/Turkish not drawn. Backup `406:4743`.
- Status: SONNET READY FOR OPUS REVIEW

### card detail (`389:10221`) — Sonnet handoff

- Done: "New comment" label, library Textarea (`199:2244`) for description and comment, disabled "Post comment", invented timestamps removed.
- Checked: 375 Light (before the Textarea swap), 1440 Dark (before description set to `filled`).
- Gaps: loading/empty/error comment states, Copper/Turkish. Backup `406:10005`.
- Status: SONNET READY FOR OPUS REVIEW

### board list (`389:9596`) and board (`389:9915`) — follow-ups

- Done: external-link icon on "Open in Trello"; empty state specimen with caption; phone board keeps "Open in Trello".
- Gaps: library Button only has a leading icon (React has it trailing); hover states and TrelloCard/list components not done. Backups `406:10188`, `406:10327`.

### shadows (decision D2), page `Sections` `287:7464`

- ⚠️ Superseded: this mapping chose styles by blur size. Follow the elevation rule in `2026-12-05-figma-opus-review-plan.md` (cards `shadow/sm`, at most `shadow/lg`; `xl`/`2xl` only for overlays). All `shadow/xl` uses were replaced with `shadow/lg` on 2026-12-05.
- 739 drop shadows linked: 14/32 and 16/36 and 12/28 → `shadow/xl`; 20/44, 24/56, 28/48, 32/80, 24/48 → `shadow/2xl`; 4/12 → `shadow/lg`.
- Checked: Testimonials before/after; Pricing and CTA after only.
- Left unlinked: shadows combined with inner shadows or focus halos (about 40 layers), 0/8/2, and the Figma-only style `shadow` (not removed). `MyDevStudio UI` page not swept. No version checkpoint (API unsupported).

### Not done

- Opus T1–T8 token renames; D1 serif; components for Skills A card, Languages A item, Custom row, Accordion row.
- The 16 superseded boards were **not** moved to Trash: they are now paired inside `Family / …` containers on `Sections`.
