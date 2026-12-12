---
name: mydevstudio-figma-review
description: Review, refine, consolidate and organize MyDevStudio and PageForge
  Figma components, sections, templates and product pages. Use when asked to
  review a Figma page or category, improve visual quality, find duplicates,
  reuse shared components, audit tokens/styles/shadows/effects, add meaningful
  states or motion, reorganize the library, apply review findings, or prepare a
  design-ready handoff for another agent. Follow the active checkout's
  DESIGN.md, design documentation, current Notion tasks and live Figma.
  Specializes the repository Design Director workflow for review and polish;
  complements figma-component-handoff; do not treat design review as proof of
  React, Storybook or Code Connect readiness.
---

# MyDevStudio Figma review rules for agents

## 1. Establish the source of truth and scope

- Read [project-sources.md](references/project-sources.md) and [repository-workflow.md](references/repository-workflow.md). For **every** review, including Figma-only work, read the current root `AGENTS.md`, applicable scoped instructions, `DESIGN.md` (relevant design contracts, tokens, responsive, motion and acceptance sections), and `docs/designs/README.md`. Read the repository Design Director skill and the applicable mode/workflow; do not create a competing execution queue.
- Read the shared `docs/designs/ui-token-effect-audit.md`, the owning category plan and relevant live Notion ticket(s). Use the foundation register, family ledger, handoff log and Storybook QA guide as appropriate. For product pages also read the current product-direction skill and product requirements; for sections read the Section Builder epic and approved section contract. Resolve live files and exact Figma masters. Earlier counts, design links, screenshots, historical sign-offs and plans are leads, not proof.
- Use the single shared UI package `@shared/ui`, located at `packages/ui/` (verify the name and public subpath exports in `packages/ui/package.json`); `packages/theme` owns shared theme foundations. Consult archived implementation only when necessary to preserve an existing behavior. Confirm actual manifests, catalogs and owner paths in the selected checkout; do not revive retired packages or import paths. Record local checkout/branch/SHA and dirty state before coding; if remote-only or missing access, identify the available ref and limitations.
- Distinguish the sources: repository instructions govern execution/ownership; `DESIGN.md` governs visual language; approved native Figma governs visual targets; current React governs shipped behavior; Notion owns scope, dependencies, decisions and task status. Apply an explicit, approved component-specific decision over a general recipe only within that scope; record and reconcile discrepancies with the owner, never silently change global rules. Check actual dependencies and consumers before editing. Unapproved concepts are proposals.
- Choose `plan`, `review`, `organize`, `polish`, or `design` using the existing Design Director modes; distinguish Figma-only, code-only and paired work. A review alone is read-only. An explicit fix or apply request authorizes its scoped changes; do not ask again for already granted authority. Continue through verification in the same run. Ask only when a consequential choice cannot be resolved from current evidence.
- For live Figma operations, load the applicable Figma skills and obey the current tool constraints. Use the library workflow for masters and the design workflow for compositions. Keep batches bounded, one owner per family, sequential writes per file, one coordinator for shared trackers. Never use review-only examples as production mapping targets.

## 2. Prefer consolidation over new components

- Inventory by canonical component family, not by screenshot or nested instance. Classify each as reuse, revise, composition, new, retire/compatibility, reference or blocked. Search across the entire library before creating anything. Similar names alone do not prove duplication.
- Reuse shared Card surfaces/variants, Button, Input, Textarea, Tag, Badge, Avatar, Separator, headings, Progress, Comments, overlays, layout and media primitives. Use linked instances and exposed properties/slots where supported. Derive visual surfaces from the same semantic tokens if nesting a Card would break overrides or composition. Do not detach healthy instances or recreate primitives locally.
- Merge families with the same contract; make context, actions, content, layout and feedback configurable. Separate genuinely different semantic roles and keep domain data, permissions, persistence and callbacks with the host. A new component or variant axis needs a concrete reason. Prefer boolean, text, instance swap, slot or shared composition to a Cartesian product of variants.
- Preserve existing master/variant IDs, keys, bindings, default states, instance overrides, reactions, and downstream behavior. Do not rename, move or retire shared assets in a routine audit; do so only in an explicitly authorized consolidation or organization task. Before a merge, inventory consumers and snapshots. Move original variants where safe, normalize their property names, remap or restore reactions and check actual instance content. Retire the redundant family only after validating consumers; retain compatibility when necessary. Do not delete unknown or unverified assets.

