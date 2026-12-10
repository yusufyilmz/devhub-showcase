# UI package migration

Repository copy of the [master implementation plan](https://app.notion.com/p/43131f7bdb5681de8a07e2d7fa3dfa8f), retrieved December 10, 2026. Ticket status lives in Notion. The [foundation register](../../docs/designs/ui-v2-foundations.md) records current checkout evidence.

**Canonical implementation plan — UI Package Migration.** Read this before beginning any UIV2 ticket. It captures the detailed design decisions, audits, source findings and delivery rules from Yusuf's UI migration discussion. The [mydevstudio](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568108bc9f000ce0c9f175) is the execution tracker; this document is the shared reference, not a second backlog.

Related: [MyDevStudio Product Requirements and Rollout Plan](https://app.notion.com/p/42b31f7bdb5681bfa0afc50523907a8a) · [Section Builder — reusable composition, editor and complete section migration](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52) · [mydevstudio](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43031f7bdb568158b943000cc72b09b8) · [Repository](https://github.com/yusufyilmz/devhub-showcase) · [Figma UI directory](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041).

Source: the supplied conversation transcript (Pasted text(6).txt) and current discussion, including prior reported Figma/repository audits. Historical measurements are not fresh verification. The six shared conversation URLs are retained at the end. Task status is managed in the board; this plan must not be used to claim completion of runtime work.

## 1. Goal, decisions and scope

MyDevStudio is evolving its design contracts, theme/motion system, section structure, Section Builder, Page Builder, AI-generated pages and Figma Code Connect together. Introduce a new UI workspace (working name `@shared/ui-v2`) rather than forcing the future architecture into the existing package. Keep UI v1 working and maintenance-only except necessary fixes. Share one theme source across v1 and v2. Reuse sound existing implementations and accessible primitives; migrate feature by feature rather than copying the whole package or rewriting every component. Once parity and consumer cutover are verified, retire v1 and promote v2 to the canonical `@shared/ui` package (confirm actual workspace naming).

**Non-goals:** a second independent design system or theme store; gratuitous animation on every UI component; parallel section/page schemas, registries, editors or services; a big-bang migration; unnecessary dependencies or variant proliferation; delaying the working builder until every optional decorative effect is implemented. No publication, commit, push or deployment without request. Preserve unrelated work.

**Decision rationale:** there is enough design variety already. Consolidating and reusing existing layers, tokens and controls makes the authoring system easier to build. The principal risk is spending months perfecting hundreds of components without shipping a usable page-builder slice. Validate one real composed section early, then migrate incrementally.

## 2. Baseline: what was already done in Figma

These are reported historical results from the conversation; refresh live Figma before modifying masters, and distinguish native playback from structural checks.

- Removed redundant UI / Customizers index (1336-6112; six destinations already under Editors & Customizers) and UI / Core (shadcn) (1149-734); relocated 18 intact families: Overlays 10, Feedback 7, Displays 1. Preserved IDs, child structure, existing page numbering and Core coverage note; updated directory/cover links.
- Reviewed 17 UI/foundation pages before merging Colors; rearranged 16, repositioned 164 blocks, fixed three undersized variant-set boundaries and three Layout overlaps, preserved alphabetical Lucide grid (876 masters reported). Final top-level overlap check reported zero. Typography and Icons remain independent libraries. These are historical canvas counts, not current inventory promises.
- Merged standalone Colors into [01 — Foundations / Tokens & Themes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040), preserving color variables, IDs and explicit modes. Five groups: [01 Colors](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2615-1399) (primitive, semantic, brand, light/dark); [02 Geometry](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2615-1400) (spacing, radius, borders, breakpoints); [03 Visual Effects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2615-1401) (shadows, appearance, backgrounds and masking); [04 Motion & Animation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2615-1402) (duration/easing, presets, preferences); [05 Themes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2615-1403) (brand combinations/reference).
- Added 19 linked Background examples: 8 [source-backed effects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2614-956), 8 [animation presets](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2614-1156), 3 [masks](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2614-1099). Background masters remain in UI / Layout, not Foundations. Added eight shared [interaction motion behavior reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2620-3634) examples. Existing variable modes and links were reported preserved; static specimens inspected, native tracks and shader bindings structurally verified; interactive playback still open.
- Actions Figma batch implemented structurally; original 120 StudioButton variants preserved; selection reactions, hover/press/focus specimens, 40 spinner tracks, CTA and selection bar demonstrations. No new Figma variables were required for that batch. UIV2-008 remains In review for actual playback and parity, not Done. No code change is implied by these design updates.

## 3. Shared theme: detailed styles audit and extraction decisions

Historical read-only repository baseline: [packages/ui/src/styles at a33ccfe5](https://github.com/yusufyilmz/devhub-showcase/tree/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/styles). Local checkout requested: `/Users/yusufyilmaz/code/freelance/projects/devhub-showcase/packages/ui/src/styles`. The prior audit inspected GitHub main, not local uncommitted changes. Refresh the selected checkout, read root/scoped `AGENTS.md` and relevant repo skills, pin current ref and trace consumers. Existing theme functionality was distributed across ui, config, types and runtime; no separate theme workspace was observed on that main ref. Most non-color foundations already exist; do not introduce new variables before reconciling existing ones.

### 3.1 Existing non-color capabilities

| Foundation | Reported support | Decision |
| --- | --- | --- |
| Spacing | Eight semantic steps | Keep |
| Density | Compact, Comfortable, Spacious | Keep |
| Radius | Scalable radius tokens | Consolidate |
| Borders | None, Thin, Base, Thick | Keep |
| Shadows | Elevations/intensity levels | Consolidate |
| Typography | Family, weight, tracking, size, line height | Keep |
| Heading sizes | Responsive section/display sizes | Keep |
| Containers | Small, Medium, Large | Keep |
| Scale | Global text/component scaling | Consolidate |
| Opacity | Configurable levels | Consolidate |
| Blur | Seven intensity levels | Consolidate |
| Gradients | Subtle and Vivid | Keep |
| Perspective | Flat, Normal, Dramatic | Keep optional |
| Transitions | Fast/Medium/Slow and appearance presets | Consolidate |
| Animations | Shared CSS keyframes/presets | Reorganize |
| Reduced motion | Existing accessibility overrides | Improve |

### 3.2 Known conflicts to resolve

| Area | Prior audit finding (verify on current checkout) |
| --- | --- |
| Radius | --radius-lg is 12px in primitives; Tailwind computes differently. |
| Shadows | Recipes repeated in primitives and Tailwind mappings. |
| Blur | --blur and --blur-level differ. |
| Opacity | --opacity and --opacity-level coexist. |
| Motion | Overlapping timing and easing responsibilities. |
| Dark mode | Two Tailwind dark-mode selector definitions. |
| Global styles | Body, typography, scrolling and accessibility spread across files. |
| Legacy aliases | Old color and layout utility names supported. |
| Theme scope | Several appearance rules tied to :root; complicates independent previews. |
| Keyframes | reveal-shimmer and card-entrance defined twice. |

Some duplications may be intentional legacy support. Resolve units, modes, cascade/precedence, computed values, token roles, generated CSS and compatibility deliberately rather than deleting by name. Check all color primitives/semantics/palettes, typography, geometry, density, responsive breakpoints/containers, focus, effects and motion. Document exact Figma→CSS→TypeScript→Tailwind mappings, per-mode values, defaults and explicit gaps; preserve variable IDs and bindings. Audit Figma style variables versus source before approving a token delta.

### 3.3 Every stylesheet disposition

| Relative path under styles/ | Proposed disposition |
| --- | --- |
| tokens/primitives.css | Extract canonical primitive tokens. |
| tokens/palettes.css | Preserve brand palettes. |
| tokens/platform.css | Preserve platform tokens. |
| tokens/portfolio.css | Preserve generated tokens and generation process; preserve contrast tests. |
| tokens/appearance.css | Refactor preference rules and remove duplications after tracing consumers. |
| tokens/tailwind.css | Simplify semantic Tailwind mappings. |
| tokens/typography.css | Consolidate typography rules. |
| tokens/spacing-utilities.css | Preserve semantic density utilities. |
| tokens/theme-modes.css | Consolidate mode resolution. |
| tokens/base.css | Merge with browser foundations. |
| foundation/browser-base.css | Consolidate. |
| foundation/document.css | Consolidate. |
| foundation/motion.css | Separate shared and component-specific animations. |
| foundation/theme-aliases.css | Keep as UI v1 compatibility adapter. |
| foundation/platform-rgb.css | Preserve portfolio palette adapter. |
| portfolio/bundle.css | Preserve palette integration. |
| portfolio/presets.css | Move layout-specific rules to components or templates. |
| portfolio/layouts.css | Migration marker; candidate for retirement only after consumer checks. |
| foundation.css | Clean shared foundation entry, keep compatibility import. |
| app.css | Keep app stylesheet entry. |
| components.css | Trace consumers before retiring. |
| ../cards/surfaces.css | RevealCard masking, animation, expansion and tilt: move recipe to appropriate UI v2 component owner. |

Trace actual consumers of each entry before removal. Preserve generated portfolio token/palette process, contrast tests, platform palette adapters, typography and density. Keep app-specific layout and component recipes with owners. Avoid double preflight/global base, conflicting CSS selectors or duplicated keyframes. This is an extraction decision matrix, not a claim that files have already been migrated.

### 3.4 Proposed single-source architecture

```txt
packages/
  theme/                       # shared canonical tokens & appearance (proposed)
    src/
      tokens/                  # colors, spacing, radius, typography, shadows, effects, motion, layout
      themes/                  # palettes, modes, platform, generated portfolio
      appearance/              # density, preferences
      foundation/              # base, accessibility, tailwind mapping
      index.css
  ui/                          # legacy maintenance + compatibility adapters
  ui-v2/                       # new canonical component design during migration
```

Simplify file boundaries if current ownership already provides a better home; do not make a separate file for every tiny family. Reuse current ThemeProvider, boot/SSR behavior, config/types/runtime preference storage and aliases, rather than a second store. Check `packages/config/src/theme`, `packages/runtime/src/storage/themePreferences.ts`, UI theme provider/store, appearance boot/client and palette generator.

Scope variables by the effective theme root of each page/section/preview; simultaneous editor previews can use different brand, light/dark and density without mutating app root or sibling preview. Inherit omitted values, explicit reset removes local override. Retain persisted preference compatibility. Test hydration, system mode, portals, and brand/density/appearance combinations. Keep token variables as foundational values; UI-specific recipes (e.g. Aurora, RevealCard, shimmer) consume them; authored page/section configuration selects supported options, never invents arbitrary CSS or a second theme system.

Related: [Audit UI v1 and establish the UI v2 migration register](https://app.notion.com/p/43131f7bdb56812089d2dd9d482050be) · [Reconcile Figma variables and the canonical theme token contract](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) · [Extract shared theme CSS, Tailwind foundations and UI v1 compatibility](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7) · [Unify theme preferences, provider and scoped builder previews](https://app.notion.com/p/43131f7bdb56817b89abc1d0ae7f677a).

### 3.5 `DESIGN.md` — canonical design contract

Added requirement: - Locate and read the existing repository `DESIGN.md` and any scoped design documents. After the theme variables and canonical mappings are approved, update or rewrite the canonical `DESIGN.md` using verified source values, not illustrative colors or guessed sizes. Preserve still-valid brand rationale and usage rules.

- Follow the [requested DESIGN.md guide](https://www.md-design.io/guide), [writing guidance](https://www.md-design.io/learn/how-to-write-a-design-md) and [upstream specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md). Resolve the actual supported schema/version from the official tooling at implementation time; do not assume older examples are current.
- Use valid YAML token groups for colors, typography, spacing, rounded corners, component properties, and motion if supported by the selected version. Use valid references, resolved values/units, and canonical English section headings in specification order. Describe theme roles, brand/light/dark modes, density, layout, elevation, borders, effects, animation, transitions, reduced motion, accessibility and component usage in the Markdown guidance where the schema cannot represent them. Do not invent unsupported token groups or imply a single static palette represents every theme.
- Keep Figma → canonical theme → `DESIGN.md` traceability. The document is a maintained design contract derived from the canonical shared values; it must not become an independently edited second token source. Distinguish default reference theme from mode/brand overrides and link the actual source for dynamic values. Make it concise enough for coding agents; link deeper specifications and this master plan instead of duplicating every variant.
- Run the official `DESIGN.md` linter using a verified, pinned compatible version of @google/`design.md`, inspect the rendered guideline using [md-design.io](http://md-design.io), check token references and contrast, and compare the documented values with the approved Figma register and actual CSS/TS/Tailwind definitions. Record commands/results and any legitimate schema limitations.
- UIV2-002 must include the approved-token `DESIGN.md` update as a deliverable. When UIV2-003/004 implement the shared theme extraction/preferences, recheck and refresh the document against the actual code before declaring the foundations complete. Require future theme changes to update `DESIGN.md` in the same change; reference it from existing agent guidance where appropriate without duplicating instructions.

Acceptance gate: [Reconcile Figma variables and the canonical theme token contract](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) produces the revised file; [Extract shared theme CSS, Tailwind foundations and UI v1 compatibility](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7) and [Unify theme preferences, provider and scoped builder previews](https://app.notion.com/p/43131f7bdb56817b89abc1d0ae7f677a) verify the final runtime values and maintain the document. The exact guide URL was unavailable to the current web reader, so the linked writing guidance and upstream spec inform this requirement; the implementation agent must check the requested guide and current CLI schema before writing.

## 4. Motion, animation and transition policy

The main gap was functional motion, not decorative animation. Audit found many static hover/selected/focused/expanded/collapsed variants without connected native reactions. Corrected final historical read-back: 323 component families/masters and 1,535 variants/standalone components across 14 categories excluding Icons (supersedes preliminary 306 / 1,430). The register must refresh these counts. Existing reactions/keyframe/shader coverage does not measure overall quality and does not imply all components require animation.

| Level | Purpose | Proposed range (not new tokens) |
| --- | --- | --- |
| Interaction | Hover, press, selection, switches | 80–180 ms |
| Structural | Menus, drawers, navigation, expanding panels | 180–350 ms |
| Expressive | Studio CTAs, hero and media effects; opt-in | 300 ms–6 s |

### 4.1 Canonical existing timing tokens (reported values; reconcile in UIV2-002)

| Token | Value | Use |
| --- | --- | --- |
| None / Instant | 0 ms | Reduced motion / immediate |
| Fast | 150 ms | Microinteractions |
| Base transition | 200 ms | Standard transition |
| Medium | 300 ms | Structural changes |
| Smooth transition / animation | 400 ms | Content reveal |
| Slow | 500 ms | Expressive transition |
| Bouncy transition | 500 ms | Optional emphasis |
| Bouncy animation | 600 ms | Optional emphasis |

Use existing easing definitions and verify exact CSS→native mapping; interaction examples use standard cubic-bezier(0.4, 0, 0.2, 1). Do not invent timing values for each component. Document any specific effect duration separately (e.g. spinner 1s linear and linked shimmer example 1.1s) and reconcile the live master rather than generalizing these into new foundation tokens. Native decorative timeline specimens are three-second previews, not automatic production CSS loops.

### 4.2 Reusable behavior and decorative presets

| Behavior preset | Intent |
| --- | --- |
| Fade | Menus/content; opacity |
| Scale / press | Buttons/dialogs; 97% press then return |
| Slide | Drawers/panels; directional entrance |
| Expand | Disclosure height; preserve focus |
| Lift | Interactive cards; subtle 2px example |
| Shimmer | Loading and branded CTA light sweep; optional one-shot |
| Reveal | Media/headings/content; opacity + transform |
| Stagger | Collections with short offsets; no content delay |

Decorative animations are separate: None, Float, Pulse, Glow, Spin, Bounce, Ping, Wiggle. Background effects and interactive masking are also separate from primitive tokens. Prefer static default; reduce or disable optional decoration for disabled/loading states, under OS reduced-motion and explicit theme preference. Direct focus, drag feedback, keyboard state, error/readability and status must remain available immediately. Avoid hidden initial server-rendered content, hover-only essential content, animation behind a pointer, layout shifts, repeated stream-token motion and distraction. Prefer opacity/transform to costly layout animation. Keep accessible semantics, focus-visible, keyboard, touch, modal/portal, live announcements and reduced motion in component acceptance tests.

### 4.3 CSS-first, Framer Motion when necessary

| Behavior | Technology |
| --- | --- |
| Button hover/focus/press; checkbox/radio/switch | CSS/Tailwind |
| Spinner/skeleton/pulse; Background orbit/pulse/spin | CSS keyframes |
| Tooltip/dropdown/popover | Existing Radix state-based CSS |
| StudioButton shimmer/glow | CSS/Tailwind |
| Cursor spotlight, parallax | Motion values + CSS masking where justified |
| Dialog/drawer | CSS default; Motion for complex transitions |
| RevealCard | Motion layout/presence |
| Tab indicators | Motion layoutId where needed |
| Sidebar | Motion if structural transition warrants it |
| Gallery/lightbox | Motion where useful |
| Section entrance/stagger | Opt-in Motion |
| Page builder layout changes | Motion layout |
| Board drag/drop | Existing DnD library + Motion only where compatible |

Reported workspace catalog at the pinned audit: Tailwind CSS 4.3.5, Framer Motion \^14.14.0, tw-animate-css \^1.4.0. Framer Motion was already a UI dependency. Verify actual installed/locked version, APIs and package exports. Earlier discussion suggested `motion/react` and `motion/react-client`; those are entry points of the motion package, not automatically valid for the installed framer-motion dependency. Reuse the current compatible library and entrypoint; no duplicate motion + framer-motion dependency or package switch without justification/approval. Use LazyMotion only when it measurably reduces bundle cost. Preserve Next.js Server Components and isolate client features.

Proposed UI v2 `motion/` ownership (adapt to real source): `tokens.ts` (duration/easing mapping, not duplicate values); `variants.ts` (fade/slide/scale/reveal/stagger); `transitions.ts`; `motion-provider.tsx` (reuse preference provider, avoid unnecessary global client wrapper); `motion-reveal.tsx`; `motion-presence.tsx`; `hooks/` for cursor/reduced-motion/interaction. Component-local styles stay at component owner. No separate animation workspace by default.

Related: [Implement shared CSS-first motion and Framer Motion integration](https://app.notion.com/p/43131f7bdb5681909033cae5f0ef5bab) · [Set up UI v2 Storybook, visual QA and Code Connect migration conventions](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1).

## 5. Background: consolidate capabilities, not more effects

[Canonical Background](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=740-8082) · [Background section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1164-8976) · [Custom layers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2587-8365) · [Legacy presets](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=398-8978) · [Motion/masking](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2608-8193) · [Site Creation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1196-57984).

### 5.1 Original issue and delivered structural changes

Originally two overlapping architectures: 27 preset variants versus 7 configurable layers; only 4 of 12 surfaces directly as legacy presets; effect catalog inconsistent. All 18 original preferred choices resolved, but Login Orbit was missing from configurable picker; Eclipse experimental and Folded Light both proposed/integrated. Main and configurable supported Aurora/Mesh/Orbs, Grid/Spotlight/Waves/Grain, Platform, Milky Way, Home Orbit, Portfolio Halo and Folded Light. Radial/Linear, Dots/Lines and Layered/Layered Spotlight should be compositional choices, not separate implementations.

The configurable master was promoted to MyDevStudio / Background, all 27 original legacy variants/IDs retained, Login Orbit integrated, experimental Eclipse removed from preferred approved effects; four custom layers extracted (14 reusable variants). Backdrop blur behind decorative layers/surface, overlay at front. Eleven colored surfaces bound to semantic variables; Transparent intentionally has no fill. Scaling constraints and parent clipping structurally verified. Compared with React Background.tsx/types.ts/styles.ts at a33ccfe5. Later two opt-in controls added, resulting in 13.

| Independent control | Reported options |
| --- | --- |
| Surface | 12 |
| Gradient | 14 |
| Pattern | 7 |
| Effect | 17 approved picker choices (verify live inventory) |
| Image mask (image) | 7 |
| Overlay | 7 |
| Backdrop blur | 7 |
| Custom gradient | 5: none/radial/linear/layered-radial/spotlight-preview |
| Grid | 3 |
| Lines | 3 |
| Dots | 3 |
| Animation | 8: None, Float, Pulse, Glow, Spin, Bounce, Ping, Wiggle |
| Mask | 3: None, Fixed Spotlight, Cursor Spotlight |

React named source-backed effects: Aurora, Mesh, Orbs, Grid, Spotlight, Waves, Grain, Milky Way. Platform is a React gradient; Platform glow, Home Orbit, Portfolio Halo, Login Orbit and Folded Light are Figma artwork recipes, not named React effect values. Eclipse remains experimental. Reconcile exact runtime props and do not invent named effect values. Custom gradient, dots, grid and lines are structured geometry controls; string and custom gradient are alternatives for the same runtime gradient; use one choice, not both. Radius/shadow use shared tokens/styles. Image mask is distinct from interactive radial Mask. Default transparent/static decoration and no animation/mask. Use Default, Card, Home Hero, Portfolio Hero, Login, Platform, Milky Way and Folded Light as preconfigured instances rather than independent implementations; preserve existing legacy instances until verified migration.

### 5.2 Full-page coverage, native motion and masking

The linked Site Creation page had backgrounds stopping mid-screen. 16 of 16 folded-light backgrounds were reported resized/reparented to owning screens behind foreground, absolute positioning with stretch constraints; foreground positions and dimensions unchanged. Verify narrow/long pages, full height and width, clipping, stacking, theme and content readability; retain links.

Standard Design prototyping supports hover, enter/leave, timed reactions and Smart Animate, but not continuous pointer coordinates. A newer mouse-aware native shader was built (compiled successfully, reported) to support true cursor position, fixed center and adjustable radius/softness/outside opacity. Mask affects only its selected artwork, not surface, sibling layers or foreground. Native 8-mode Animated wrapper adds separately swappable decorative artwork, None default, with seven active keyframe tracks retained in linked review instances. Figma shader/timeline structure verified; actual interactive playback remains untested. Runtime equivalent may use CSS keyframes and motion values/CSS masking; keep default static, touch/fixed fallback, reduced-motion fallback and full foreground accessibility. Do not mask the whole content frame.

### 5.3 Remaining gate

- [ ] Verify approved picker choices and catalog, legacy recipe composition, token bindings of all decorative effects, native keyframes/shader playback; exclude experimental options from production API.
- [ ] Verify light/dark and different brands, desktop/mobile, full-page stretch, clipping, semantic contrast and all 13 control combinations; record static/runtime-only differences.
- [ ] Migrate legacy instances safely, preserve node IDs until dependent designs mapped, keep preconfigured recipes and complete supported Card/Section use.
- [ ] Implement React API parity in UI v2 with appropriate responsive/theme/reduced-motion behavior; update component descriptions, Storybook/tests and actual Code Connect mappings, never map preview-only wrappers.

Related: [Layout — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568189b6ffecfa653e564e) / [Layout — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568108beaffc207cc039ea) · [Prove the UI v2 architecture in a real composed section](https://app.notion.com/p/43131f7bdb5681be8f3bec2422dbf45f). Coordinate existing SectionBackground contract and Section Builder rather than inventing a second schema.

## 6. StudioButton and standard Actions: detailed contract

[StudioButton section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=118-857) · [master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=118-1103) · [Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=118-856) · [Appearance](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2619-20026) · [Effect](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2619-20067) · [interactive wrapper](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2620-3726) · [playground](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2620-4040) · [standard action previews](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2622-2567) · [CTA/selection examples](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2622-28578).

Button is functional and predictable (forms/dashboards/settings); StudioButton is expressive and branded (landing pages, portfolio, hero, onboarding, important CTAs). Existing StudioButton: 10 types, 4 sizes, icons, loading and disabled; 120 variants. Preserve them and original IDs. Use independent nested controls, not multiplying the matrix. Reuse Background/effect artwork or shared recipes rather than duplicating an effects system. Proposed treatment:

| Appearance / effect | Design intent |
| --- | --- |
| Classic | Existing restrained appearance; static default |
| Signature | Premium theme gradient with soft inner highlight |
| Aurora | Slow-moving theme-aware gradient, optional |
| Glass | Translucent surface and backdrop blur |
| Luminous | Quiet interior, luminous gradient outline |
| Shimmer | Subtle light sweep on hover |
| Spotlight | Cursor-following light within button, optional fixed/touch fallback |
| Appearance: Classic, Signature, Aurora, Glass, Luminous. Effect: None, Shimmer, Spotlight. Motion: None, Lift, Glow, Sweep; transitions consume foundation presets. Validate approved live property contract (some were existing concurrent design changes). Begin with Signature/Glass/Luminous and optional shimmer/cursor rather than forcing motion on every CTA. Color follows selected theme. Hover light/glow/mask; press \~97% with 150ms where appropriate; accessible focus ring; loading spinner 1s linear preview with stable width and label; disabled no decorative motion or clicks; reduced motion static. Fix prior clipped StudioButton property table if still present. | |

Already reported Actions changes: Button/IconButton/ScrollButton interactive hover/press/focus specimens (focus a visual reference, not delayed keyboard behavior), Toggle and ToggleButton selection reactions, ToggleGroup 150ms single-select reactions and explicit removal of inherited disabled reactions, StudioButton all 40 loading variants have spinner rotation, linked SelectionActionBar 300ms slide/fade + 8px, CTA opt-in 400ms reveal, ActionGroup inherits child behavior. All original variant counts preserved, structural reaction targets and static screenshots checked; actual playback and runtime parity still required. No new theme variables were required by this design batch. Use the actual public React components as Code Connect targets, never prototype-only wrappers. [Actions — verify and finish Figma motion revision](https://app.notion.com/p/43131f7bdb5681ac8c6adefc2404204e) / [Actions — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568159aa52d209fedab704).

## 7. Category-by-category implementation matrix

This is the detailed behavioral inventory from the conversation. Component names are design-family names; the migration register maps actual source exports, variants, helpers and consumers. Review every family including static decisions and any newer additions. Each category has a Figma ticket and a code + Code Connect ticket; do not force motion on every master. Overlays and Navigation share one menu transition/style; drag/resize always tracks the pointer immediately. Actions and Layout include the full contracts above.

### Actions

P0; Figma batch In review · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20891) · [Actions — verify and finish Figma motion revision](https://app.notion.com/p/43131f7bdb5681ac8c6adefc2404204e) / [Actions — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568159aa52d209fedab704)

| Component | Required / proposed behavior |
| --- | --- |
| Button | Hover color, pressed feedback, spinner; restrained and predictable. |
| StudioButton | Signature/Aurora/Glass/Luminous styling, optional shimmer, spotlight, glow, lift/sweep. See detailed contract below. |
| IconButton | Hover background, pressed scale, icon transition. |
| ScrollToTop / ScrollButton | Fade/slide into view, smooth scroll in runtime (instant under reduced motion). |
| Toggle / ToggleButton | Smooth selected-state transition. |
| ToggleGroup | Moving selection indicator where appropriate; single selection; no disabled click. |
| SelectionActionBar | Fade + slide on selection start/end, not every count change. |
| CTABlock | Opt-in entrance reveal. |
| ActionGroup | Inherit child behavior; no independent animation. |

### Forms

P0 · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20893) · [Forms — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681e7861bc0b57082c016) / [Forms — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568194922ef26ca4b3cca2)

| Component | Required / proposed behavior |
| --- | --- |
| Input / TextField / Textarea | Focus border/ring, validation-message reveal; validation is immediate and readable. |
| Checkbox | Checkmark appearance and fill transition. |
| RadioButton / RadioGroupItem | Selection indicator transition. |
| Switch | Sliding thumb and track color. |
| Select | Dropdown entrance and chevron rotation. |
| Tabs | Sliding active indicator; optional content crossfade. |
| Slider | Smooth keyboard-driven value changes; direct tracking while dragging. |
| InputOTP | Active field and caret transitions. |
| FileUpload | Drag-over feedback, upload progress. |
| Calendar control | Date selection and month navigation. |
| ProductOptionSelector | Selected border transition. |
| SettingsRow | Inherit nested control transitions. |
| LoginScreen | Optional Background motion only. |

### Overlays

P0; critical shared interaction · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20894) · [Overlays — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681e7b597feded6522bf6) / [Overlays — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681babb47e058eb80693d)

| Component | Required / proposed behavior |
| --- | --- |
| Dialog / AlertDialog | Backdrop fade, content fade and subtle scale. |
| Drawer / Sheet | Directional slide with backdrop fade. |
| HoverCard | Delayed fade and slight translation. |
| ContextMenu / DropdownMenu | Anchored fade/scale. |
| Menubar | Menu opening and submenu transition. |
| Command | Dialog entrance and selected-row feedback. |
| Popover | Origin-aware fade and translation. |
| Tooltip / AnimatedTooltip | Delayed entrance and quick exit. |
| Accordion / Collapsible | Height transition and chevron rotation. |
| SegmentedControl | Moving selection indicator. |
| Lightbox | Fade, media navigation and optional zoom. |

### Feedback

P0; critical loading/status · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20895) · [Feedback — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681569986e76d7c31cdcf) / [Feedback — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568147901de88c848d79ea)

| Component | Required / proposed behavior |
| --- | --- |
| Toast / Snackbar | Slide/fade and dismissal. |
| Progress | Smooth value change; retain existing indeterminate motion. |
| Spinner | Rotation while loading. |
| Skeleton | Subtle pulse or shimmer. |
| StatusIndicator | Optional pulse for genuinely live activity. |
| Chip | Selected-state and removal feedback. |
| Tag / Badge | Optional shine for special branded use only. |
| Alert / Banner | Entrance and dismissal. |
| Feedback | Success/error state transition. |
| Avatar / EmptyState | Static default. |

### Layout

P0; selective motion · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20896) · [Layout — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568189b6ffecfa653e564e) / [Layout — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568108beaffc207cc039ea)

| Component | Required / proposed behavior |
| --- | --- |
| Background | 13 independent layer/motion/mask controls; verify parity, full-page stretching and cursor playback; see detailed contract below. |
| Resizable | Direct drag feedback; smooth collapse and restore. |
| Header | Sticky-header appearance transition. |
| Footer | Static. |
| EditorToolbar | Saving, saved and failed-state transitions. |
| PreviewToolbar | Viewport switching. |
| Section | Optional entrance reveal. |
| SectionHeader / SectionContent | Inherit section reveal. |
| Paper | Optional elevation on interaction. |
| Flex / Divider / AspectRatio | Static. |

### Typography

P1; optional · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1042) · [Typography — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568173b72ad59d98fc787d) / [Typography — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681319ba3fbfb3b3f36fe)

| Component | Required / proposed behavior |
| --- | --- |
| Text / Heading | Static by default; preserve semantic text and heading level. |
| PageHeading / SectionHeading | Optional fade, slide, blur reveal and staggered text for landing pages; preserve typography and numbering/heading variants. |

### Cards

P0 · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20892) · [Cards — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb56810c8adfd26d292d12c1) / [Cards — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681cb9b07f4f925adb1cc)

| Component | Required / proposed behavior |
| --- | --- |
| Card | Optional hover elevation, border and shadow transition. |
| CatalogItemCard | Selected border, hover image zoom, subtle lift. |
| RevealCard | Compact-to-expanded content animation. |
| HoverOverlay | Image overlay and content reveal. |
| CardGroup | Optional staggered entrance. |
| MetricCard | Optional number interpolation and chart reveal. |
| SectionCard | Hover/selected-state transition; preserve complete Card contract. |
| ContentItem | Optional media reveal for interactive items. |

### Navigation

P0; critical shared menu consistency · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20901) · [Navigation — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681829e43ff51092c72d1) / [Navigation — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568117856fd29dd0d9aff4)

| Component | Required / proposed behavior |
| --- | --- |
| ProfileMenu | Shared menu entrance/exit; existing visual menu contract. |
| ProfileMenuItem | Hover and active feedback. |
| ThemeModeSwitch | Sun/moon icon transition. |
| LanguageSelector | Menu transition. |
| SearchField | Focus and optional expansion. |
| AppSidebar | Expand/collapse. |
| SidebarNavRow | Active-state transition. |
| SectionNavigator | Active indicator. |
| NavigationMenu | Dropdown and panel transitions. |
| MobileMenu | Slide and backdrop fade. |
| SiteHeader | Sticky appearance transition. |
| TeamSwitcher / NavUser | Shared menu transitions. |
| QuickLinks | Review existing hover interactions. |
| Pagination | Active page transition. |
| SkipLink | Immediate accessible focus visibility. |

### Displays

P1 · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20900) · [Displays — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568131a5eec811b0158a3d) / [Displays — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568129966de5537074f348)

| Component | Required / proposed behavior |
| --- | --- |
| ListItem | Selection and hover. |
| LogoCloud | Optional controlled marquee; allow pause. |
| LocationMap | Loading-to-ready crossfade. |
| DataTable | Selection, sorting and row rearrangement; preserve table semantics. |
| CodeBlock | Copy confirmation. |
| Timeline | Optional entrance reveal. |
| IFramePreview | Loading-to-ready transition. |
| FolderStack | Folder expansion and switching. |
| Carousel / ContentCarousel | Slide transitions; review existing interactions. |
| Gallery / GalleryItem | Media zoom and overlay. |
| FeatureMasonry | Optional staggered entrance. |
| Cover | Optional image reveal. |
| VideoPlayer | Playback controls fade. |
| DisclosureItem | Height transition. |
| ContentTabs | Active indicator/content switching. |

### Editors & Customizers

P0; builder priority · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20899) · [Editors & Customizers — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681fb8a87c34df5707450) / [Editors & Customizers — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681468c14c335cd7f5465)

| Component | Required / proposed behavior |
| --- | --- |
| SectionLibrary | Selection feedback and preview reveal. |
| SectionTreeItem | Drag/reorder/selected-state transitions. |
| LayoutPicker | Selected-layout animation. |
| InlineEditor | Editing/viewing transition. |
| SectionInspector | Panel entrance and collapse. |
| ContentEditor | Panel switching. |
| WizardStepper | Progress indicator and step transitions. |
| ThemePicker | Selected-state transition. |
| ThemeCustomizer | Optional preview crossfade; independent scoped theme. |
| CustomizerGroup | Accordion expansion. |
| MediaPicker | Selection and upload feedback. |
| SortableList | Direct drag and drop; accessible keyboard reorder. |
| DraftRecovery | Checking, success and failure states. |
| RevisionHistory | Selected revision transition. |
| PublicationControls | Publishing progress and success feedback. |
| PreviewFrame | Viewport resize transition. |

### Planning

P1 · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20897) · [Planning — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681c899bdc722554e8e2a) / [Planning — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb56813b83f9d9fc2837925a)

