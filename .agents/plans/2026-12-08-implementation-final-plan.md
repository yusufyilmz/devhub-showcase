# MyDevStudio Implementation Final Plan

December 8, 2026

## 1. Scope and execution order

This plan owns React implementation, design token synchronization, shared UI architecture, component reconciliation, product functionality and release verification.

Follow the three-plan execution order:

1. [Figma Design Library Plan](2026-12-08-figma-design-library-plan.md)
2. [Implementation Final Plan](2026-12-08-implementation-final-plan.md)
3. [Figma Code Connect Plan](2026-12-08-figma-code-connect-plan.md)

Begin design implementation after the relevant Figma designs have been approved. Complete shared component reconciliation before starting final Code Connect mappings.

Read root and scoped `AGENTS.md` instructions and applicable repository skills before implementation.

Preserve existing functionality, public exports, user data, saved preferences, accessibility and unrelated work.

## 2. Implementation checklist

### P2.1 — Audit Figma and React parity

- [ ] Use the finalized [MyDevStudio Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio) as the design source of truth.
- [ ] Inventory approved Figma component families and existing React exports.
- [ ] Classify each component as Keep, Update, Create, Move, Merge or Exclude.
- [ ] Compare component properties, variants, slots, themes and responsive behavior.
- [ ] Identify missing implementations and incompatible public APIs.
- [ ] Establish existing test, build and Storybook baselines.
- [ ] Record approved ownership and dependencies.
- [ ] Reuse the inventories from the Figma plan rather than duplicating them.

### P2.2 — Synchronize foundations, themes and variables

Complete foundation changes before implementing dependent components.

- [ ] Compare finalized Figma variable collections with `packages/ui/src/styles/tokens` and existing theme definitions.
- [ ] Synchronize primitive, semantic and component tokens.
- [ ] Synchronize supported brand palettes and Light/Dark appearance modes.
- [ ] Implement the approved Platform Dark default for platform interfaces and generic page designs.
- [ ] Preserve independent customer themes, branded templates and saved appearance preferences.
- [ ] Synchronize typography, spacing, sizing, radius, borders, shadows and gradients.
- [ ] Preserve the four shadow levels: `none`, `soft`, `medium`, `strong`.
- [ ] Verify theme persistence, SSR, hydration and appearance switching.
- [ ] Resolve approved contrast findings, including affected light Violet, Emerald and Slate states.
- [ ] Preserve Georgia in React and the documented Source Serif 4 Figma stand-in.
- [ ] Reconcile the shared Background and Glow components.

Support the approved Background effects:

| Effect | Implementation requirement |
| --- | --- |
| `home-orbit` | Preserve the existing homepage visual composition |
| `login-orbit` | Reusable login orbit effect |
| `milky-way` | Shared assistant and chat backdrop |
| `folded-light` | Site creation effect |
| `portfolio-halo` | Portfolio and library compositions |
| `aurora` | General soft atmospheric effect |
| `grid` | Subtle workspace and planning effect |
| `spotlight` | Focused content and settings effect |
| `waves` | Preview and editorial effect |

Verify existing additional effects and their supported configuration. Implement reduced-motion alternatives and avoid unnecessary animation in utility interfaces.

### P2.3 — Align UI architecture with Figma

Organize shared components according to their approved Figma ownership.

Target structure under `packages/ui/src`:

| Directory | Responsibility |
| --- | --- |
| `styles` | Design tokens, colors and foundations |
| `theme` | Theme provider, palettes and preferences |
| `icons` | Shared icons |
| `core` | shadcn primitives |
| `typography` | Typography, Eyebrow, PageHeading and SectionHeading |
| `actions` | Buttons, CTA and action bars |
| `cards` | Card families and reusable panels |
| `forms` | Inputs, selection controls and forms |
| `overlays` | Dialogs, sheets, popovers and menus |
| `feedback` | Alerts, badges, statuses and loading states |
| `layout` | Layout primitives, Background, Hero and Paper |
| `planning` | Calendars, scheduling, tasks and boards |
| `socials` | Activity, comments and social components |
| `editors` | Editor controls, preview and selection components |
| `displays` | Collections, media, data and document displays |
| `navigation` | Navigation, headers, footers and menus |
| `chat` | Shared chat and assistant presentation |
| `customizers` | Theme and component customization |
| `assets` | Approved reusable visual assets |
| `sections` | Reusable website and application sections |

Keep product-specific modules such as `pageforge`, `portfolio` and `studio` separate where they own domain behavior.

- [ ] Establish the dedicated Typography directory.
- [ ] Reconcile the current `display/typography`, `layout/page-header` and `sections/section/section-heading.tsx` implementations.
- [ ] Align the existing `display` category with the approved Displays ownership.
- [ ] Move generic components to their appropriate owners.
- [ ] Review circular dependencies and package boundaries.
- [ ] Update package exports, subpath imports, tests and consumers.
- [ ] Provide compatibility exports where required.
- [ ] Align Storybook categories and component titles with Figma.
- [ ] Update affected architecture documentation and catalogs.
- [ ] Verify existing apps continue to build after migration.