## 3. Make the design library easy to navigate

- Use one clearly named category layer with direct component family sections. Each family owns its canonical master or component set and its linked review specimens. Do not insert unnecessary nested subcategories, duplicate titles or large empty documentation wrappers.

```text
Page / category
  Component A
    Master / variants
    Light & Dark (linked examples)
  Component B
    Master / variants
    Light & Dark (linked examples)
  Supplementary QA (separate, when needed)
```

- Pair equivalent states in Light and Dark with consistent labels, content, width and theme modes. Include actual variant coverage in the masters; select representative responsive, interaction and edge-case specimens without duplicating every possible combination. Keep review-only simulations separate from production masters.
- Keep canvas widths compact: wrap wide variant grids, stack family groups, shrink oversized outer wrappers to content plus consistent padding. Aim for roughly 1,200–2,000 px per category where practical, not as a component width constraint. Preserve approved intrinsic master dimensions and meaningful desktop/mobile widths. Reflow adjacent groups after resizing; inspect page-level intersections, off-canvas content, gaps and alignment.
- Keep examples understandable at normal zoom; use concise labels and no redundant nested headers. Preserve separate theme/motion/accessibility and end-to-end scenario QA. Hide old supplementary review areas only when requested and the applicable changes are transferred and checked; never delete evidence or conceal outstanding gaps. Report what remains review-only.

## 4. Audit tokens, layout and visual craft together

- Audit actual variable/style bindings for fills, strokes, typography, spacing, padding, gaps, margins, radius, border, opacity, elevation, gradients, blur, masks, overlays, backgrounds and motion. Prefer existing semantic tokens, shared appearance recipes and direction/density utilities. Inspect resolved values, aliases, units and modes, not just variable names.
- A genuinely missing reusable value is a foundation gap: inspect existing collections and the shared CSS/TS/Tailwind contract first. Add the smallest semantic variable/style in its owning collection when authorized; use meaningful scopes, mode values, aliases and correct WEB syntax. Record the missing mapping or delta in the existing theme/effects ticket and relevant foundation record. Use the audit's spacing conversions, distinguish fixed sizing from density-responsive sizing, and compare actual resolved values and CSS computations. Do not duplicate raw tokens, force arbitrary artwork offsets into tokens, or replace styles globally without compatibility checks.
- Test supported Light/Dark, an alternate brand, Compact/Comfortable/Spacious density, radius/text scale, None/Soft/Medium/Strong shadow strength and applicable effect-intensity presets (including disabled decoration). Keep foundation and published-portfolio themes independent. A scoped section/page theme must not leak to siblings or root. Avoid double-applying opacity or elevation. Keep geometry, background, content and effects independently configurable.
- Establish clear hierarchy, readable typography, comfortable padding (including right-edge scroll/gallery padding), alignment, restrained color, strong primary actions and appropriate surface separation. Reuse PageHeading/SectionHeading for the right hierarchy and Separator for genuine boundaries. Use shared Tag/Badge for status and counts. Use compact icon controls when their role is recognizable, with accessible labels and tooltips in the runtime contract; retain text where clarity matters. Use a media picker/upload with a real preview for image editing rather than only a URL field, unless URL entry is an explicit requirement.
- Select elevation by the current audit's role table (including its approved exceptions) and `DESIGN.md`, not a blanket rule. Check ownership: one treatment per visible surface; keep passive wrappers/inline rows flat, shadows outside media masks, and focus rings independent. For a conflict between a general flat-surface rule and an approved category-specific elevation, record the exact scope and reconcile the contract before applying it elsewhere. Boards are a useful reference, not a blanket rule for all cards. Use gradients, subtle glow, shimmer, lighting or blur purposefully and with theme-aware contrast; never stack effects just to make a component look richer.
- Use Auto Layout, sensible HUG/FILL/FIXED sizing, constraints and semantic gaps. Review desktop, tablet when relevant, mobile, long labels, multiline text, empty data, content growth, scroll boundaries and compact density. Do not solve canvas organization by stretching or shrinking the actual UI. Visually inspect nested child bounds, not only parent frames.

## 5. Design real states and useful motion