| Component | Required / proposed behavior |
| --- | --- |
| EventCalendar | Month/week/day navigation. |
| Calendar event | Hover, drag and resize feedback. |
| Day cell | Selected-state transition. |
| BoardCard | Drag elevation and drop transition. |
| BoardColumn | Animated rearrangement; direct pointer tracking during drag. |
| Agenda | Expand/collapse/completion. |
| AvailabilitySchedule | Time-window selection. |
| FitnessProgress | Progress interpolation. |
| TrainingWeekSelector | Review existing interactive transitions. |

### Socials

P1 · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20898) · [Socials — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb56812596ffe216277bd0d7) / [Socials — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681fa99f7e4d9cf53bf3b)

| Component | Required / proposed behavior |
| --- | --- |
| ActivityItem | Unread-to-read transition. |
| CommentItem | New comment entrance. |
| CommentComposer | Expand/collapse. |
| CommentReactions | Subtle reaction scale. |
| Comments | Thread expansion. |
| Notifications | New notification entrance. |
| Messages | Message appearance/loading. |

### Chat

P1 · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20902) · [Chat — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681d9a649eb10336205f2) / [Chat — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681c5949bf01a202a173b)

| Component | Required / proposed behavior |
| --- | --- |
| AIComposer / ChatComposer | Send-to-stop transition. |
| AgentAvatar | Optional listening/thinking animation; static default. |
| ChatBubble | Subtle entrance for new messages; not per streamed token. |
| ChatTypingIndicator | Animated dots. |
| ChatWindow | Empty-to-conversation transition. |
| ChatStarter | Hover and selection. |
| SuggestionCard | Subtle hover lift. |
| AgentCompanion | Open/minimize/activity transition. |
| AssistantProposal | Generating, ready and approved states. |
| AssistantFeedback | Selection confirmation. |
| PublishedSources | Expand/collapse. |