Do not rename files or public APIs merely for cosmetic consistency. Establish the final ownership and migrate intentionally.

### P2.4 — Reconcile existing UI components

Implement approved component improvements in dependency order:

1. Typography and Core.
2. Actions and Cards.
3. Forms and Overlays.
4. Feedback and Layout.
5. Planning and Socials.
6. Editors, Displays and Navigation.
7. Chat, Customizers and Assets.

- [ ] Compare existing implementations with approved Figma masters.
- [ ] Reconcile all Heading, PageHeading and SectionHeading variants.
- [ ] Separate semantic heading levels from visual typography variants.
- [ ] Verify all approved text, boolean, variant, slot and nested component properties.
- [ ] Reconcile Button, StudioButton, CTABlock and Progress pilot findings.
- [ ] Verify accessible icon-only actions and the StudioButton loading indicator.
- [ ] Preserve backward-compatible component defaults.
- [ ] Remove unnecessary duplicate implementations.
- [ ] Update stories, documentation and tests for changed components.

### P2.5 — Implement missing UI components

Use the approved component gap inventory in the Figma Design Library plan.

- [ ] Implement approved missing reusable components.
- [ ] Extend existing components instead of creating duplicates.
- [ ] Reconcile page-derived patterns, including selection action bars, editor toolbars, preview toolbars, settings rows, layout pickers and planning controls.
- [ ] Reconcile existing React implementations that lack matching Figma contracts.
- [ ] Complete ThemeCustomizer and ComponentCustomizer parity.
- [ ] Support meaningful states, responsive layouts and semantic variables.
- [ ] Add Storybook stories, tests and public exports.
- [ ] Keep unapproved concepts, including FolderStack alternatives, outside implementation scope.

### P2.6 — Generalize homepage and page components

Use the approved Homepage Component Review and page-derived component inventory from the Figma plan.

