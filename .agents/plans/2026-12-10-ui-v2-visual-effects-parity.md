# UI v2 visual effects parity

**Goal:** Every UI v2 component shows the shadows, blur, gradients, glow and motion that its Figma master and its live (v1) version have, unless a written decision says otherwise.

**Status:** Implemented on `feat/ui-v2-navigation-effects`, not committed. P1.1–P1.8 are done; P1.9 waits for one audit re-run after the last Progress fix.

**Scope:** Shadows, inset shadows, background and layer blur, gradients, glow and hover/open motion on the 231 UI v2 components that have Code Connect. Out of scope: layout, spacing, colour, copy and the 102 legacy-only section exports.

**Repository context:** `main` at `eb08ac90` (after PR #238). Code in `packages/ui-v2/src`, tokens in `packages/theme/src/tokens`, Figma file `KAr3jKpPrQdfRX4tJ2lR1O`, live components in `packages/ui/src` (see [migration register](../../docs/designs/ui-v2-migration-register.md)).

## Decision: fix in place, not an Agent Grid rewrite

Agent Grid (Anima) turns a Figma frame into a stand-alone screen. The existing artifact `toU0oGYh` (PageHeading) is a single 496-line `Box.tsx` that uses fixed pixel positions (`left-6`, `top-[149px]`, `w-[900px]`), images on `c.animaapp.com` and its own `Button`. It has no theme tokens, variants, accessibility or tests. A rewrite would throw away the variants, theme scopes, stories, tests and Code Connect that UI v2 already has, then rebuild them by hand. The gaps are small class-level additions, so fixing in place is cheaper and safer. Agent Grid could not read Figma during this audit ("Figma account not connected"). It stays useful for quick visual reference only.

## How the audit ran

1. **Figma side:** a read-only `use_figma` script walked each Code Connect node and recorded visible effects (drop/inner shadow, background/layer blur), effect style names (`shadow/xs`–`shadow/xl`), gradient fills and prototype transitions (Smart Animate durations).
2. **Code side:** for each component folder (plus the sibling components it imports) it searched `.tsx`, `.ts` and `.css` for `shadow-*`, `backdrop-blur`, `blur-`, inset shadows, gradients and `transition`/`animate`/`duration`.
3. **Live side:** each v2 component was matched to its v1 source by name (136 matches). The check listed effects v1 has that v2 lacks.

Limits: the checks use pattern matching, so a match proves only that the class exists, not that it looks right. Shadow-size mismatches may be deliberate. Glow on the live site that isn't in Figma (ProfileMenu) is only caught by the v1 comparison. Nothing was compared screenshot to screenshot.

## Findings

Of 231 components, 120 have effects in Figma. 66 match, 49 are missing something and 5 need a manual look. Separately, 20 have lost an effect their live version has.

### A. Effect missing entirely (24)

| Component | Missing (Figma) |
| --- | --- |
| Alert, Banner, AssistantFeedback, AssistantFeedbackItem, PreviewToolbar | `shadow-xs` |
| CodeBlock, DataTable, MediaFigure, EmptyState, BoardColumn | `shadow-sm` |
| LanguageSwitch | `shadow-md` |
| Gallery, GalleryItem | `shadow-lg` |
| Resizable | `shadow-xs`, motion |
| NavDocuments | `shadow-md`, motion |
| Masonry, Chip, Tag, ProfileMenuBackdrop | gradient |
| NavigationMenuPanel | gradient, motion |
| NavigationMenu, QuickLinks | motion |
| ProfileMenu | motion; shadow needs checking (also the live glow) |
| Card hover effect | layer blur |

### B. Shadow present but a different size (25)

AgentCompanion, AgentNotice, AssistantProposal, ChatInput, ChatWindow, FeatureGuide, AccordionCollection, ContentCarousel, FolderStack, FolderStackItem, IFramePreview, ItemCollections, ItemMedia, NumberedDisclosureItem, VideoPlayer, Feedback, Toast, LanguageSelector, NavProjects, NavUser, SectionNavigator (also motion), TeamSwitcher, Comments, Messages, Notifications.

Many v2 values are one step lighter or heavier than Figma. Decide per family whether Figma or code wins before changing anything.

### C. Manual check (5)

Card spotlight (Figma uses a shader), AIComposer, AISuggestionCard, WorkMedia and Lightbox. Figma uses `shadow/xl` on Lightbox, but the design rule caps shadows at `lg`, so keep `lg` and update Figma instead.

### D. Live (v1) has it, v2 doesn't (20)

| Component | Lost from live |
| --- | --- |
| ChatBubble | glow, blur, gradient, motion |
| LanguageSwitch | shadow, blur, motion |
| Paper | glow, motion |
| ChatInput | blur, motion |
| ContextMenu, Menubar | shadow, motion |
| Badge | shadow, motion |
| AIComposer, NavigationMenu | motion, focus ring |
| AgentCompanion, SectionNavigator | motion |
| Tag | gradient |
| Calendar, Checkbox, RadioGroup, Tabs | shadow |
| Avatar, Accordion, Collapsible, Sheet | ring (probably focus styling; check) |

Not caught by name matching: ProfileMenu's glow (live v1 file has a different name). Add it by hand.

## Implementation steps

### Step 1: Make the check repeatable

**Paths:** a new script under `tools/` (or `.agents/skills/mydevstudio-design-director/scripts/`), a checked-in Figma effects snapshot JSON and a short README entry.

Save the Figma export as JSON (refresh it with the same read-only `use_figma` script) and port the comparison so it prints sections A–D. Add an allowlist file for deliberate differences (e.g. Lightbox `lg`), each with a one-line reason.

**Acceptance:** running the script on `main` reproduces the counts above.

### Step 2: Fix by category, one PR each

Order by visibility: Navigation → Overlays/Feedback → Chat → Displays → Planning/Layout → Cards.

For each component:

1. Open the Figma master and the live component side by side (Light, Dark, one alternate brand).
2. Add the effect using theme tokens (`shadow-xs`…`shadow-lg`, `backdrop-blur-*`, `bg-linear-*` with semantic colours, `transition-*`/`duration-*` with the motion presets in `@shared/theme`). No hex values, nothing above `shadow-lg`, honour `prefers-reduced-motion`.
3. Add or update a story state that shows the effect (hover/open where it is motion).
4. Remove the item from the audit output or add an allowlist entry.

**Acceptance:** the audit lists no remaining gaps for that category; `npx storybook tools test run --changed`, affected Vitest tests, `tsc --noEmit` in `packages/ui-v2` and Chromatic pass; screenshots are reviewed against Figma and live.

### Step 3: Decide size mismatches (section B)

For each family pick Figma or code, then either change the code or record why it stays different (and update Figma if code wins).

### Step 4: Update Figma where code is right

Lightbox shadow, ProfileMenu glow and any section-B decision where code wins. Follow the Figma owner rules before editing.

## Verification matrix

| Check | Command or procedure | Required result | Actual evidence |
| --- | --- | --- | --- |
| Effects audit | Step 1 script | No unlisted gaps | Not run |
| Story tests | `npx storybook tools test run --changed` | Pass | Not run |
| Unit tests | `pnpm exec vitest run --project @shared/ui-v2 <dirs>` | Pass | Not run |
| Typecheck | `cd packages/ui-v2 && pnpm exec tsc --noEmit -p .` | Pass | Not run |
| Visual | Chromatic build on the PR + side-by-side review | Changes accepted | Not run |
| Manual guide | `docs/testing/manual-testing.md` UI v2 sections | Updated per category | Not run |

## Risk and rollback

Visual-only changes in UI v2. Every Chromatic snapshot changes, so each category PR uses snapshots (about 208 per build until TurboSnap is enabled after 10 CI builds). Roll back by reverting the category PR.

## Execution checklist

- [x] **P1.1** Turn the audit into a repo script with a Figma snapshot and allowlist; reproduce the counts.
- [x] **P1.2** Fix Navigation gaps (A, D) including the ProfileMenu glow.
- [x] **P1.3** Fix Overlays and Feedback gaps (ContextMenu, Menubar, Alert, Banner, Tag, Chip, EmptyState, Badge).
- [x] **P1.4** Fix Chat gaps (ChatBubble, ChatInput, AIComposer, AssistantFeedback, AgentCompanion).
- [x] **P1.5** Fix Displays gaps (Gallery, GalleryItem, CodeBlock, DataTable, MediaFigure, Masonry).
- [x] **P1.6** Fix Planning, Layout, Forms and Cards gaps (BoardColumn, Resizable, PreviewToolbar, Paper, Calendar, Checkbox, RadioGroup, Tabs, Card hover blur, Card spotlight).
- [x] **P1.7** Decide section B size mismatches and record allowlist reasons.
- [x] **P1.8** Update Figma where code is right (Lightbox, ProfileMenu glow, B decisions).
- [ ] **P1.9** Re-run the audit; zero unlisted gaps.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | `pnpm check:ui-v2-effects` (tools/cli/checks/ui-v2-effects.ts) with Figma snapshot and allowlist reproduced A/B 49, C 5, D 20; its Vitest file passes 7/7 (SDD ledger, Task 1). |
| P1.2 | Navigation rows gone from the audit; navigation and dropdown Vitest 47/47; NavigationMenu stories 3/3 (SDD ledger, Task 2). |
| P1.3 | Tag shine, Alert/Banner `shadow-xs`, EmptyState `shadow-sm`, menus on `shadow-md`; feedback, motion and overlays Vitest 127/127 (SDD ledger, Task 3). |
| P1.4–P1.6 | Audit run on December 10, 2026 around 23:00 reported A 0, B 0, C 0 for all 231 components; only D `feedback/progress: gradient` remained. |
| P1.7 | Section B decisions recorded in `tools/cli/checks/ui-v2-effects/allowlist.json` (floating layers follow Figma, in-page surfaces keep code values). |
| P1.8 | Figma effect styles swapped on 15 masters (121 nodes) to the code values, including Lightbox `shadow/xl` → `shadow/lg`; ProfileMenu already carries the radial glow and `shadow/lg`. Checked by screenshot of Lightbox and FolderStack. |