### Icons

P2; mostly static · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4-463) · [Icons — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568176a29ed3e9dc67f576) / [Icons — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568119943acef051e05b31)

| Component | Required / proposed behavior |
| --- | --- |
| Lucide icon masters | Keep existing alphabetical grid and masters static; animate instances for loading spinner, rotating chevron, theme switch where meaningful. |

### Assets

P2; optional · [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1210-1040) · [Assets — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681ab99b6cbf10c6c0ee3) / [Assets — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681e38721e9b121bb6b8e)

| Component | Required / proposed behavior |
| --- | --- |
| Decorative artwork | Opt-in parallax, floating, orbit and masking; preserve crop, dimensions and theme. |
| Functional images / placeholders | Static; no decorative motion by default. |

## 8. UI v2 architecture and dependency direction

Proposed folder structure, align with Figma categories and actual repository conventions:

```txt
packages/ui-v2/src/
  primitives/        # accessible low-level primitives, reuse existing where sound
  actions/           # Button, StudioButton, Toggle
  cards/             # Card, RevealCard, CatalogItemCard
  forms/             # Input, Select, Switch, Checkbox
  overlays/          # Dialog, Drawer, Popover, Menu
  feedback/          # Alert, Toast, Progress, Spinner
  layout/            # Background, Flex, Paper, layout primitives
  typography/        # PageHeading, SectionHeading, Text
  navigation/        # Sidebar, Navbar, NavigationMenu
  displays/          # Gallery, Carousel, Table, Timeline
  planning/          # Calendar, Board, scheduling controls
  socials/           # Comments, Reactions, Activity
  chat/              # ChatComposer, ChatBubble, Assistant UI
  editors/           # generic editor/customizer controls only (name to confirm)
  icons/             # existing icon exports
  assets/            # reusable asset presentation where needed
  motion/            # CSS and Motion utilities
  hooks/             # shared UI behavior
  utils/             # shared UI utilities
```

