# UI v2 migration register

UIV2-001 · [Ticket](https://app.notion.com/p/43131f7bdb56812089d2dd9d482050be) · [Plan](../../.agents/plans/2026-12-12-ui-design-library.md) · [Foundations register](ui-foundations.md) · [Figma UI directory](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041)

## Current scope

Use the [master UI audit and five plans](ui-token-effect-audit.md#active-ui-plans) for new reviews. December 12 readback matched all 180 non-icon IDs and 1,124 variant IDs here. Keep 876 icons as one inventory row. Individual glyphs are outside the required Code Connect denominator. Existing sample templates remain local evidence.

### Package promotion

[UIV2-042](https://app.notion.com/p/43131f7bdb5681c69bedc136fbd22d91) · December 12. New work uses [`@shared/ui`](../../packages/ui/package.json). The original 261 exports remain under [`@shared/ui_old`](../../packages/ui_old/package.json). Keep both packages installed while legacy consumers remain. Storybook uses **UI** and **UI Old**. Figma parsing found 240 local templates. Publication and remote validation remain separate.

[Studio](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081) uses the promoted form controls, portfolio creation dialog and Fitness alert. PageForge renderers, editor features, guarded dialogs and shared providers still use v1. [Other consumers](https://app.notion.com/p/43131f7bdb5681a385f4fa8d350d4ad6) include Mezatonline, Trello and Billing. Check the actual imports before each move. [Release checks](https://app.notion.com/p/43131f7bdb568177956ece906bb040d4) stay open for visual parity and remaining effects.

To roll back one consumer, restore its previous component props and import the corresponding legacy export. Preserve its theme provider and persisted data. Recheck the affected fixture, package types and browser flow before continuing. Use the [manual checks](../testing/manual-testing.md#ui-design-library-pilot).

### Design Library baseline

December 12, 2026 · `e2ed5844` plus staged, unstaged and untracked work. The [master plan](https://app.notion.com/p/43131f7bdb5681de8a07e2d7fa3dfa8f) and [existing board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568108bc9f000ce0c9f175) own work and priorities. This pass covers only the Design Library page. Section work, other library pages, consumer changes and cutover stay deferred.

Filter the [single register](ui-migration-register.csv) by `record=family` for current evidence or `record=v1 baseline` for the December 10 consumer snapshot. `figma_nodes` identifies the master. `variants` carries IDs and axes. `shared_dependencies` records nested master IDs. `properties` describes Figma controls. `prop_sources` and `react_props` identify the owning declarations and extracted exported prop names, excluding inherited HTML attributes where identifiable. For compositions these fields point to the parent. Consult the source for unions, inherited primitive props and defaults. `supported_states` lists story examples, which can include sibling variants from the same package entry.

### Design Library inventory

The [canonical index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1840-903) lists two extra non-icon links. NotificationPreferences `3083:4101` belongs to Socials and NavSecondary `951:19604` is a variant of Sidebar NavigationList `951:19426`. The current page contains 180 non-icon families with 1,164 masters including standalone components. Keep the 876 icons in one row. The [extraction guide](../../packages/ui/tools/design-library.md#inventory-on-2026-12-12) breaks down layers and effects by category.

| Step | Family owner | Families | Masters | Dependency |
| --- | --- | --- | --- | --- |
| 1 | [Typography](https://app.notion.com/p/43131f7bdb5681319ba3fbfb3b3f36fe) and [Icons](https://app.notion.com/p/43131f7bdb568119943acef051e05b31) | 4 + icon group | 44 + 876 | [Shared theme](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) and [effects](https://app.notion.com/p/43331f7bdb568191b801cb2268e7c2f4) |
| 2 | [Actions](https://app.notion.com/p/43131f7bdb568159aa52d209fedab704) and [Forms](https://app.notion.com/p/43131f7bdb568194922ef26ca4b3cca2) | 16 + 18 | 274 + 85 | Type, icons, focus, motion |
| 3 | [Layout](https://app.notion.com/p/43131f7bdb568108beaffc207cc039ea) and [Cards](https://app.notion.com/p/43131f7bdb5681cb9b07f4f925adb1cc) | 27 + 24 | 189 + 131 | Background layers, actions, elevation |
| 4 | [Display & Media](https://app.notion.com/p/43131f7bdb568129966de5537074f348) | 9 | 51 | Card, Button and Cover slots |
| 5 | [Navigation](https://app.notion.com/p/43131f7bdb568117856fd29dd0d9aff4), [Overlays](https://app.notion.com/p/43131f7bdb5681babb47e058eb80693d) and [Feedback](https://app.notion.com/p/43131f7bdb568147901de88c848d79ea) | 37 + 14 + 12 | 103 + 70 + 106 | Accessible primitives, actions, focus and exit timing |
| 6 | [Collections](https://app.notion.com/p/43131f7bdb568129966de5537074f348) | 19 | 111 | Cards, Media, Tabs, menus and selection controls |

Of 181 rows, 137 are UPDATE, 22 COMPOSITION, 21 REFERENCE and one BLOCKED. UPDATE includes parity still to verify. No MATCH, CREATE or RETIRE decision is supported yet. LoginScreen `1316:2169` has an archived [v1 LoginPanel mapping](https://github.com/yusufyilmz/devhub-showcase/blob/e2ed5844d4bbb857f0c2b5430a92abf882981777/packages/ui/src/forms/site-login/LoginScreen.figma.ts). Resolve its composition with the Forms owner before adding a v2 export. Keep the current authentication path. Reuse Button for expressive and icon presentations and the existing Tabs master for content layouts.

175 rows link to implementation or parent sources and indexed stories. The initial inventory linked 138 rows to local Code Connect files with 156 distinct in-scope targets. The latest full config parsed 241 mappings at 240 distinct targets. These counts include helpers and cannot measure acceptance. The 44 existing migration tickets include 35 in review, five in progress and four not started. No family has all visual and connection gates verified in this pass.

## Shared React families

December 12 local verification covered 107 Storybook tests and 817 UI v2 unit tests. The UI v2 build passed. [Browser checks](../testing/manual-testing.md#ui-component-families) covered 390px light and 1440px dark. The UI v2 only parse retained all 240 templates on 239 distinct nodes. TrainingWeekSelector and TrainingWeekDay share [1946:963](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1946-963). Review this Planning mapping before publication.

The [UI v2 catalog](../../packages/ui/UI-CATALOG.md) lists the preferred imports. Accordion, Carousel, Tabs, Disclosure Item and Drawer each own their data or interaction variants. Existing short imports resolve to the same implementations. The nine [Section Library components](../../packages/ui/UI-CATALOG.md#sections) live in `src/sections` and keep their public paths.

The [legacy radio item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=232-3888) maps to [RadioButton](../../packages/ui/src/forms/radio-button/RadioButton.tsx) inside RadioGroup. The [legacy section card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2537-1527) maps to [Card](../../packages/ui/src/cards/card/Card.tsx). Both legacy React APIs remain available. These edits are local. Published mappings and Dev Mode output remain unverified.

## Design Library pilot

Use the [browser comparison](../../packages/ui/tools/compare-design-library.mjs), [live Figma values](../../packages/ui/tools/design-library.md#look-up-one-variable-or-frame), [Storybook checklist](../testing/manual-testing.md#ui-design-library-pilot) and [QA ticket](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1). All six masters returned no React v2 or Storybook label in the remote queries. The generic query returned React v1 for Button, Card, Cover and Tabs, a nested StudioButton for Media and an empty response for Background. Dev Mode snippets remain unverified. No connection was published or retired.

| Figma master | Source and browser result | Outstanding comparison |
| --- | --- | --- |
| [Background](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=740-8082) | [Artwork](../../packages/ui/src/layout/background/background.css) uses two masked orbs and an 840px square for Spin at 720px. All seven tracks sampled. The cursor resets on reduced motion. | Remaining combinations of masks, swapped layers, shared effects and motion curves |
| [Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=118-856) | [Button](../../packages/ui/src/actions/button/Button.tsx) measured 70.03 × 32 for the 70 × 32 master. [Expressive](../../packages/ui/src/actions/button/expressive-styles.ts) passed press, lift, sweep and Glass contrast checks. | Glass label uses composite contrast as an accessibility adjustment. Check browsers lacking CSS contrast-color and remaining appearance combinations. |
| [Card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-474) | [Motion](../../packages/theme/src/tokens/motion.css) reached −12px and 0.55 at 1.5s. The 2s playback cohort takes precedence over the 3s raw end keys. | Full tilt, glow, spotlight and reveal matrix |
| [Tabs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=209-2521) | [Tabs](../../packages/ui/src/navigation/tabs/Tabs.tsx) and [ContentTabs](../../packages/ui/src/navigation/tabs/ContentTabs.tsx) cover eight standard and six content variants. The 332px standard specimen has 227px or 235px lists. Keyboard, disabled skipping and touch passed. | Compare every selected panel, type weight and vertical indicator |
| [Media](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=950-18612) | [Media](../../packages/ui/src/displays/media/Media.tsx) measured 328 × 218.66 inside 360px. Hover reached 106% over 200ms with ease-out. | Atlas fixture lettering and logo differ. Verify with matching artwork. |
| [Cover](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=714-6418) | [Cover](../../packages/ui/src/displays/cover/Cover.tsx) matched 992 × 438, 768 × 462 and 375 × 374. The owner action measured 137.13 × 32. | Initials replace the avatar fixture. The name rendered 1–2px wider. All three visitor frame sizes also matched after correcting the tablet bottom inset. |

### Browser evidence and next checks

The [repeatable Playwright comparison](../../packages/ui/tools/design-library.md#replay-the-pilot-in-chromium) passed 149 checks including 15 frames, two float timelines with reduced motion and 96 elevation cases. See the [foundation evidence](ui-foundations.md#scoped-appearance-verification) for the separate 540-case compiled CSS matrix. The wider screenshot comparison still showed type rendering differences in Card and Tabs. The compact language trigger measured 80.84 × 36px against the 80 × 36px reference. Local `pnpm verify:affected` passed, including 773 UI v2 tests. The production Storybook build passed with a large-chunk warning. Storybook uses its docgen fallback with the installed TypeScript 7.

The pilot passed 119 Storybook tests with no accessibility warnings. The wider Design Library run passed 805 story tests from 133 files including the pilot. Eight stories in two section navigation files were deferred. Story counts in the CSV overlap across compositions. Deduplicate by story ID. Local Chromium checked 56 additional render samples across Platform Light at 375px, Platform Dark at 768px, Copper Light at 1440px, Sand Dark with reduced motion at 390px and matched specimen sizes. This is sample evidence. Hosted visual sign-off is open.

The [DataTable story](../../packages/ui/src/collections/data-table/DataTable.stories.tsx) now connects tabs to their actual panels, with space-free IDs and a keyboard round trip. [LanguageSelector](../../packages/ui/src/navigation/language-selector/LanguageSelector.tsx) exposes the visible compact code and a 36px trigger. The combined rerun of both examples and the pilot passed all 130 stories without accessibility warnings. [RevealCard](../../packages/ui/src/cards/reveal-card/RevealCard.tsx) now takes the button name from the visible hint. Keyboard, Escape and touch controls passed. The wider rerun left 16 story warnings. Ten involve hidden focus targets in menus and Select, three involve repeated Sidebar landmarks and three concern contrast in Typography, FileUpload and Label. Keep the existing rules enabled. Compare portal and focus-guard findings in isolation and in the host.

### Overlays, Layout and Feedback · December 12

The [spacing and effects audit](ui-token-effect-audit.md) covered 53 families and 365 masters. Reuse [named spacing utilities](../../packages/theme/src/tokens/spacing-utilities.css) and the [UI v2 class merger](../../packages/ui/src/theme/cn.ts) for density and caller overrides. Keep unsupported directional combinations in variable form.

- [Overlays](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118844) · All 27 floating panels read back as shadow/lg. At soft strength the black shadow has a 5px vertical offset, 10px blur and 12% alpha. [Command](../../packages/ui/src/overlays/command/Command.tsx) inside a dialog uses one outer shadow. The 22 [Drawer and Sheet panels](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=405-4814) retain directional shadows. The 23 backdrop paints, including Command, use 50% black. Six linked rows reserve space for their icons or radio indicators.
- [Layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118854) · [Paper](../../packages/ui/src/layout/paper/Paper.tsx) uses md or lg for glass. Preserve the highlight glow, blur and floating Header recipe. Recheck PreviewToolbar padding when the shared Actions toolbar adopts the same spacing merger.
- [Feedback](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118849) · [Toast](../../packages/ui/src/feedback/toast/Toast.tsx) uses md inline and lg for floating and compact. Profile avatars retain 26px and 60px initials at base scale. Keep the 34px review specimen, 2/3/6/10/14px exceptions, 24 scaled icon or artwork instances and translucent paints for separate review.

Local Chromium measured 75 samples across 320px, 390px with reduced motion and 900px. Menu and submenu bounds passed at all three widths. Touch, Escape and focus return passed for the narrow Header and Command. The focused run including Cards passed 252 unit tests and 332 stories. Header Open Menu and DropdownMenu Default, Open and Interaction still report `aria-hidden-focus`. Local templates target 33 IDs in these categories. Category lookups returned React v1 bindings and no React v2 or Storybook label. Individual associations, Dev Mode and hosted visual approval remain open.

#### Background and Feedback follow-up

The [Background stories](../../packages/ui/src/layout/background/Background.stories.tsx) cover the [custom gradient](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2587-8369), 36×24px regular grid, 72px wide grid, six blur levels and [animation artwork](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2609-44552). [Feedback](../../packages/ui/src/feedback) uses 14% icon tints on Alert and Banner, 18px Banner line height and a static Progress pattern when motion is off. Spinner uses the primary color.

Local Chromium passed 57 samples at 320px, 390px with reduced motion and 900px after correcting narrow Alert, Progress and Skeleton story layouts. All 69 unit tests and 91 stories (28 Background, 63 Feedback) passed. Automated accessibility checks reported no violations. Individual master queries for Background, Alert, Banner, Progress, Skeleton and Spinner returned no React v2 or Storybook label. Dev Mode remains unchecked.

Keep the [shared effects task](https://app.notion.com/p/43331f7bdb568191b801cb2268e7c2f4) open. Compare [Mesh, Orbs, Grid and Spotlight](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=738-8159) with [shared recipes](../../packages/theme/src/tokens/effect-recipes.css). The effect grid repeats at 32px in CSS and 48px in Figma. The [Progress stripe track](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1972-2214) moves −12px per 1.2s loop. [Shared motion CSS](../../packages/theme/src/tokens/motion.css) moves −15px. Review the stripe angle and thickness with the pitch. Shared theme files were outside this category pass.

#### Shared effect variables · December 12

[UIV2-044](https://app.notion.com/p/43331f7bdb568191b801cb2268e7c2f4) · The [Effects Showcase](../../packages/ui/src/effects/EffectsShowcase.stories.tsx) lists 46 existing tokens in 11 groups. Each now has a matching scoped `data-effect-*` attribute in [effects.css](../../packages/theme/src/tokens/effects.css) or [motion.css](../../packages/theme/src/tokens/motion.css). See the [mapping and fallback](../../DESIGN.md#effects-and-motion-variables). Chromium checked each mapping at 1280px Platform Light, 390px Indigo Dark with reduced motion and 320px Emerald Light. The [scoped example](http://localhost:6006/?path=/story/ui-effects-effects-showcase--scoped-overrides) keeps 4px glass blur next to an 18px override. All 88 focused unit tests and 71 related stories passed. Firefox 141 verified the CSS fallback. The artwork and stripe comparisons above remain open.

[Appearance Options](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-6421) and [Appearance Dialog](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-7142) share the [Appearance folder](../../packages/ui/src/effects/appearance) and [typed choices](../../packages/config/src/theme/index.ts). All 40 intensity variables and six motion preferences have matching Figma IDs and WEB bindings in the [theme mapping](../../DESIGN.md#effects-and-motion-variables). The Effects group extends the five original groups at the user's request. [Browser checks](../testing/manual-testing.md#ui-design-library-pilot) cover keyboard selection, reset, scope isolation and focus return. Both Code Connect templates parsed locally. Live snippet verification, publication and visual approval remain open.

### Calendar · December 12

[UIV2-011](https://app.notion.com/p/43131f7bdb568194922ef26ca4b3cca2) · Chromium matched the December fixtures to all seven [Calendar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=801-16789) frame sizes. The [picker](../../packages/ui/src/forms/calendar/Calendar.tsx) measured 240 × 235px in Light and Dark. The [schedule](../../packages/ui/src/planning/event-calendar/EventCalendar.tsx) measured 802, 672 and 842px tall for month, week and day at 375px wide, and 930, 870 and 806px at 1080px wide. The [timeline](../../packages/ui/src/planning/event-calendar/Timeline.tsx) now places events relative to the 56px hour rows.

The picker uses `shadow-lg` and the schedule uses `shadow-md` by request. All seven masters use `shadow/sm`. See the [Storybook checks](../testing/manual-testing.md#calendar-picker-and-schedule). Touch switching between the three compact views passed at 320px in Platform Dark and Copper Light with reduced motion. Remote Code Connect remains unverified.

### Navigation · December 12

The [Navigation catalog](../../packages/ui/UI-CATALOG.md#navigation) groups 26 former folders into 13. [Sidebar](../../packages/ui/src/navigation/sidebar/index.ts) owns the navigation row, navigation list, main links, user menu and team switcher. [NavigationMenu](../../packages/ui/src/navigation/navigation-menu/index.ts) owns the navbar item, destination, panel and shared flat MenuItems. ProfileMenu owns its trigger and backdrop, QuickLinks owns its item and Brand owns Wordmark. The shorter legacy imports remain available. Figma master IDs and per-part tests stay separate.

[UIV2-023](https://app.notion.com/p/43131f7bdb568117856fd29dd0d9aff4) covers 25 [Navigation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118859) families in this pass. The category contains 103 masters across 37 families including ten ProfileMenu icon references and two deferred SectionNavigator families. Keep the 25 in review. [React and story sources](../../packages/ui/src/navigation) use named shared spacing where defined. Axis gaps and unsupported side utilities still use explicit token references.

- [NavigationMenu](../../packages/ui/src/navigation/navigation-menu/NavigationMenu.stories.tsx) opens a 960×448px panel at comfortable desktop size. Both viewport modes stack and scroll at phone widths. The featured card owns the gradient artwork. Compare the shared Orbs recipe under [UIV2-044](https://app.notion.com/p/43331f7bdb568191b801cb2268e7c2f4). The static audit still flags the plain menu.
- [MobileMenu](../../packages/ui/src/navigation/mobile-menu/MobileMenu.tsx) and other floating Navigation surfaces now use the [XL runtime override](../../packages/ui/src/navigation/menu-styles.ts). The shared Radix viewport uses an inside stroke so a 212px panel has 212px of usable height. The Figma md and lg styles remain unchanged. [ProfileMenu](../../packages/ui/src/navigation/profile-menu/ProfileMenu.tsx) scrolls identity and links together with actions outside that region. Sidebar icon rails preserve trigger names. Navigation context menus also use XL. The selected Tab retains xs.
- The folder consolidation passed all 109 Navigation stories and 14 Header and Section stories in Chromium. The [browser checks](../testing/manual-testing.md#ui-navigation) covered both sidebar widths at 390px and 1440px. The three earlier Sidebar landmark warnings cleared. Five `aria-hidden-focus` warnings remain on the open NavUser, TeamSwitcher and NavigationMenu examples and the prominent and quiet destinations. Inspect Radix portal hiding and focus proxies in the host before closing them. No rules were disabled.
- Local Code Connect parsing covered 29 Navigation templates, including three variant targets. All 26 original folder matches were confirmed on the live Design Library page. [SectionNavigatorItem](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=952-19788) describes a marker rendered by SectionNavigator. Its same-named React list link has no verified standalone mapping. The category and ten individual master queries returned the React label without React v2 or Storybook. Other associations, Dev Mode and hosted visual approval remain open. See the [browser checklist](../testing/manual-testing.md#ui-design-library-pilot).

### Display & Media · December 12

[UIV2-026](https://app.notion.com/p/43131f7bdb568129966de5537074f348) covers [nine families and 51 masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-118864) in this pass. ScrollProcess has local stories and no master in this category. Collections remain separate.

- All six [Media variants](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=950-18612) use lg. [VideoPlayer](../../packages/ui/src/displays/video-player/VideoPlayer.tsx) now uses lg for native and embedded media by request. Its four [Figma frames](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2572-3245) still specify sm. Keep captions and nested media flat. The xs effect belongs to the design's play symbol. The legacy caption mapping points to MediaFigure outside the category.
- [Lightbox](../../packages/ui/src/displays/lightbox/Lightbox.tsx) uses 48px controls on the image at desktop widths and a navigation row on phones. The borderless panel uses xl. Valid website previews use lg. Map and code block surfaces retain sm. [CodeBlock](../../packages/ui/src/displays/code-block/CodeBlock.tsx) uses 18px lines and an inside stroke.
- Use named utilities for supported density steps. Preserve the 1px Media border compensation, 2/6/10/14/20px details, Cover avatar overlap, unsupported bottom padding and directional offsets. Review unbound text, corner, stroke and spacing values and 16 scaled instance references separately before editing Figma.
- At 1000px, local Chromium measured Media at 360×250.66px, Lightbox at 720×499px and the two-line code sample at 68px tall. ArrowRight and Escape passed at 320px, 375px and 1000px. Media kept one shadow across all four strength settings. Hover reached 1.06 with motion and stayed at 1 with reduced motion.
- Local templates parsed for all nine masters. Individual queries returned no React v2 or Storybook association. Dev Mode, matching Atlas artwork and full visual approval remain open. See the [local checks](../testing/manual-testing.md#ui-design-library-pilot).

### Collections · December 12

[UIV2-026](https://app.notion.com/p/43131f7bdb568129966de5537074f348) also owns [19 Collections families and 111 masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3374-22068). Use the [family rows](ui-migration-register.csv) for sources, story IDs, controls and dependencies. Sibling rows share stories.

- [Gallery](../../packages/ui/src/collections/gallery/Gallery.tsx) measured 1080×239 for Grid, 1080×311 for Carousel and 1376×633 for Mosaic. Stack measured 327×1163 against 327×1164 due to fractional caption heights. All four standalone item sizes matched within one pixel.
- [Entry card](../../packages/ui/src/collections/collection-entry-card/CollectionEntryCard.tsx) measured 434×410 with a 410×260 cover. The inside stroke leaves the full inset for content. The story uses local restaurant artwork. [FolderStack](../../packages/ui/src/collections/folder-stack/FolderStack.tsx) uses a shared sheet with a title, optional date and divider. [DataTable](../../packages/ui/src/collections/data-table/DataTable.tsx) contains positioned labels in its scroll area.
- [Browser checks](../testing/manual-testing.md#ui-design-library-pilot) sampled 24 stories at 1144px Platform Light Comfortable, 390px Platform Dark Compact with reduced motion and 320px Indigo Light Spacious with touch. All 72 fit the page after the Collapsible preview was constrained. All 122 story tests passed without automated accessibility violations, including the four relocated Collapsible stories. All 19 local templates parsed and passed strict checking. List reads a slot and selected DataTable rows use stable IDs. Neither React v2 nor Storybook mappings were returned for these masters. Dev Mode and publication remain unverified.
- Inspect nested artwork and motion in [Masonry](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1372-3010) before closing the effects audit. Its cards use lg. Nested CV artwork retains md and the Chips use sm. The outer layout owns the 12px gap. Carousel and ItemCollections also need manual review of nested surfaces. Full visual sign-off remains open.

### December 12 elevation follow-up

[Feedback](https://app.notion.com/p/43131f7bdb568147901de88c848d79ea) and [Displays and Collections](https://app.notion.com/p/43131f7bdb568129966de5537074f348) share the [elevation table](ui-token-effect-audit.md#6-which-components-need-a-shadow). All 91 Figma shadow bindings matched the selected levels. The four Masonry slots allow shadows to extend beyond the columns. The Lightbox image reaches the top and both sides of the panel.

[Tag](../../packages/ui/src/feedback/tag/Tag.tsx) owns both presentations. [Chip](../../packages/ui/src/feedback/chip/Chip.tsx) preserves the existing import and selection defaults. Keep the two Figma masters, local mappings and story IDs. Local checks passed 50 unit tests and 65 Chromium stories with no automated accessibility violations. All ten templates parsed locally. Publication and full visual approval remain open.

### Effects audit

The [scoped refresh](../../packages/ui/tools/design-library.md#refresh-the-effects-audit-for-this-page) covered 156 mapped IDs. The `effect_audit` column records class-name findings by target. The `live` flag compares local v1 source declarations. These flags are triage evidence. They cannot establish rendered parity.

- The December 10 Accordion shadow warning was stale. Native layer `2572:3465` uses shadow/md. The [Resizable grip](../../packages/ui/src/layout/resizable/Resizable.tsx) now uses shadow/xs over a 1px rail. [NavUser](../../packages/ui/src/navigation/sidebar/NavUser.tsx) and [TeamSwitcher](../../packages/ui/src/navigation/sidebar/TeamSwitcher.tsx) now use the shared Navigation XL override on their open menus. All 15 focused stories passed. The two open-menu warnings remain.
- [Card](../../packages/ui/src/cards/card/styles.ts) has no default inset shadow. The hover example uses a filtered primary silhouette at 20% and 16px over 150ms. The scanner still flags Card Motion. The source layer is a nested hover decoration at zero opacity at rest. The CSS filter follows the surface alpha, so check transparent and slotted variants separately. [Gallery](../../packages/ui/src/collections/gallery/Gallery.tsx) uses md for carousel slides, retaining lg for Grid, Mosaic and Stack. All four layouts matched in Chromium.
- The repository-wide `pnpm check:ui-effects` still fails. In scope, inspect nested Masonry artwork and motion, Header and Footer motion and the NavigationMenu featured card artwork. Masonry uses child-owned fills and a nested CV file shadow. Inspect the content before adding any container decoration. The separate EditorToolbar inset falls outside this page.
- After refreshing the 33 mapped targets in these three categories the repository check lists seven missing-effect entries, zero shadow size mismatches, nine v1 differences and ten manual inspections. The allowlist is unchanged. The scan misses delegated menu styles and the floating Header recipe. Use the browser results above alongside the static findings.

## Historical v1 baseline

The CSV retains the original UI v1 mapping paths and counts for comparison. On December 12, 2026, 252 custom and 24 Foundation templates were removed locally. See the [archived sources](https://github.com/yusufyilmz/devhub-showcase/tree/e2ed5844d4bbb857f0c2b5430a92abf882981777/packages/ui/src) and [active UI v2 configuration](../../figma.config.json). No UI v1 runtime component was retired.

Read on December 10, 2026 at `67f5c572` on main. The following v1 dispositions remain proposals. Earlier all-page counts and implementation order are superseded for the current scope.

## Per-export register

[ui-migration-register.csv](ui-migration-register.csv) has one row for each of the 299 public `@shared/ui` paths, with wildcards expanded: source, stories, tests, CSS, Code Connect files and node IDs, shared dependencies, internal importers and every consumer file outside the package.

| Disposition | Exports | Meaning |
| --- | --- | --- |
| revise | 168 | Rebuild in UI v2 under its category ticket. Typography is done. |
| legacy-only | 102 | Sections, PageForge, portfolio, Studio and provider code stays with its owner and later consumes v2 controls. |
| reuse | 26 | Styles, helpers and the root theme provider stay as they are. |
| blocked | 3 | Editors and customizers come last, after the builder contracts are rechecked. |
| retire | 0 | No export lacks both consumers and a story. Retirement is decided per category. |

| v1 group | Figma category | Exports | With stories | With tests | With Code Connect | Consumers | Disposition |
| --- | --- | --- | --- | --- | --- | --- | --- |
| actions | Actions | 11 | 10 | 4 | 6 | billing, mezatonline, my-dev-studio, storybook-app, trello | revise |
| cards | Cards | 5 | 3 | 2 | 1 | billing, my-dev-studio, storybook-app, trello | reuse, revise |
| chat | Chat | 4 | 1 | 0 | 0 | my-dev-studio | revise |
| core (primitives) | By primitive | 61 | 3 | 5 | 23 | mezatonline, my-dev-studio, trello | revise |
| customizers | Editors & Customizers | 2 | 1 | 1 | 0 | none | blocked |
| display | Displays | 10 | 9 | 1 | 1 | my-dev-studio | revise |
| editors | Editors & Customizers | 1 | 1 | 0 | 0 | none | blocked |
| effects | Layout | 2 | 1 | 0 | 0 | none | revise |
| feedback | Feedback | 9 | 7 | 1 | 0 | my-dev-studio, trello | revise |
| forms | Forms | 35 | 31 | 3 | 30 | mezatonline, my-dev-studio, storybook-app, trello | reuse, revise |
| icons | Icons | 1 | 1 | 0 | 0 | my-dev-studio, trello | revise |
| layout | Layout | 15 | 11 | 3 | 4 | my-dev-studio, trello | revise |
| navigation | Navigation | 12 | 10 | 4 | 11 | my-dev-studio | revise |
| overlays | Overlays | 2 | 2 | 0 | 0 | my-dev-studio, trello | revise |
| planning | Planning | 1 | 1 | 0 | 0 | my-dev-studio | revise |
| socials | Socials | 1 | 1 | 0 | 0 | none | revise |
| typography | Typography | 1 | 1 | 1 | 1 | my-dev-studio, storybook-app, trello | revise (done) |
| sections | Section library | 88 | 66 | 9 | 62 | my-dev-studio | legacy-only |
| portfolio, pageforge, studio, providers | — | 17 | 6 | 9 | 1 | my-dev-studio, storybook-app | legacy-only |
| styles | — | 12 | 0 | 0 | 0 | my-dev-studio, storybook-app | reuse |
| theme | — | 2 | 1 | 0 | 0 | my-dev-studio, storybook-app | reuse |
| lib, utils, seo, radix, storybook, registry, postcss | — | 7 | 0 | 0 | 0 | my-dev-studio | reuse |

## Icon compatibility

[Icons](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4-463) are `lucide-react` glyphs and need no per-icon port. `@shared/ui/icons` adds only `GitHubIcon` and `LinkedInIcon`, which lucide lacks. The other v1 filled icons map to lucide names at adoption: ArrowBack to ArrowLeft, ArrowDownward to ArrowDown, ArrowForward to ArrowRight, Chat to MessagesSquare, Close to X, Dashboard to LayoutDashboard, Edit to Pencil, Email to Mail, ExternalLink to ExternalLink, Info to Info, Menu to Menu, Pdf to FileText, Phone to Phone, Referral to BadgeCheck, Send to Send.

## Styles and dependencies

Every stylesheet's owner is listed in the [foundations register](ui-foundations.md#stylesheet-disposition). The [UI catalog](../../packages/ui/CATALOG.md) lists package dependencies. UI v2 takes only theme, config, runtime, types, utils and generic libraries.

## UI v1 to UI v2 map

| UI v1 | UI v2 | Differences |
| --- | --- | --- |
| `Typography` roles from `@shared/ui/typography` | `@shared/ui/typography` | Same names and props. |
| `Eyebrow` | `@shared/ui/eyebrow` | Same props. |
| `PageHeading` | `@shared/ui/page-heading` | Same props. The small top title uses the Eyebrow style. |
| `SectionHeading` | `@shared/ui/section-heading` | Same props. The default top title uses the Eyebrow style. Check layouts before swapping. |
| none | `@shared/ui/content-text` | New. |
| `PreviewThemeFrame` (home preview) | `@shared/ui/theme-scope` | New general scope. The v1 frame stays for portfolio templates. |
| `packages/ui_old/src/lib/motion.ts` | `@shared/ui/motion`, `motion-presence` | New presets. The marketplace helper stays. |

Import one subpath per component. UI v2 has no group barrel. No adapters are needed because no app consumes UI v2 yet.

## Boundaries, rollback and evidence

- UI v1 receives necessary fixes only. Copy no whole package; move one feature at a time.
- Keep one theme source, one preference store and the existing section schema, registry and builder services.
- UI v2 does not import UI v1, domain packages or apps. [A package test](../../packages/ui/src/boundaries.test.ts) enforces it.
- Roll back by restoring a consumer's v1 import. Shared theme changes need their own revert.
- Each migrated family needs: Figma node IDs, stories, tests, a Code Connect mapping, light and dark and narrow-width checks, and its consumers listed.

## Historical sequencing and existing work

Foundations (001–007), then Actions, Forms, Overlays, Feedback, Layout, Typography, Cards and Navigation, then a real composed section (024), then Displays, Planning, Socials, Chat, Icons and Assets, with Editors & Customizers last. App adoption (039–040) can start per finished category.

Section Builder and Page Builder tickets keep their feature work. UI v2 supplies controls and layout to them and does not change saved documents.

Merged: [#233](https://github.com/yusufyilmz/devhub-showcase/pull/233) section component refactor, [#234](https://github.com/yusufyilmz/devhub-showcase/pull/234) theme foundations and v2 Typography, [#235](https://github.com/yusufyilmz/devhub-showcase/pull/235) verification. No pull request was open when this was read. Uncommitted work is not counted as done.

## Editors and Customizers

The [UIV2-028 editor pass](https://app.notion.com/p/43131f7bdb5681468c14c335cd7f5465) reviewed the [Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20899) and used UI v1 to check existing editor behavior. The [UI v2 Editors catalog](../../packages/ui/UI-CATALOG.md#editors) links the shared components to their Figma masters, stories, and local Code Connect sources.

| Figma entries | UI v2 disposition |
| --- | --- |
| EditorTreeItem, InspectorPanel, EditorWorkspace, CatalogPicker, AppearanceDialog, DraftItemPicker, and AppearanceOptions | Shared editing surfaces. The first six use the current Figma names in code. The AppearanceOptions master maps to the controlled export. |
| ComponentCustomizer, CustomizerField, CustomizerGroup, DraftRecovery, InlineEditor, LayoutPicker, LookPicker, MediaPicker, PalettePicker, PreviewFrame, PublishVisibilityRow, SearchFilterToolbar, SortableList, ThemeCustomizer, ThemePicker, and WizardStepper | Shared controls with host-owned values, slots, and callbacks. |
| Wizard StepItem, Preview Thumbnail, MediaPicker MediaItem, LayoutPicker Option, ThemePickerOption, and the three CatalogPicker example parts | Rendered by the parent component or supplied through its preview, artwork, and content slots. |
| CollectionEntryEditor, FieldVisibilityEditor, ImportReview, RevisionHistory, and PublicationControls | Current product owners retain validation, schema, recovery, publishing and permissions. Review the presentation for v2 adoption when each host migrates. |
| ThemeLab, ThemeLab Homepage controls, and PortfolioPreview | The homepage and portfolio own the sample content and compose it with the shared theme and preview controls. |

EditorToolbar and assistant components are shared UI v2 dependencies from their existing categories. The editor pass provides the components for the Section Builder and [UIV2-039](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081) to adopt. The consumers still use their existing UI v1 paths. Code Connect templates are local, pending edit access to the Figma component library. See the [editor testing checklist](../testing/manual-testing.md#ui-editors).
