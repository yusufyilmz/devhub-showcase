# Agent Companion development plan

> Archived on 20 December 2026. Open items reflect the status at the time of archiving.

December 9, 2026 · Updated December 17 · MyDevStudio implementation tested locally

The MyDevStudio companion appears by default on the main page for everyone and throughout Studio for everyone who can access that workspace. Both Free and Premium members get feature tips and their own notifications. A guest sees public guidance. An account's events and drafts stay private.

A visitor can try chat from the robot. A Premium member can also ask it to change their own settings, pages and sections. Manual appearance, visibility, size and position controls are available to everyone with the companion. [Original prototype](https://www.figma.com/proto/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2342-3524&starting-point-node-id=2342%3A3524&page-id=1155%3A20902&scaling=scale-down) · [Shared epic](https://app.notion.com/p/43131f7bdb568134bf7fdb5461a7f8c2)

## MyDevStudio status

The [local checklist](../../docs/testing/manual-testing.md#agent-companion) covers guest guidance, Free questions, reviewed Pro commands and private activity. Guests use the public read-only preview. Only authenticated Free questions reach the model. In 17 isolated Redis checks, the quota resisted duplicates, a third question, expired holds and requests above the service cap. Unit tests verified the provider budget, private context exclusion and failure handling. The proposed anonymous model budget would apply if guests get live model access.

Saved designs now support reviewed page and section commands and [site transfers](../../docs/testing/manual-testing.md#pageforge-transfer). Keep the original and saved design revisions separate. The migration tests cover owner access, rollback and repeated imports. The three December 17 migrations are verified locally and on hosted Supabase.

The shared component uses `@internal/assistant/companion/ui` for React and `@internal/assistant/companion` for guides and types. Use the neutral agent for another host. Its appearance and activity preferences stay separate from Studio.

**Figma inventory before editing, December 17.** The [linked sample](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1000-21385) points to the [floating Studio variant](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=994-20668) in the [AgentCompanion set](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=994-20637). The six linked samples were part of 61 existing uses. The inspected instance overrode width and height. The set had three dismiss targets, bound fills, strokes, corners and effects. It exposed agent, placement and notice. Activity belonged to the nested avatar. The revised set also exposes the avatar and an independent unread control.

The scenario selector reaches all 55 frames in [Access and editing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2379-2936), including [Free Studio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2381-3386) and [Premium edits](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2379-3942). The Storybook design links use those existing examples and the [job notice](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2342-3917).

**Database verification, December 17.** All 11 migration tests passed locally. The six outstanding local migrations applied, bringing the local history to 58 of 58. Hosted Supabase recorded batch `20261217190343` on `devhub-showcase`. It includes the missing Studio account preferences and locale prerequisites, then the active designs, Companion activity preferences and resource import migrations. The hosted history groups files into batches. Compare the schema before replaying local files.

All five function bodies matched the repository. The archive trigger is enabled. The builder change function requires an authenticated caller and checks the owner and both revisions. The private helpers are unavailable to anonymous and authenticated callers. The preference policy restricts reads and writes to the signed-in, non-anonymous owner and allows 7,168 bytes for activity and 512 for other keys. The security advisor counted one more authenticated security-definer function and no additional anonymous grants. No hosted account data was used for tests.

**Figma review, December 17.** [Chat review section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-5397) · [Play the prototype](https://www.figma.com/proto/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4391-7483&starting-point-node-id=4391%3A7483&page-id=1155%3A20902&scaling=scale-down) · [Six reactions and scenarios](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4391-7483) · Figma version `2434047930234073903`.

- Keep the existing robot and its colors. The [60 px launcher](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-5924) covers less of the dashboard than the [134 px reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-6220). The [84 px view](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-6516) shows a larger example. The owner approved the 60 px resting size for MyDevStudio. The homepage, Studio and Theme settings now share this default. The existing 16 px zoom step increases 60 px to 76 px. Explicit sizes, saved layouts and tip timing are unchanged.
- Compare the 1440 × 960 notice in [Light](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-6812) and [Dark](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-7122). The notice uses a stronger outline, an elevated surface and one full-width action. The [menu](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4391-8361) keeps snooze and visibility out of the primary path. Dismissal leaves the event in [recent activity](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4391-8690).
- Compare the 375 × 812 Turkish notice in [Light](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-7432) and [Dark](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-7749). The 20 px title and 18 px body wrap above the dock, which clears bottom navigation by 16 px. The [light](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4391-11989) and [dark](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4391-12165) chat fields clear a simulated 284 px keyboard by 28 px. The long incoming message now wraps to two lines.
- All 280 new click targets are at least 44 × 44 px. Studio token contrast for foreground on background was 18.99:1 in both modes. Muted text and focus rings on cards measured at least 6.37:1. Primary button text measured 10.51:1 in Light and 9.49:1 in Dark.
- In the Figma player, Tab moved from launcher to zoom, move and More. Enter opened the menu and recent activity. Escape returned from chat to Studio. A notice opened chat and Back returned to Studio. The dark Turkish keyboard example advanced to the reply and daily limit. Device keyboards and screen readers were outside this Figma check.

**Still open** — Chromatic review, the live provider pilot and production rollout. Anonymous inference would need a separate decision on cost and sign-in reconciliation. The Mezatonline integration has its own product scope.

## Starting point

| Starting point | What it means for this work |
| --- | --- |
| The linked Figma instance is a 134 × 134 teal robot on **02.16 – UI / Chat**. A dismissible “Your private workspace” feature-tip card sits above it, three controls sit below, and a smaller inline assistant appears nearby. | Keep the silhouette, face and palette. Improve the relationship between the robot, its speech and its primary action. The 134 px artwork is a reference size. Prototype a smaller resting footprint in a real app screen. [Current Figma instance](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1000-21385&sublayer-id=I1000-21385%3B994-20680) |
| DevHub exports `AgentCompanion` through `@mydevstudio/ui/agent-companion`. It already has six activities, floating/inline/composer placements, a movable dock, a feature guide, timed tips and a dismissible notice with an action. | Extend these capabilities. Studio waits two minutes and spaces tips at least 15 minutes apart, with a two-tip session limit. [Existing component](../../public-packages/ui/src/chat/agent-companion/AgentCompanion.tsx) · [Tip scheduler](../../packages/assistant/src/companion/use-feature-tips.ts) |
| Studio has a visitor-facing companion, a chat page, account preferences, appearance colors, saved dock coordinates and a resizer clamped to 48–208 px. The Jobs service produces real notifications. | Connect the existing Theme Customizer and on-screen controls to the same settings. Use account-scoped reads for private events. Reuse Premium entitlement and workspace ownership checks for edits. [Theme options](../../public-packages/ui/src/theme/model/appearance.ts) · [Dock behavior](../../public-packages/ui/src/chat/agent-companion/use-companion-dock.ts) |

## How it should feel

**At rest.** Clicking the robot opens the chat page. Drag the robot to move it, or use a labeled move control with the keyboard. Zoom controls beside it resize the robot. The Theme Customizer remains accessible when the robot is hidden. It can restore visibility, change color and set the same size shown on screen. Save a guest’s choices locally and signed-in choices in account preferences. Clamp the dock inside the safe area after rotation or zoom and keep the keyboard and primary action clear.

**In conversation.** The review default is two free questions per day, up to 80 words per question and 150 words per answer. Show the remaining allowance, the limits and the reset time on the chat page. Premium editing uses the existing entitlement and usage limits. Proceed directly when the target and change are clear. Ask one focused clarification, or a second if needed, when a request could affect the wrong page, section or setting. Show the target and proposed change before applying it.

**When something happens.** The bubble names the event in one sentence, offers one useful action and can be dismissed. Important details remain available in recent activity after the bubble closes. AI can answer a follow-up when the host supports chat.

| Trigger | Reaction and example | Action |
| --- | --- | --- |
| A signed-in member receives their own new job matches | Attentive glance. “You have new Job Hunter matches.” | Review matches |
| A member is idle on the profile editor and has an unfinished guide step | Small glance. “Want help polishing your summary?” | Open Studio chat with a draft question |

**Proposed pilot timing.** Allow the first optional tip after two visible minutes, with at least 15 visible minutes between tips and at most two per session. Skip completed or dismissed suggestions. Pause for a hidden tab, an open dialog, typing, or an active chat. Show one bubble at a time. A personal event takes precedence over an optional tip. Group bursts by topic. On return from a long absence, offer one unread summary. Recent activity retains individual events. Snooze suppresses interruptions for one hour, turning tips off suppresses suggestions, and hiding the companion removes its launcher. These are tuning defaults to try in the prototype.

## 1. Improve the design in Figma

- [x] **P1.1** Follow the linked instance back to its master and map its other uses before editing. Record existing properties, overrides, interactions and theme bindings. Extend the current library on the same Chat page and keep the existing instance links working.
- [x] **P1.2** Design the resting launcher, readable anchored bubble, recent-activity list and open conversation. Give the launcher one primary click target. Keep zoom and move within reach on the screen. Put snooze and other secondary actions in an accessible menu. Compare a compact resting robot with the current 134 px example on an actual Studio screen.
- [x] **P1.3** Use independent properties for activity, placement, bubble visibility and unread indicator. Show the six existing reactions side by side. Give happy and error distinct eye or posture changes that also read as static frames. Match bubble, focus, text, spacing and elevation to the host’s semantic theme tokens. Put product copy and destinations on instances.
- [x] **P1.4** Prototype the public homepage, a free member’s Studio, exhausted chat allowance, Premium edits, and Theme Customizer off/on, color, size and on-screen docking. In Studio, go from a notice to chat and back. Show dismiss, snooze, hidden, unread, offline/retry and reduced-motion behavior in the same handoff.
- [x] **P1.5** Review matched light/dark desktop and mobile renders in context, including long Turkish titles, enlarged text, the mobile keyboard, bottom navigation. Verify tap targets, contrast and focus order. Provide links to the master, the Studio examples and the prototype, plus the visual changes accepted. Begin component implementation after this design review.

## 2. Build the reusable component in the assistant package

- [x] **P2.1** Add the client entry `@internal/assistant/companion/ui` under `packages/assistant/src/companion`. It owns the composed React component, reaction mapping, scheduling, event queue and recent-activity interactions. Reuse the avatar and bubble primitives from the existing UI family through a small rendering adapter. Expose a product-neutral appearance option.
- [x] **P2.2** Keep the interface narrow. The host supplies the authenticated feed, chat lifecycle, translated messages, preferences and action handlers. A feed page returns events plus a resume cursor. Each delivered event has a stable ID, occurrence time, category, priority, message and optional authorized action. The server stores recipient and source IDs. Route building, permissions and model access belong to the host.
- [x] **P2.3** Adapt the existing tip timer, dock and notice handling so exactly one scheduler and one floating instance run per eligible page. Keep existing UI imports and omitted-prop behavior working for inline, composer and fitness callers. Keep the companion’s browser entry free of server chat, PDF and model dependencies. Verify dependency direction and the built client bundle with a small consuming app.
- [x] **P2.4** Implement priority, expiration, dismissal, unread state, snooze and one foreground presenter across tabs. Pause auto-dismiss on focus or hover. Use polite announcements once per event and a static reduced-motion pose. Optional tips stay out of screen-reader announcements unless opened. Persist account preferences and read state by app and account. On sign-out or account switch, cancel subscriptions and timers and clear rendered private content before showing the next account.
- [x] **P2.5** Prove the component in Storybook with a fake clock and feed. Cover a burst during chat, a retry, expired events, duplicate delivery, a tab change and a second account on the same device. Keep the reviewed Figma examples beside their corresponding stories.

## 3. Ship free guidance and Premium editing in MyDevStudio

| Audience | Main page and Studio behavior | Chat and changes |
| --- | --- | --- |
| Guest | Show the robot on the public homepage with public feature tips. Honor device appearance and dismissal preferences. Studio keeps its existing sign-in rules. | Open a public read-only chat preview. Offer sign-in when the user requests account data or workspace actions. |
| Signed-in Free member | Show one robot on the main page and eligible Studio pages. Show feature tips and notifications addressed to this member. | Two short questions per day in the proposed pilot. When exhausted, show the reset time and the Premium option. Manual editing and appearance controls remain available. |
| Signed-in Premium member | Same visibility and notification rules, including the user’s off switch. | Offer workspace editing after checking the active entitlement and permission on the target. Preserve existing plan quotas. |

- [x] **P3.1** Reconcile the homepage, Studio layout and editor mounts with one launcher per surface. Preserve existing public portfolio chat and the separate fitness integration. A public render contains only public information. Subscribe to private events after identifying the session and recipient.
- [x] **P3.2** Link the primary click to a dedicated chat page. Preserve the originating page and authorized workspace context. Use the actual request lifecycle for listening, thinking, writing, success, interruption and retry.
- [x] **P3.3** Show the 80-word input counter and reject oversized messages before inference. Enforce the proposed two-question allowance server-side using the authenticated account or an anonymous server-issued session. Reset at 00:00 UTC and reconcile guest usage on sign-in. Count a successful reply once, including retries, concurrent tabs and failed requests. Keep replies within 150 words with a bounded token budget. Apply a service-level spend cap to anonymous traffic.
- [x] **P3.4** In Premium chat, offer user settings, Studio page settings and theme settings. Support adding, updating and deleting pages, plus adding, updating and deleting sections. Resolve the specific site, page, section and editable fields server-side. Reuse the same domain actions, schema validation and concurrency checks as the manual editor.
- [x] **P3.5** Preview the exact change before saving. For deletion, name the target and any affected children and offer an explicit confirm/cancel choice. Recheck plan and target access at apply time, guard stale versions and deduplicate retries. Apply changes to the draft under the existing publication workflow.
- [x] **P3.6** Surface a member’s actual event, such as a Job Hunter match, even with no browser push permission. Interval feature tips use local rules and notification bubbles use application events. Neither requires model inference. Dismissing a bubble leaves the underlying notification accessible.
- [x] **P3.7** Verify guest, Free, Premium, expired Premium and a second workspace. Check the word boundary, third question, next-day reset, duplicate requests, cancel/delete, cross-account events, and hidden → restored. Verify the same saved color, size and dock after navigation, reload and account switch.

**Cost assumption for review.** The Studio editor's model fallback is GPT-6 Luna. Its standard text rates are $0.10 per million input tokens and $0.50 per million output tokens. At 1,000 input and 200 billed output tokens per answer, 1,000 short answers cost about $0.20 in model fees. Premium edits may include larger context, extra calls and retries. Measure billed tokens per successful edit separately before setting a retail price. The model estimate excludes hosting and other services. [OpenAI model pricing](https://developers.openai.com/api/docs/models/gpt-6-luna)

## 4. Verify and roll out

- [ ] Review the Chromatic results.
- [ ] Run the live provider pilot.
- [ ] Complete the production rollout.

| Stage | Evidence to record |
| --- | --- |
| Design handoff | Matched Figma exports for Studio themes, desktop/mobile prototypes, static motion alternatives and a short decision on resting size and pilot cadence. |
| Shared component | Run `pnpm --filter @internal/assistant test`, `pnpm --filter @mydevstudio/ui test`, `pnpm test:storybook` and the affected typechecks in DevHub. Compare the stories with the approved frames and check keyboard-only use. |
| Studio integration | Run focused guest, Free, Premium, chat, notification and account-switch tests, then `pnpm test:e2e:studio`. Run `pnpm generate:catalogs` and `pnpm check` for the new entry. Capture one result per tier and an unrelated-workspace denial. |
| Release | Roll out the homepage and Studio companion across guest, Free and Premium test accounts, then enable Premium writes after edit and deletion checks pass. Compare source events with delivered events, count duplicates and observe dismiss/snooze use before widening. Each host can disable the companion while its existing chat, notifications continue. Track migration creation, local application, CI, hosted application and rollout separately. |

**Order of delivery.** Review the Figma prototype first. Then deliver the shared package and the public and Free Studio milestone, followed by reviewed Premium editing. Figma approval, working application code and production rollout each need their own evidence.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P2.1 | Neutral avatar, launcher and host settings tests passed. The UI adapter keeps the optional robot appearance independent of the product name. |
| P2.2 | The recipient-filtered feed tests passed for a full page, a partial page, ordering, invalid cursors and guest denial. |
| P2.4 | Fake-clock and focus tests passed for expiry, snooze, grouping, announcements and account switching. The two-browser fixture passed on desktop and mobile. Database policies excluded other and anonymous accounts. |
| P3.1 | Desktop and mobile Chromium verified the guest launcher, member launcher and editor. Account switching discards private activity. |
| P3.2 | Studio chat and companion browser flows passed on desktop and mobile. ChatScreen derives the robot state from the active request, response and error. |
| P3.4 | Local tests passed for settings and for page and section commands on original and saved designs. Browser tests verified the saved preview retains the existing FAQ and shows the new title. |
| P3.5 | Local action and SQL tests covered confirmation, cancellation, expired Pro access, another account, stale revisions and replay protection. Desktop and mobile Chromium rejected a review made before Save design. |
| P3.6 | Two isolated Chromium sessions synced snooze, resume and dismissal. Switching owners preserved each individual history. The grouped alert and history link both use recipient-filtered job matches. |
| P2.3 | A local browser build of the three React companion exports checked 2,675 dependency inputs with no server-only, assistant chat, OpenAI, Supabase or PDF modules. Dependency checks, the foreground tab test and the single-launcher browser check passed. |
| P3.7 | Desktop and mobile Chromium verified guest controls, simulated Free limits, reviewed Pro changes and two owners with distinct colors, sizes and docking positions after navigation and reload. Service tests covered expired Pro and access denial. An isolated Redis instance passed all 17 allowance checks. Hosted providers remain untested. |
| P2.5 | All 27 Chromium story checks passed with no accessibility violations. The feed clock advances on tab return. Chat suppresses the burst, the urgent match expires, and one copy stays in history. Separate stories verify retry and account switching. The design links point to the existing Figma examples. |
| P3.3 | The signed-in pilot passed the 80/150 word boundaries, provider budget and isolated Redis tests for concurrent reservations, retry, release, expiry, daily reset and the global cap. Fake time verified late answers and daily refresh. The local guest preview makes zero provider calls, so there is no guest spend or balance to transfer on sign-in. |
| P1.1 | Traced the original Chat sample to 994:20668 before editing. All 61 existing instances retained their master IDs, size and badge state. The original three dismiss destinations and all four original flow starts survived. |
| P1.2 | Compared 60, 84 and 134 px in the linked Studio dashboard. The compact launcher opens chat. Zoom, move and More remain on screen. Recent activity, one-hour snooze, hide and restore are reachable from the prototype. |
| P1.3 | All 18 placement, agent and notice variants passed unread on/off checks (36 cases). The nested avatar exposes activity. All six reactions appear together. Happy uses raised eyes and error uses angled eyes with a frown. Notice text and controls use Geist styles, semantic colors, spacing, radius and elevation. |
| P1.4 | Read back 280 click and 50 keyboard actions. Starting at the Studio companion selector reaches 42 new screens and all 76 existing examples, including all 55 access and editing screens. Dismiss keeps the unread mark, retry restores the notice and reduced motion uses instant navigation. |
| P1.5 | Owner approved the compact 60 px Studio launcher on December 17. Matched desktop and phone renders, enlarged Turkish text, keyboard clearance, target dimensions and contrast are recorded in the Figma review above. Live prototype playback confirmed focus order, menu and chat navigation, return to Studio and the Turkish reply flow. |