Theme/config and shared helpers supply UI v2. Existing section schema/registry/renderer and composition consume UI v2. Page Builder consumes section composition and shared controls; applications can also consume UI directly. The earlier proposed sections/ and page-builder/ workspaces were conceptual, not verified existing boundaries. Prefer existing types-owned schemas, registry/editor, services and app packages; do not create new packages merely to match the diagram. UI v2 must not import builder documents, selection/history/persistence/domain services or v1 component internals. Generic editor controls live in UI v2; app/section-specific logic stays with its existing owner. Define public subpath/barrel exports, CSS import contract, client/server boundaries, TS strict, CI/Turbo/Storybook/test conventions. No blanket copy; no global rename until final gate.

| Decision | UI v1 | UI v2 |
| --- | --- | --- |
| Bug fixes | Yes | Yes |
| New features | Generally no | Yes |
| Theme variables | Shared | Shared |
| Figma | Existing compatibility | New canonical |
| Motion | Existing behavior | Standardized |
| New section architecture | No | Supports shared composition |
| Code Connect | Existing mappings until cutover | Validated canonical mappings |
| Long term | Retire after approval | Promote to @shared/ui |

Related: [Scaffold @shared/ui-v2 and enforce package boundaries](https://app.notion.com/p/43131f7bdb5681b0acfecb2b98d547d3) · [Prove the UI v2 architecture in a real composed section](https://app.notion.com/p/43131f7bdb5681be8f3bec2422dbf45f) · [Migrate MyDevStudio features and section/page builder consumers incrementally](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081).

## 9. Delivery sequence and handoff rules

1. Establish baseline/register (001), reconcile Figma variables and non-color foundations (002), extract shared theme CSS with v1 adapters (003), scoped theme and preferences (004), scaffold UI v2 (005), CSS-first Motion integration (006), Storybook/testing and Code Connect (007). Verify source ownership and theme parity before code. The Actions Figma design batch is already In review.
2. Core categories in board order: Actions (008–009), Forms (010–011), Overlays (012–013), Feedback (014–015), Layout (016–017), Typography (018–019), Cards (020–021), Navigation (022–023). Design may continue independently of unrelated code; implementation waits for approved design, shared foundations and actual dependency gates.
3. Prove real composed section early (024): existing versioned Section document, optional heading/footer, full Background, ordered body/groups, Card and responsive controls, scoped theme. Integrate with current schema/registry/renderer and existing Section Builder gates; demonstrate edit/save/reload where current implementation permits, otherwise record exact PFG blocker and smaller proof fixture. Do not duplicate PFG-129–140, Page Creation & Editing or Section Library feature work.
4. Remaining categories: Displays (025–026), Planning (029–030), Socials (031–032), Chat (033–034), Icons (035–036), Assets (037–038), then **Editors & Customizers (027–028) as the final UI category**. Reassess the current Section Builder and Page Builder contracts and editor-specific changes before beginning the final category. Task IDs remain unchanged; board ordering reflects the deferral. Build/validate actual page composition during the migration; do not delay the builder for optional animations.
5. Adopt feature-by-feature in MyDevStudio (039), then relevant Fitness and Mezatonline consumers (040) with actual app contracts, regression coverage and reversible slices. Application adoption may begin before unrelated categories finish. Verify all parity and accessibility/release gates (041). Only after approved cutover, promote v2 to canonical @shared/ui and retire v1 (042).

### 9.1 Mandatory process for every category

- Refresh live Figma category and repository register. Check root/scoped `AGENTS.md` and relevant repo skills. Review every component, variant, nested helper and consumer; mark animate/static/reuse/revise/new/legacy/retire/block with evidence. Preserve node IDs, variable bindings and existing instance links.
- Complete and verify Figma revision (native reactions, animation tracks/shader, linked examples, selected/open/loading/error/focus/disabled states, themes, mobile and reduced motion). Record playback limitations and runtime-only differences rather than claiming visual verification from metadata.
- Before code, compare all affected variables, easing, CSS and mappings with approved foundations. Update canonical shared theme only for verified necessary changes; explicit no-change is valid. Validate UI v1 compatibility and scoped preview behavior first.
- Prepare dedicated Work handoff with Figma node links, source/variant inventory, token deltas and exact runtime behavior, dependency gates, tests and mapping targets. Yusuf can launch a new Work session with GPT-6.2 High; the assistant cannot independently start parallel chats, set model/effort, or promise asynchronous work. Work implements in UI v2, not a new major v1 refactor. Use relevant Figma design-to-code skill when obtaining design context.
- Update existing Storybook with all variants, light/dark, multiple brands, three densities, viewport and motion controls; use focused tests for behavior, keyboard/touch, focus, disabled/loading, reduced motion, SSR/hydration, direct manipulation and composed rendering. Check client boundaries/bundle impact when appropriate. Keep UI v1 apps functioning. Code Connect must map actual public source components, properties and variants to canonical master IDs, not static documentation wrappers or legacy preset duplicates. Validate mappings; publish only if requested. No claims of completed runtime work without executed checks.
- Report source commit, changed files, Figma IDs, exact commands/results, visual evidence, differences, blockers, decisions, remaining consumers and rollback. Close design and code tickets only against their acceptance criteria; record pending publication separately.

### Repeatable folder migration

Use the [Typography pilot](figma-ui-folders/02.04-typography.md#ui-v2-implementation) and [UI v2 catalog](../../packages/ui-v2/UI-CATALOG.md#typography) as the worked example for UIV2-019. Repeat this procedure for each category ticket.

1. Open both the design and implementation tickets. Query the live folder for component sets and standalone main components. Record the canonical node ID, exact variant and property names, optional layers and nested component dependencies. Exclude instances, specimens and variant children from the family count. Compare with the dated folder register and record additions or removals.
2. Check the v1 public export, source, story and existing mapping for each family. Record reuse, adaptation, new implementation or an explicit deferral with its reason. Check approved tokens and scope before adding behavior. Keep responsive viewport differences in layout CSS and preserve semantic HTML.
3. Implement each public component and its short export using the [UI v2 conventions](../../docs/conventions.md#packagesui-v2--ui-v2-components). Include colocated stories, focused tests and a catalog row. Check that the v2 foundation generates every required utility independently of v1. Retain the v1 contract until a consumer migration is verified.
4. Read the Code Connect context for each canonical node. Bind editable strings, enum values, optional visibility and nested actions to real props and public imports. Use the v2 CLI configuration for local parse. Check the parsed node IDs, sources and imports against the catalog. Review the rendered snippets for visible, hidden and nested states. Record remote validation and Dev Mode publication separately.
5. Run the package typecheck, unit tests, catalog/export checks and affected Storybook stories. Exercise wrapping, real action slots, light/dark themes and reduced motion where applicable. Record actual commands, results, open dependencies and the next check in the owning ticket and folder plan. Keep design, code, visual parity and publication status distinct.

### Category canvas organization

For each Figma category, organize the existing canvas after the motion revision and before the code handoff. Group canonical component families by purpose; separate or clearly identify linked interactive, theme and responsive review specimens. Keep existing masters, node IDs, variable scopes, variant counts, nested references and Code Connect targets intact. Compact unnecessary empty wrapper space; verify containment, no overlaps, readable headings and static screenshots. Actions and Forms have already been reorganized. Cards is the next requested Figma revision; design work can proceed out of code dependency order. Editors & Customizers is the final category.

### 9.2 Final release gate and cutover

One theme source, no unapproved duplicate variables, modes, preference stores, keyframes or animation packages. No missing/unsupported public variants or unapproved breaking API changes. Trace all imports including dynamic imports, re-exports, CSS, generated files, Storybook, TS config, workspace manifests, Tailwind sources, CI scripts and app consumers. Verify themes/contrast, density, responsive desktop/mobile, focus and keyboard, portal theme, reduced motion, disabled/loading, real composed sections and editor/published flows; run repository-required typecheck/lint/tests/build/Storybook and relevant visual/performance comparisons. All exceptions approved and evidence-backed; no unresolved P0 defect. Preserve authored data/preferences, rollback plan and v1 compatibility until explicit cutover approval. Rename/promote only then; update mappings to final canonical exports, do not publish without approval. Retire unused code only after checking consumers.

## 10. Task index and traceability

All 42 existing tasks are in the same Notion database, filtered by Epic = UI Package Migration, grouped by Status and sorted by Implementation order. As captured on board creation: UIV2-001 ready to dev, UIV2-008 In review, 40 Not started. Current state belongs to the board. No new duplicate task is necessary for this plan.

### Foundations and architecture

- [Audit UI v1 and establish the UI v2 migration register](https://app.notion.com/p/43131f7bdb56812089d2dd9d482050be)
- [Reconcile Figma variables and the canonical theme token contract](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f)
- [Extract shared theme CSS, Tailwind foundations and UI v1 compatibility](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7)
- [Unify theme preferences, provider and scoped builder previews](https://app.notion.com/p/43131f7bdb56817b89abc1d0ae7f677a)
- [Scaffold @shared/ui-v2 and enforce package boundaries](https://app.notion.com/p/43131f7bdb5681b0acfecb2b98d547d3)
- [Implement shared CSS-first motion and Framer Motion integration](https://app.notion.com/p/43131f7bdb5681909033cae5f0ef5bab)
- [Set up UI v2 Storybook, visual QA and Code Connect migration conventions](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1)

### Core design and code

- [Actions — verify and finish Figma motion revision](https://app.notion.com/p/43131f7bdb5681ac8c6adefc2404204e)
- [Actions — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568159aa52d209fedab704)
- [Forms — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681e7861bc0b57082c016)
- [Forms — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568194922ef26ca4b3cca2)
- [Overlays — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681e7b597feded6522bf6)
- [Overlays — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681babb47e058eb80693d)
- [Feedback — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681569986e76d7c31cdcf)
- [Feedback — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568147901de88c848d79ea)
- [Layout — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568189b6ffecfa653e564e)
- [Layout — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568108beaffc207cc039ea)
- [Typography — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568173b72ad59d98fc787d)
- [Typography — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681319ba3fbfb3b3f36fe)
- [Cards — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb56810c8adfd26d292d12c1)
- [Cards — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681cb9b07f4f925adb1cc)
- [Navigation — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681829e43ff51092c72d1)
- [Navigation — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568117856fd29dd0d9aff4)
- [Prove the UI v2 architecture in a real composed section](https://app.notion.com/p/43131f7bdb5681be8f3bec2422dbf45f)

### Remaining categories

- [Displays — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568131a5eec811b0158a3d)
- [Displays — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568129966de5537074f348)
- [Editors & Customizers — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681fb8a87c34df5707450)
- [Editors & Customizers — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681468c14c335cd7f5465)
- [Planning — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681c899bdc722554e8e2a)
- [Planning — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb56813b83f9d9fc2837925a)
- [Socials — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb56812596ffe216277bd0d7)
- [Socials — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681fa99f7e4d9cf53bf3b)
- [Chat — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681d9a649eb10336205f2)
- [Chat — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681c5949bf01a202a173b)
- [Icons — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb568176a29ed3e9dc67f576)
- [Icons — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb568119943acef051e05b31)
- [Assets — revise Figma motion, transitions and component states](https://app.notion.com/p/43131f7bdb5681ab99b6cbf10c6c0ee3)
- [Assets — implement UI v2 and update Code Connect](https://app.notion.com/p/43131f7bdb5681e38721e9b121bb6b8e)

### Migration and final gates

- [Migrate MyDevStudio features and section/page builder consumers incrementally](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081)
- [Migrate Fitness and Mezatonline shared UI consumers](https://app.notion.com/p/43131f7bdb5681a385f4fa8d350d4ad6)
- [Complete cross-category parity, accessibility and migration release gates](https://app.notion.com/p/43131f7bdb568177956ece906bb040d4)
- [Retire UI v1 and promote UI v2 to the canonical @shared/ui package](https://app.notion.com/p/43131f7bdb5681c69bedc136fbd22d91)

## 11. References and open verification

- [Figma UI directory](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) · [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040) · [Motion examples](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2620-3634) · [Canonical Background](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=740-8082) · [Actions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20891).
- [Source styles baseline](https://github.com/yusufyilmz/devhub-showcase/tree/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/styles) · [STYLES.md](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/ui/src/styles/STYLES.md).
- User-provided conversation links, retained for traceability; shared URLs were not independently accessible in the earlier attempt. The supplied transcript is the basis for this plan:
  - [Discussion 1](https://chatgpt.com/s/t_6b19debdbc1881919eb5e19d911c618a)
  - [Discussion 2](https://chatgpt.com/s/t_6b19ded8ddd88191addc4863e609fbae)
  - [Discussion 3](https://chatgpt.com/s/t_6b19deecdf3081918f1bbeafb2cbd90c)
  - [Discussion 4](https://chatgpt.com/s/t_6b19defa338481919106d186448ea564)
  - [Discussion 5](https://chatgpt.com/s/t_6b19df170b408191bf5c078a22627a9a)
  - [Discussion 6](https://chatgpt.com/s/t_6b19df26c3e88191b713d1ca25fc0a0e)

Open: current local checkout/active PRs, complete live token and component register, exact final package boundaries, native Figma playback and complete decorative-token audit, React/API parity, Storybook, actual tests and Code Connect publication state. These are implementation gates, not newly verified results. This plan consolidates the approved migration direction and preserves proposals as proposals; no repository/Figma changes or library publication are performed by documenting it.
