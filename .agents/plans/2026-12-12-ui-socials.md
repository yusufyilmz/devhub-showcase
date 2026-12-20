# Socials

Use the [master UI audit](../../DESIGN.md#ui-review) to align Socials with the live library and active theme. [UIV2-031](https://app.notion.com/p/43131f7bdb56812596ffe216277bd0d7) owns design and [UIV2-032](https://app.notion.com/p/43131f7bdb5681fa99f7e4d9cf53bf3b) owns React and Code Connect. Both are In review. Preserve approved static Light examples, master IDs, overrides and interactions. Layout owns Cover. The [Design Library plan](2026-12-12-ui-design-library.md) owns LoginScreen and foundations.

## December 12 checkpoint

Baseline on `feat/ui-v2-design-system` at `53966d08`, with local theme changes present. After moving the review interactions into the original masters, the [Socials page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20898) has six sets with 37 variants and three standalone components. The nine product IDs are stable. Removed review section `2760:12614` and its three demo sets after checking that none of their six variants had dependent instances.

| Family and master | Reuse and ownership |
| --- | --- |
| ActivityItem `709:5420` and ActivityItemLoading `712:5407` | Reuse Avatar `216:2706` and Skeleton `216:2738`. Keep read state and the new-item flag with the host. |
| Notifications `712:5412` and Messages `712:5588` | Share the internal [ActivityPanel](../../public-packages/ui/src/socials/activity/ActivityPanel.tsx), Button `118:856` and both rows. Check unread, read, open, loading, empty and error in each. Chat owns conversations. |
| CommentItem `709:5437`, CommentComposer `709:5456`, Comments `714:6527` and CommentReactions `714:7093` | Reuse Avatar, Button, Input `199:2228`, activity rows and loading placeholders. Verify desktop and mobile threads, replies, posting and filtered reactions. |
| [NotificationPreferences](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3083-4101) | Socials owns the device panel. Reuse expressive Button `118:1103` and Alert `232:3899`. SettingsRow `1334:2390` supports information or a switch. This panel needs several independently enabled actions. |

Use the [current contract](../../public-packages/ui/src/socials/notification-preferences/types.ts) as the compatibility reference. `@mydevstudio/ui/notification-preferences` receives device support, installation, configuration, permission, subscription, live status and disabled state. The host supplies install, foreground permission, enable, test and disable callbacks and owns browser access and persistence. Cover default, subscribed, iOS installation, setup required, unsupported, denied, enabling, failure, success and host-disabled. Confirm the consumer and public API before adding an export or mapping. The 343px iOS and 440px default masters use a flat bordered panel. Only the failure and success alerts carry elevation.

## Token and effect findings

Before adding the New state, the Figma scan traversed 1,352 layers across 39 product masters, including nested instances. Of 260 directly owned layers, the scan flagged six fixed left paddings and four fixed stroke widths. It found no unbound visible solid paints, unstyled text without a size binding or unbound uniform nonzero radii under those filters. Nested master internals, mixed text ranges and individual corner bindings need separate review.

| Check | Measured result and action |
| --- | --- |
| Shared surface | [Notifications panel](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=712-5439) uses card `116:798`, border `116:804`, radius/xl `365:323` and spacing/md `173:926`. React matches the 12px radius and 16px Comfortable padding and gap. Both panels measured 12/16/20px across densities. Light and Dark changed the card and text colours. |
| Comments | [Expanded desktop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=714-6632) and [mobile](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=714-6918) use a 12px gap (`spacing/sm`, `173:925`). [React](../../public-packages/ui/src/socials/comment/Comments.tsx) measured 16px. Three desktop and three mobile reply frames use fixed 44/20px left padding. Browser offsets including the rule were 21/17px. Reproduce at 752/375px, align the gap and reply positions, then check deeper replies and long names. Preserve exact offsets where density tokens differ. |
| Unread | The tint uses primary `116:800` at 10%. The 8px trigger dots have a 1px inside card stroke at `712:5421`, `712:5438`, `712:5597` and `712:5614`. React uses a 2px outer ring. Compare the painted footprint and focus outline in both themes. Preserve the unread count and spoken cue. |
| Shadow strength | All ten Comments roots use `shadow/sm` (1px down, 2px blur). React measured 0/5/10/15% alpha from None through Strong. Eight open panel surfaces and CommentReactions use `shadow/md` (2px down, 4px blur), measured at 0/8/16/24%. Decoration intensity left panel elevation stable. All 70 effect-bearing layers including descendants used styles. Avatar, Input and Alert own their internal shadows. The Figma shadow layers exposed no direct strength bindings. |
| Stale evidence | The [effects snapshot](../../public-packages/devtools/mydevstudio/configs/ui-effects/figma-snapshot.json) and older React handoff say `shadow/xs` for Comments. Refresh the scoped evidence against the current master. Keep the matching `shadow-sm` in React. |
| Source cleanup | Of 46 spacing variable utility occurrences in Socials component files, 43 have exact [named utilities](../../public-packages/ui/src/styles/tokens/sizing/spacing-utilities.css). Keep the three thread `ml` and `pl` forms where named utilities are unavailable. Check the Like count's fixed gap and padding, 18/21/29px line heights and 48px composer error offset against measured baselines before changing them. |

## Browser and motion evidence

Chromium at 1440, 768 and 375px showed no horizontal overflow in the sampled panels, expanded and compact comments, reactions, activity and loading stories. A 375px viewport left 325px inside the story frame. Separate renders used 752px and 375px Comments containers and a 360px Notifications container. The reactions story measured 298px in the comparison capture against a 344px master. Match that width, avatars, unread counts and reply data before visual sign-off.

The [ActivityItem master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=709-5420) toggles Read and Unread. New switches to Read. The [Notifications bell](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=712-5412) and [Messages icon](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=712-5588) toggle Unread and Open. Verified all seven destinations after removal. Each uses 150ms Smart Animate with the original cubic easing. Thread disclosure (300ms) and retry (150ms) retain their existing links.

Only [New](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3798-5357) receives the 200ms fade and 6px entrance. Its tint ends at 10%. Both [loading layers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=712-5407) pulse from 100% to 55% and back over 1.5s. Figma disallows tracks on component roots, so the visible children carry the keyframes. Inspected Light and Dark static renders and read back the tracks. Figma video samples confirmed the entrance at 0/100/200ms and one loading cycle at 0/400/800/1600ms. Continuous looping and interactive playback in Present remain unverified.

At 375px, Enter opened [Notifications](http://localhost:6006/?path=/story/ui-socials-notifications--interaction) and [Messages](http://localhost:6006/?path=/story/ui-socials-message-messages--interaction), Escape restored focus and tapping outside dismissed both. The 351px popovers measured 150ms. New activity measured 200ms with a 6px offset, loading pulse 1.5s and reactions fade 150ms. All four durations fell to zero with reduced motion.

## December 12 checks and handoff

From the repository root with Node 26.13.1, `pnpm exec vitest run --project @mydevstudio/ui public-packages/ui/src/socials` passed 41 tests and Storybook passed all 44 stories in Activity, Comments, Messages and Notifications with no accessibility violations. `pnpm check:ui-effects` exited 1 with findings outside Socials. Repeat these checks after changes, then run the [master verification steps](../../DESIGN.md#visual-verification-and-checks).

`pnpm figma:parse` found eight mappings across four folders. [Activity](../../public-packages/ui/src/socials/activity/Activity.figma.batch.json) covers both rows and [Comments](../../public-packages/ui/src/socials/comment/Comments.figma.batch.json) covers the thread and its three parts. Each batch lists its nodes beside its TypeScript template. [Messages](../../public-packages/ui/src/socials/message/Messages.figma.ts) and [Notifications](../../public-packages/ui/src/socials/notifications/Notifications.figma.ts) each have one standalone template. All eight mappings passed the authenticated dry run and all 30 snippets rendered with `pnpm figma:preview public-packages/ui/src/socials/*/*.figma.batch.json public-packages/ui/src/socials/*/*.figma.ts --all`. Only New emits `isNew`. The effects audit found all eight sources with no unlisted gaps. Live React associations covered 29 of 39 masters before the edit. Publication and Dev Mode verification are pending.

NotificationPreferences returned only nested Button and Alert mappings. The [migration register](../../public-packages/ui/docs/figma/ui-migration-register.csv) lacks dedicated Socials rows. In the returned examples, expanded Comments receives an empty list and open panels omit items. Supply representative data for populated states. Verify text overrides for CommentItem, the missing loading snippet and the generated reactions wrapper in Dev Mode.

## December 13 results

The [register](../../public-packages/ui/docs/figma/ui-migration-register.csv) now covers nine families. All 51 focused tests and 61 stories passed with no automated accessibility violations. See [manual checks](../../docs/testing/manual-testing.md#ui-socials-review-checks). Both tasks received the comparison PDF and results.

- At 752 and 375 px the comfortable gap changed from 16/12 to 12/12 px and reply offsets from 21/21 to 44/20 px. Density changes the gap to 8/12/16 px. A thin divider separates top-level threads. Like and Reply use named icons. Short-screen disclosure keeps keyboard focus visible.
- Both panels now include a 1 px border inside the 8 px unread dot instead of a 2 px outer ring. Focus retains a 2 px outline. Comments uses shadow sm. Web blur measures 3 px and Figma 2 px. The effects check still reports unrelated findings.
- Browser checks covered 320–1440 px, Platform light and dark, Sand, Violet and Copper. Turning transitions off stops fades. Turning animation off stops the pulse. Reduced motion stops both. The Figma timeline plays once over 2000 ms with pulse keys at 0, 750 and 1500 ms.
- Jobs settings supplies device actions to the shared preferences panel. Tests mocked device APIs. Live permission, installation and delivery remain untested.
- Nine scoped mappings passed authenticated validation with `figma.config.json`. All 40 snippets rendered. Existing live associations include old paths and the preferences lookup returned nested components only. No mappings were published.

## Execution checklist

- [x] **P1.1** Recount the December 12 product IDs, eight local matches and three excluded review sets.
- [x] **P1.2** Trace NotificationPreferences to the legacy contract and live Button and Alert dependencies. Record ownership and mapping eligibility above.
- [x] **P1.3** Measure the baseline bindings, shadows, interaction targets and browser behaviour. Record discrepancies above.
- [x] **P1.4** Transfer the review interactions and motion to the masters. Verify the seven destinations, six animated layers and three ActivityItem previews. Remove the superseded review.
- [x] **P2.1** Reproduce the unread ring, Comments gap and reply offsets in focused stories. Align approved geometry, rerun the same measurements and verify density overrides and focus visibility.
- [x] **P2.2** Replay [draft retry](http://localhost:6006/?path=/story/ui-socials-comment-comments--retry-with-draft), reactions and disclosures with long copy and real asynchronous failures. Verify scroll, announcements, focus, static history. Test transition, animation and motion switches independently across the [theme matrix](../../DESIGN.md#visual-verification-and-checks).
- [x] **P2.3** Confirm a settings consumer and API for all ten preference states. Verify pending actions, host disablement and failure recovery before mapping.
- [x] **P3.1** Verify populated snippets, authenticated dry run, local Storybook links. Refresh the register and shadow evidence. Attach matched captures, exceptions and check results to both tasks before seeking approval.
- [ ] **P2.2 native** Verify playback in Figma Present. Timeline inspection alone cannot confirm playback.
- [ ] **P3.1 live** After separate publication approval, confirm remote Storybook links and Dev Mode output for populated states, overrides, reactions, loading and preferences.
