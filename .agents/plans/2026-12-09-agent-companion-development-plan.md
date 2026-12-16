# Agent Companion development plan

December 9, 2026 · Design review · Implementation follows design approval

The MyDevStudio companion appears by default on the main page for everyone and throughout Studio for everyone who can access that workspace. Both Free and Premium members get feature tips and their own notifications. A guest sees public guidance. An account's events and drafts stay private.

A visitor can try chat from the robot. A Premium member can also ask it to change their own settings, pages and sections. Manual appearance, visibility, size and position controls are available to everyone with the companion. [Play the prototype](https://www.figma.com/proto/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2342-3524&starting-point-node-id=2342%3A3524&page-id=1155%3A20902&scaling=scale-down) · [Shared epic](https://app.notion.com/p/43131f7bdb568134bf7fdb5461a7f8c2)

## What exists today

| Starting point | What it means for this work |
| --- | --- |
| The linked Figma instance is a 134 × 134 teal robot on **02.16 – UI / Chat**. A dismissible “Your private workspace” feature-tip card sits above it, three controls sit below, and a smaller inline assistant appears nearby. | Keep the silhouette, face and palette. Improve the relationship between the robot, its speech and its primary action. The 134 px artwork is a reference size. Prototype a smaller resting footprint in a real app screen. [Current Figma instance](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1000-21385&sublayer-id=I1000-21385%3B994-20680) |
| DevHub currently exports `AgentCompanion` through `@shared/ui/chat`. It already has six activities, floating/inline/composer placements, a movable dock, a feature guide, timed tips and a dismissible notice with an action. | Extend these capabilities. The existing timer starts at 18 seconds, repeats after 75 seconds and shows a tip for 16 seconds. Give the personal assistant its own quieter policy. [Existing component](/packages/ui/src/chat/agent-companion/AgentCompanion.tsx) · [Tip scheduler](/packages/ui/src/chat/agent-companion/) |
| Studio has a visitor-facing companion, a chat page, account preferences, appearance colors, saved dock coordinates and a resizer clamped to 48–208 px. The Jobs service produces real notifications. | Connect the existing Theme Customizer and on-screen controls to the same settings. Use account-scoped reads for private events. Reuse Premium entitlement and workspace ownership checks for edits. [Theme options](/packages/config/src/theme/index.ts) · [Dock behavior](/packages/ui/src/chat/agent-companion/use-companion-dock.ts) |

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

- [ ] Follow the linked instance back to its master and map its other uses before editing. Record existing properties, overrides, interactions and theme bindings. Extend the current library on the same Chat page and keep the existing instance links working.
- [ ] Design the resting launcher, readable anchored bubble, recent-activity list and open conversation. Give the launcher one primary click target. Keep zoom and move within reach on the screen. Put snooze and other secondary actions in an accessible menu. Compare a compact resting robot with the current 134 px example on an actual Studio screen.
- [ ] Use independent properties for activity, placement, bubble visibility and unread indicator. Show the six existing reactions side by side. Give happy and error distinct eye or posture changes that also read as static frames. Match bubble, focus, text, spacing and elevation to the host’s semantic theme tokens. Put product copy and destinations on instances.
- [ ] Prototype the public homepage, a free member’s Studio, exhausted chat allowance, Premium edits, and Theme Customizer off/on, color, size and on-screen docking. In Studio, go from a notice to chat and back. Show dismiss, snooze, hidden, unread, offline/retry and reduced-motion behavior in the same handoff.
- [ ] Review matched light/dark desktop and mobile renders in context, including long Turkish titles, enlarged text, the mobile keyboard, bottom navigation. Verify tap targets, contrast and focus order. Provide links to the master, the Studio examples and the prototype, plus the visual changes accepted. Begin component implementation after this design review.

## 2. Build the reusable component in the assistant package

- [ ] Add the client entry `@shared/assistant/companion` under `packages/assistant/src/companion`. It owns the composed React component, reaction mapping, scheduling, event queue and recent-activity interactions. Reuse the avatar and bubble primitives from the existing UI family through a small rendering adapter. Expose a product-neutral appearance option.
- [ ] Keep the interface narrow. The host supplies the authenticated feed, chat lifecycle, translated messages, preferences and action handlers. A feed page returns events plus a resume cursor. Each delivered event has a stable ID, occurrence time, category, priority, message and optional authorized action. The server stores recipient and source IDs. Route building, permissions and model access belong to the host.
- [ ] Adapt the existing tip timer, dock and notice handling so exactly one scheduler and one floating instance run per eligible page. Keep existing UI imports and omitted-prop behavior working for inline, composer and fitness callers. Keep the companion’s browser entry free of server chat, PDF and model dependencies. Verify dependency direction and the built client bundle with a small consuming app.
- [ ] Implement priority, expiration, dismissal, unread state, snooze and one foreground presenter across tabs. Pause auto-dismiss on focus or hover. Use polite announcements once per event and a static reduced-motion pose. Optional tips stay out of screen-reader announcements unless opened. Persist account preferences and read state by app and account. On sign-out or account switch, cancel subscriptions and timers and clear rendered private content before showing the next account.
- [ ] Prove the component in Storybook with a fake clock and feed. Cover a burst during chat, a retry, expired events, duplicate delivery, a tab change and a second account on the same device. Keep the reviewed Figma examples beside their corresponding stories.

## 3. Ship free guidance and Premium editing in MyDevStudio

| Audience | Main page and Studio behavior | Chat and changes |
| --- | --- | --- |
| Guest | Show the robot on the public homepage with public feature tips. Honor device appearance and dismissal preferences. Studio keeps its existing sign-in rules. | Open a public read-only chat preview. Offer sign-in when the user requests account data or workspace actions. |
| Signed-in Free member | Show one robot on the main page and eligible Studio pages. Show feature tips and notifications addressed to this member. | Two short questions per day in the proposed pilot. When exhausted, show the reset time and the Premium option. Manual editing and appearance controls remain available. |
| Signed-in Premium member | Same visibility and notification rules, including the user’s off switch. | Offer workspace editing after checking the active entitlement and permission on the target. Preserve existing plan quotas. |

- [ ] Reconcile the homepage, Studio layout and editor mounts with one launcher per surface. Preserve existing public portfolio chat and the separate fitness integration. A public render contains only public information. Subscribe to private events after identifying the session and recipient.
- [ ] Link the primary click to a dedicated chat page. Preserve the originating page and authorized workspace context. Use the actual request lifecycle for listening, thinking, writing, success, interruption and retry.
- [ ] Show the 80-word input counter and reject oversized messages before inference. Enforce the proposed two-question allowance server-side using the authenticated account or an anonymous server-issued session. Reset at 00:00 UTC and reconcile guest usage on sign-in. Count a successful reply once, including retries, concurrent tabs and failed requests. Keep replies within 150 words with a bounded token budget. Apply a service-level spend cap to anonymous traffic.
- [ ] In Premium chat, offer user settings, Studio page settings and theme settings. Support adding, updating and deleting pages, plus adding, updating and deleting sections. Resolve the specific site, page, section and editable fields server-side. Reuse the same domain actions, schema validation and concurrency checks as the manual editor.
- [ ] Preview the exact change before saving. For deletion, name the target and any affected children and offer an explicit confirm/cancel choice. Recheck plan and target access at apply time, guard stale versions and deduplicate retries. Apply changes to the draft under the existing publication workflow.
- [ ] Surface a member’s actual event, such as a Job Hunter match, even with no browser push permission. Interval feature tips use local rules and notification bubbles use application events. Neither requires model inference. Dismissing a bubble leaves the underlying notification accessible.
- [ ] Verify guest, Free, Premium, expired Premium and a second workspace. Check the word boundary, third question, next-day reset, duplicate requests, cancel/delete, cross-account events, and hidden → restored. Verify the same saved color, size and dock after navigation, reload and account switch.

**Cost assumption for review.** The Studio editor's model fallback is GPT-6 Luna. Its standard text rates are $0.10 per million input tokens and $0.50 per million output tokens. At 1,000 input and 200 billed output tokens per answer, 1,000 short answers cost about $0.20 in model fees. Premium edits may include larger context, extra calls and retries. Measure billed tokens per successful edit separately before setting a retail price. The model estimate excludes hosting and other services. [OpenAI model pricing](https://developers.openai.com/api/docs/models/gpt-6-luna)

## 4. Verify and roll out

| Stage | Evidence to record |
| --- | --- |
| Design handoff | Matched Figma exports for Studio themes, desktop/mobile prototypes, static motion alternatives and a short decision on resting size and pilot cadence. |
| Shared component | Run `pnpm --filter @shared/assistant test`, `pnpm --filter @shared/ui test`, `pnpm test:storybook` and the affected typechecks in DevHub. Compare the stories with the approved frames and check keyboard-only use. |
| Studio integration | Run focused guest, Free, Premium, chat, notification and account-switch tests, then `pnpm test:e2e:studio`. Run `pnpm generate:catalogs` and `pnpm check` for the new entry. Capture one result per tier and an unrelated-workspace denial. |
| Release | Roll out the homepage and Studio companion across guest, Free and Premium test accounts, then enable Premium writes after edit and deletion checks pass. Compare source events with delivered events, count duplicates and observe dismiss/snooze use before widening. Each host can disable the companion while its existing chat, notifications continue. Track migration creation, local application, CI, hosted application and rollout separately. |

**Order of delivery.** Review the Figma prototype first. Then deliver the shared package and the public and Free Studio milestone, followed by reviewed Premium editing. Figma approval, working application code and production rollout each need their own evidence.