- Cover applicable rest, hover, pressed, keyboard focus, selected, disabled, invalid, open/closed, empty, loading, populated, error/retry and success states. Check only states that have meaning for the contract. Keep disabled controls truly disabled in the design's interaction links. Ensure focus, selection and error are not communicated solely by color. Preserve entered values, selection, drafts, scroll/focus and accessible alternatives across state changes.
- Prefer interaction-driven motion: hover elevation, press response, selection, disclosures, entering/leaving genuinely new items, progress, drag/drop, and status feedback. Use existing timing/easing tokens; fast feedback and medium layout transitions should match the shared motion foundation. Do not animate static history, each streamed token, every component on mount or unrelated content.
- Implement native reactions/keyframes on canonical components where supported. When the API supports only linked examples, use a clearly labeled linked specimen in the relevant family and record the limitation. Verify targets and keyframes by readback and run native playback when accessible. A description, screenshot, configured link, or review-only fake action is not playback or runtime evidence.
- Respect reduced motion: provide equivalent static status, focus, selection and success/error feedback without decorative movement. Stop loops when the activity ends. Drag follows pointer directly and must have keyboard/touch alternatives; use a clear drop target and confirmed counts. Simulated send, move, retry, save or publish never represents real server success. Keep state transitions under actual host control.

## 6. Review composed sections, templates and product pages

- Reuse the canonical Section Structure, templates and shared controls before designing custom wrappers. Audit layout/header/content/footer, background and cover, responsive grid/flex/masonry/tabs/accordion, reusable body blocks and slots. Use the live contract to determine exact supported structure; do not invent parallel schemas or registries. Keep background, media, content, layout and motion independent.
- For the primary Section Templates catalog, follow the current Notion convention: Platform Dark + Platform brand, with separate Light/alternative-theme and responsive QA. This catalog default must not restrict user-authored sites. Audit the template, token and effect checklist together, including composition-specific contrast and long-content behavior.
- For Studio, Library, website templates and app pages, follow `DESIGN.md` experience hierarchy, the current page review queue, actual product flow and existing PRD. Check entry/empty/loading/error/permission states, meaningful actions, responsive navigation and linked component reuse. Prefer simple defaults and progressive disclosure. Manual visual editing and contextual AI should reach the same editable document without losing work. AI is optional and proposes changes; save/publish/delete/permission changes require actual owner authorization and valid host flows.
- Judge the page as a whole: hierarchy, rhythm, readable content, interaction continuity and consistency with approved adjacent screens. Avoid polished isolated elements that leave a broken journey. Distinguish screen compositions, reusable component masters and reference fixtures; do not create production mapping targets for decorative review wrappers.

## 7. Verification and Notion handoff are mandatory

- Before concluding an authorized revision, read back every affected master, property, link, binding and variant name. Capture matched before/after screenshots for changed families; for prominent screens use 375×812, 768×1024 and 1440×900, check 320px and 200% zoom where supported. Check real instance overrides (not just the property editor), geometry, nested clipping and representative Light/Dark renders. Test relevant responsive/content extremes, optional visibility, disabled behavior and native interactions. Preserve old IDs and valid links; report any changed defaults or unmeasured combinations.
- Use the existing Notion category task and master implementation plan as the coordination source; update the same task, owning plan and family register when authorized, not a duplicate backlog. Retrieve family records with the bounded lookup; do not hand-edit generated catalogs or counts. Record node links, actual changes, token delta (or none), before/after inventory, consumer compatibility, exact verification evidence, remaining blockers and next action. Keep older findings as history; recheck current counts.
- Use [review-receipt.md](references/review-receipt.md) for a compact receipt. A design review can be complete with documented gaps; design approval, React implementation, Storybook verification, local Code Connect templates, live associations and Dev Mode inspection are separate gates. Use `figma-component-handoff` for the downstream evidence-based workflow. Never claim a phase passed without an executed check.
- For a completed category, prepare the implementation brief with approved nodes, API/variant expectations, dependencies, token mapping, test matrix and known gaps. Do not stage, commit, push, publish, deploy, change unrelated files or mark tickets Done without authorization and required evidence. Preserve existing consumers and applicable migration sequencing. For downstream code, follow the current Storybook and Code Connect QA document; run only checks supported by the actual checkout and report exact outcomes. No automatic task/session creation is implied.