- [ ] Audit `packages/ui/src/sections/home-section`.
- [ ] Review the existing [Platform Dark Storybook homepage](http://localhost:6006/?path=/story/apps-my-dev-studio-views-home-home-page--signed-in&globals=brand:platform;mode:dark).
- [ ] Extract reusable components into their approved shared UI categories.
- [ ] Remove unnecessary Home prefixes from genuinely reusable components.
- [ ] Reconcile carousel, masonry, ThemePicker, ThemeLab, SectionLibrary, ChatLauncher, FAQ and CTA compositions.
- [ ] Reuse existing Carousel, MasonryGrid, ItemCollections and other compatible components.
- [ ] Parameterize content, actions, variants and configuration.
- [ ] Keep route-specific behavior, data loading and translations with the appropriate application owner.
- [ ] Update exports, consumers, stories and tests.
- [ ] Preserve the approved homepage appearance and behavior.

Pages compose the library; they do not own reusable UI components.

### P2.7 — Reconcile the Section Library

- [ ] Implement all approved reusable section families and variants.
- [ ] Verify section composition, spacing and heading contracts.
- [ ] Reuse finalized shared UI components.
- [ ] Resolve remaining nested Checkbox, Button, Tabs and heading dependency findings.
- [ ] Preserve approved Services variants and editorial layouts.
- [ ] Complete missing Skills and Languages desktop specimens where applicable.
- [ ] Verify existing section data contracts and registry IDs.
- [ ] Review mixed-page compositions, empty states and long content.
- [ ] Update section editors, renderers, catalogs and stories.

### P2.8 — Implement approved pages and templates

#### Platform

- [ ] Reconcile Marketing and Access pages.
- [ ] Implement the merged My Studio dashboard and separate Site Studio.
- [ ] Verify site creation, template selection, import and private draft flows.
- [ ] Reconcile the Page, Portfolio and CV editors.
- [ ] Verify preview, visibility, publishing, settings, translations, domains and billing.
- [ ] Reconcile PageForge AI, Studio Chat and Template Library.
- [ ] Verify editor Preview, Sections and Edit states on mobile.
- [ ] Preserve product interface translations in `@shared/i18n`.

#### User Websites and Templates

- [ ] Reconcile canonical Website Pages.
- [ ] Verify template page sets, artwork, navigation and real destinations.
- [ ] Prioritize Portfolio, Olive & Ember, Fieldnotes, Wild Grove, Mellow and Tallyboard.
- [ ] Resolve page-set mismatches, the Wild Grove product-detail thumbnail and placeholder links.
- [ ] Preserve template branding, authored copy, typography and theme preferences.
- [ ] Preserve stable template and section registry IDs.
- [ ] Reuse approved shared components and sections.
- [ ] Verify Visitor Chat uses only permitted published content.

#### User Applications

- [ ] Reconcile Management, Tasks, Productivity, Boards, Calendar, Fitness, Nutrition, Jobs and Assistant designs.
- [ ] Define installed app-page contracts, slugs, owner access, public audience and release state.
- [ ] Verify which capabilities are implemented, missing or unsupported before enabling them.
- [ ] Preserve approved Fitness behavior.
- [ ] Keep connected sources and private records private.
- [ ] Limit public demos to sample data and explicitly approved content.
- [ ] Verify calendar consent, keyboard task completion and accessible board moves.
- [ ] Separate public job listings from private application tracking.

### P2.9 — Verify responsive behavior and accessibility

- [ ] Verify relevant 320, 390, 768, 1024 and 1440 px layouts.
- [ ] Verify desktop, tablet and mobile navigation.
- [ ] Verify English and Turkish content and long labels.
- [ ] Verify Light and Dark, including Platform Dark where specified. Verify the selected palette on independently branded templates.
- [ ] Verify normal text contrast of at least 4.5:1 where applicable.
- [ ] Verify keyboard navigation, focus, accessible names and 200% zoom.
- [ ] Verify reduced motion and animation behavior.
- [ ] Verify loading, empty, error, disabled, retry and recovery states.
- [ ] Run Storybook component and browser interaction checks.
- [ ] Verify affected apps for visual and behavioral regressions.

### P2.10 — Complete product, performance and release verification

#### PageForge release path

Existing private workspaces live at `/studio/sites/{siteId}`, with public sites at `/{handle}`.

- [ ] Replay signed-in blank, template, AI and supported import journeys.
- [ ] Verify first save produces a private draft.
- [ ] Confirm the first public address is selected during publication.
- [ ] Verify duplicate submissions, owner isolation, autosave conflicts, unsafe media, reserved handles and rollback.
- [ ] Verify real snapshot publication and republication on an approved preview deployment.
- [ ] Check draft versus public release isolation.
- [ ] Keep menu inclusion separate from public visibility.
- [ ] Check localized navigation, aliases, legacy redirects, sitemap and robots.
- [ ] Record database migration status independently for repository, local, CI and hosted environments.
- [ ] Verify desktop and phone flows with at least two accounts.

Start with `apps/my-dev-studio/app/studio/sites/actions.ts` and `apps/my-dev-studio/uitests/e2e/studio/pageforge/`.

#### Performance and migrated actions

- [ ] Verify signed-out and wrong-owner requests, stale saves, duplicate mutations and upload limits.
- [ ] Refresh stale billing browser tests.
- [ ] Preserve transport-specific routes for downloads, abortable operations, callbacks, webhooks, cron and applicable `keepalive` requests.
- [ ] Measure cold and warm TTFB, LCP, transferred JavaScript and key server requests.
- [ ] Verify inactive editor controls remain lazy.
- [ ] Establish deterministic signed-in browser fixtures and account isolation.
- [ ] Verify CI reliability before increasing concurrency.
- [ ] Record comparable performance measurements and actual environment details.

#### Job Hunter import rollout

- [ ] Verify signed-in paste, preview, confirm and re-import journeys.
- [ ] Cover empty reports, the five/six-item boundary, malicious URLs, duplicates and account isolation.
- [ ] Confirm imported results remain unverified and unscored and generate no notifications or applications.
- [ ] Verify `20261121033000_chatgpt_job_import_reports.sql` at applicable migration stages.
- [ ] Verify the hosted rate-limit dependency and feature gate.

Reference `docs/testing/manual/chatgpt-job-import.md`.

#### Final engineering verification

- [ ] Run applicable repository checks, including `pnpm check`.
- [ ] Run focused unit and integration tests.
- [ ] Run affected Storybook and Playwright checks.
- [ ] Verify shared package and affected application builds.
- [ ] Regenerate and validate catalogs where required.
- [ ] Review package exports, architecture and documentation.
- [ ] Record actual commands, results, blockers and skipped checks.
- [ ] Obtain approval before any deployment or publication.

## 3. Mezatonline proposals

Keep Mezatonline shared UI proposals separate from the MyDevStudio release unless explicitly prioritized.

Reuse approved generic Banner, StatusIndicator, Lightbox, CardGroup, PageHeader and Card improvements where compatible.

Keep auction-specific UI and business behavior in Mezatonline. Verify backward-compatible defaults, localization and accessibility.

## 4. Preserved evidence

The December 7 review recorded 241 canvas dispositions, 64 mapped V12 references and 47 rendered or played specimens. The 108-board view contained 68 Keep, 38 Improve and two Blocked.

Preserve prior implementation, performance and design review evidence. Treat historical measurements and test outcomes as baselines, not current verification.

Use the [Figma Design Library plan](2026-12-08-figma-design-library-plan.md) for finalized component decisions and approved design references.

## 5. Code Connect handoff

For each completed reusable family, record:

`Family | Figma node/key | React source | Public export | Approved props/variants | Story | Verification | Remaining gap`

Hand off only stable, verified component contracts to the [Code Connect Plan](2026-12-08-figma-code-connect-plan.md).

Do not create final mappings for components whose public APIs, ownership or variants are still changing.

## 6. Completion criteria

Implementation is complete when:

- Approved themes and variables are synchronized.
- Shared UI ownership is aligned with Figma.
- Approved missing components and variants are implemented.
- Sections, pages and templates consume the shared library.
- Relevant behavior, accessibility, tests and builds are verified.
- Remaining gaps are documented and explicitly accepted.
- Final component contracts are ready for Code Connect.

Code Connect publication is not part of this plan.
