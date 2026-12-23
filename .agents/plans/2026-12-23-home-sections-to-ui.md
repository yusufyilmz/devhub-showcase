# Homepage sections in @mystudio/ui plan

**Goal:** Delete `home.css` and `sites.css`; other apps can render the homepage compositions from `@mystudio/ui`, and the homepage looks the same.

**Status:** Implemented and verified locally on 2026-12-23. Not committed or published.

**Scope:** The sections under `apps/devstudio/src/features/platform/home/`, their classes in `HomePage`, `LibraryPreviews`, `LibraryPreviewSlot` and `SectionVariantPreview`, and the shared button classes in `sections/styles.ts`. Out: redesign, copy changes, commits, publishing.

**Starting point:** `main` at 5797a7ae7, clean tree. Read the home sections, both CSS files and the UI HeroBlock, CTABlock, FAQList, SectionHeading, SplitLayout, SitePreview and theme model.

## Design

- UI owns markup and styling; content, links, image paths and labels arrive as props. No `@internal/*`.
- Devstudio section files stay as thin adapters over translations.
- Styles become Tailwind classes. Keyframes and selectors reaching into another component may use CSS beside the component.
- Approaches: (A, chosen by the owner) keep the current look with new variants; (B) adopt existing shared looks, less code but a visible change.

| Homepage part | Shared owner |
| --- | --- |
| Container width | `Section layout="landing"` |
| Buttons | `Button size="landing"` |
| Section headings | `SectionHeading variant="landing"` |
| Hero | `HeroBlock layout="hero-orbit"` |
| CTA | existing `CTABlock variant="landing"` |
| FAQ | `FAQBlock` |
| Studio cards | `FeatureBlock`, `FeatureVisual` |
| Sample sites and carousel | `SiteMockup`, `ShowcaseBlock` |
| Portfolio/CV and theme demo | `PreviewTheme*`, `PortfolioDemo`, `ThemeDemoBlock` |
| Library header and workflows | `LibraryBlock` |

## Verification

Pixel comparison: 9 home stories at 1440, 900 and 390px, light and dark. Two baseline runs matched 54 of 54.

| Check | Command or procedure | Result |
| --- | --- | --- |
| Pixel comparison | before/after screenshots | Storybook 54/54 and 72/72 interactive states; production homepage 12/12 (EN, TR) |
| UI and home tests | through `pnpm verify` | 3578 passed, 4 skipped |
| Story tests | `pnpm test:storybook <file>` | 174 passed; `CompositionSection > Gallery` fails on `HEAD` too |
| Static, security and affected checks | `pnpm verify` | Passed |
| Production build | `pnpm --filter devstudio build:e2e` in a scratch copy | Passed |
| Homepage browser tests | Playwright `home` and `studio/login` on port 3110 | 53 passed; the same 5 fail on `HEAD` |
| Manual guide | homepage step 22 | Not run |
| `pnpm verify:full` | required before a PR | Not run |

## Risk and rollback

The deleted CSS was unlayered and beat utilities; a class-order slip changes the look, which the comparison catches. Undo by discarding the working tree changes. Publishing the UI package needs the owner.

## Execution checklist

- [x] **P1.1** Add `Section layout="landing"`, `Button size="landing"` and `SectionHeading variant="landing"` with tests and stories.
- [x] **P1.2** Add `HeroBlock layout="hero-orbit"` and use it in the hero adapter.
- [x] **P1.3** Move the CTA and FAQ to shared blocks.
- [x] **P2.1** Add `FeatureBlock` for the studio section.
- [x] **P2.2** Add `SiteMockup` and `ShowcaseBlock` for the websites section.
- [x] **P2.3** Move preview theme, portfolio demo, theme demo and library sections.
- [x] **P3.1** Delete both CSS files and `styles.ts`; no `home-` class remains unstyled.
- [x] **P3.2** Regenerate catalogs, add the changeset, update docs and run the verification table.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | Section, Button and SectionHeading landing variants with tests and stories pass |
| P1.2 | Hero stories pixel-identical at 1440, 900 and 390px in light and dark |
| P1.3 | FAQBlock and CTABlock adapters pixel-identical; FAQBlock tests pass |
| P2.1 | Studio section pixel-identical; FeatureBlock tests pass |
| P2.2 | Websites stories and five preview dialogs pixel-identical |
| P2.3 | Theme demo, CV tab and library states pixel-identical |
| P3.1 | Both CSS files and styles.ts deleted; chat launcher and browser tests moved off home classes |
| P3.2 | Catalogs, changeset, docs updated; pnpm verify passed |
