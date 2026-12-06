# MyDevStudio pages: GPT design trial and implementation decision

Prepared 5 December 2026. Planning only: no page designs created or accepted by this document.

## Goal and first-run boundary

The overall roadmap is the existing 64-screen V12 page inventory, including 21 P5 site-app screens. The first Work run delivers **only `site-fitness` (Fitness Today)** and its responsive/theme/state specimens. Stop and show the result to the user. Do not start a second page or implement code until the user chooses the next path.

This is a one-page design trial, not authorization to redraw all 64 pages in the first run.

The user assigns the first-page design trial to ChatGPT Work. This overrides the older plans' “Sonnet creates, GPT only reviews” role split for this task. It does not authorize overwriting Sonnet originals or claiming independent review of ChatGPT's own work.

No React implementation, deployment, production data changes, Figma library publishing, global token redesign, paid image generation or edits to Header/Footer/Studio Chat. Use fictional records only.

## Sources and access

Figma: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio

Repository: https://github.com/yusufyilmz/devhub-showcase

Read current versions of:

- `.agents/skills/mydevstudio-design-director/SKILL.md` and its ten-step and premium-finishing workflows.
- `.agents/skills/mydevstudio-product-direction/SKILL.md`.
- `.agents/plans/2026-12-05-figma-v12-pages-master-plan.md`.
- `.agents/plans/2026-12-05-figma-v12-pages-sonnet-design.md`, especially its latest execution log.
- `.agents/plans/2026-12-05-figma-v12-pages-gpt-review.md` and `2026-12-05-figma-v12-screen-inventory.json` in the same folder.
- `DESIGN.md` and `docs/testing/design-system-consistency-2026-12-05.md`.
- Current Fitness sources: `apps/my-fitness-app/views/fitness/fitness-app.tsx`, `views/task-workspace/task-workspace.tsx`, `views/task-workspace/plan-task-list.tsx`, `views/agenda/day-agenda.tsx`, `views/agenda/task-details.tsx`, `views/weekly-planner/weekly-planner.tsx` and `views/notifications/settings.tsx` within that app. Also inspect `apps/my-dev-studio/app/[username]/sample-fitness/page.tsx` and follow their shared-component imports and available stories/fixtures. These paths are source references, not proof that the V12 site-page integration already ships.

V12 reference: `docs/references/figma-v12/MyDevStudio-Mockups-V12.html` exists in the selected local checkout, but is ignored by Git and may not be available through GitHub in another Work session. Prefer the actual attached V12 HTML. Navigate using `?screen=site-fitness` or `?preview=site-fitness`. Do not substitute V11 silently. If neither the local file nor an attachment is accessible, request the V12 file before claiming V12 flow fidelity; source-based discovery may continue.

Work may have different access from this coding session. Use available GitHub/Figma connectors for source inspection and native edits. Do not claim local verification if no checkout is accessible. Load the official Figma-use, generate-design and generate-library guidance before the corresponding operations.

## Pilot design brief

Audience: a person using their site's private daily fitness page. Main task: understand today's plan, find the next workout or meal, record task completion and hydration where supported, and inspect daily progress. Keep private personal records distinct from a public sample routine.

V12 identifies this screen as `site-fitness`, route `/{handle}/fitness`, with workouts, meals, water and task completion. Its reference copy is “Feel good, every day.” and “Meals, movement, water, and recovery in a daily rhythm.” Inspect the actual mockup before shortening or changing its content.

Use a premium wellness composition with a clear daily rhythm. Desktop: a purposeful Today header, the day's workout as a focal area, a readable meal/agenda sequence, compact hydration and progress controls, and an obvious next action. Mobile: a thoughtfully ordered daily feed with touch-friendly completion controls and readable exercise/meal summaries. Compare two genuinely distinct compositions before selecting one, unless an approved existing layout must be retained. Do not copy a generic fitness dashboard or fill the page with identical metric cards.

Show workout/exercise and meal preview states within this page where V12/source supports them; full Week, Workout Detail, Meal Detail and Reminder Settings screens remain outside the first run. Use accurate fictional plans rather than invented calorie, sleep, body-weight or medical analytics. These are composition directions to validate against V12/source, not claims of shipped functionality.

Establish one coherent app-page shell for reuse. Keep Studio administration chrome distinct from customer/public presentation. Use typography and spacing to organize content; avoid filling the page with interchangeable KPI cards. Existing approved artwork, semantic surfaces, subtle depth and restrained accent use set the visual bar.

Before building, inspect the actual Figma file for an existing Fitness page or shell. Improve/reuse compatible work; do not assume P5 is empty merely because an old checklist is unchecked. Lock any approved composition found. If this is genuinely new work, describe two composition options briefly and select one before construction.

Use the existing Pages/app-screen organization. Create a clearly labelled review area within it, not another parallel library. Suggested wrapper name: `V12 / P5 / site-fitness / GPT Work original`. Do not label it Sonnet original, overwrite an existing original, or move unrelated frames.

## Foundation reuse and dependency gate

Inspect real IDs and definitions before creating anything. Reuse shared shell/navigation, Button/StudioButton, Card, tabs, inputs, select, checkbox, badge, separator, icons, SectionHeading and applicable fitness/agenda components. Use linked instances and native text properties. Create only genuinely missing reusable parts, once, in the existing component area, after confirming the source and library gaps.

Existing references to recheck: StudioButton `118:1103`; SectionHeading `117:332`; custom UI page `116:794`; Typography page `0:1`; icons page `4:463`.

The consistency pass added Geist button styles, standard headings capped at 42px, opt-in 52/60/64px display roles, `text/body` 15px, `text/item` 19px, invariant `radius/full` 9999px and fixed `spacing/10` 40px. Read actual definitions and modes; do not recreate or rename them. Ordinary app headings should use the standard hierarchy. Preserve theme-specific display fonts.

Code Connect is useful for source mapping, but a mapping is not visual or behavioral verification. Check mappings for the components this pilot actually uses. Missing unrelated section mappings do not block composition. Do not change masters or republish mappings being edited by another session; record any relevant unresolved dependency precisely.

## Product and privacy rules

All six app types are optional pages within a site. Do not restore separate “Connected Workspace Tools” or “MyFitness” navigation groups. Billing remains account-level `/studio/billing` and is outside P5.

Connected owner data defaults private. A connected calendar is private only. A public calendar requires curated, selected events, at least one selected event and a review of exactly what becomes public. Menu inclusion is optional. Published output is a snapshot: later draft edits do not automatically alter it.

Keep owner, draft, visitor preview and published states visibly distinct. Never show private event titles behind the sign-in gate. Use Europe/Madrid for the fictional daily schedule. Source behavior must establish how dates, completed items, reminders and hydration actually work; label gaps as design proposals. Fitness uses private records by default; the public sample uses fictional records only. Calendar-specific rules above apply to later Calendar screens, not an instruction to include calendar publication controls in this Fitness pilot.

For every control or state, classify it as current source behavior, V12 proposal or unavailable/unverified. Do not invent Google connectivity, working drag-and-drop, publication or authorization from static frames.

## Pilot execution and evidence

1. Audit V12, source, Figma assets, current ownership and relevant Code Connect mappings. Record a small source-to-component reuse map and discrepancies.
2. Lock/select the composition. Build and polish one 1440px Light specimen first, using actual source/V12 fixture content.
3. Review its screenshot at readable scale. Correct hierarchy, whitespace, event density, clipped text, controls and surface treatment before multiplying variants.
4. Build 375px Light and 768px Dark specimens, plus 375px Copper with long Turkish copy. Use real responsive composition choices. Do not duplicate desktop and merely scale it.
5. Add compact, reusable state specimens for states established in source/V12: empty day, loading, load error/retry, pending/completed tasks, selected workout or meal, and hydration progress where applicable. Add focus/selected/disabled treatments for the controls actually used. Do not invent unsupported states to fill a matrix.
6. Decide motion deliberately. Document existing or proposed transition intent and reduced-motion behavior; no gratuitous animated dashboard. Optional imagery/camera procedures are N/A unless justified.
7. Inspect native structure separately: instances/main IDs, text/style/variable bindings, Auto Layout, overrides, component properties, original preservation and no complete-UI raster flattening.
8. Capture final screenshots and critique against the locked baseline. Report visual quality separately from construction quality. Mark unverified runtime behavior honestly.
9. Deliver direct editable Figma links, screenshots, reuse/new-asset list, source/proposal differences and unresolved findings. Status: “Ready for user review”, not independently approved. Stop after the Fitness Today pilot.

Use the director's ten-step status log. Do not spawn agents unless separately authorized. Do not mark the original coordinator's Sonnet/GPT acceptance boxes complete on the strength of a self-review.

## P5 continuation inventory after a positive design review

| Batch | Exact V12 screen IDs | Purpose |
| --- | --- | --- |
| Pilot | `site-fitness` | Establish daily fitness composition, interactions and responsive app-page shell |
| Calendar journey | `site-calendar`, `site-calendar-draft`, `site-calendar-visitor`, `site-calendar-review`, `site-calendar-published`, `site-access` | Configure, review audience/content, preview, publish snapshot and protect private content |
| Shared app management | `site-app-library`, `site-app-settings`, `site-app-draft` | Six app choices, installed pages and reusable draft configuration |
| Tasks | `site-tasks`, `site-tasks-week` | Today and week planning |
| Fitness continuation | `site-fitness-week`, `site-workout`, `site-meal`, `site-reminders`, `site-fitness-demo` | Daily/weekly plans, details, notification states and safe public demo |
| Other apps | `site-boards`, `site-board`, `site-assistant`, `site-jobs` | Boards directory/kanban, scoped chat and jobs tracker/listings |

This table covers the 21 site-app screens only. The full continuation roadmap also includes P1 Marketing/access (5), P2 Published customer pages/examples (14), P3 Studio/creation (9), P4 Editing/settings/publishing (14), and P6 Account billing (1): 64 screens total. Use the existing master plan and screen-inventory JSON for the exact IDs rather than inventing additional pages. Audit existing Sonnet work before choosing create versus improve; preserve approved originals. Neither branch starts automatically before the user reviews the pilot.

## User decision after the first page

Present the editable Fitness Today frame, desktop/mobile screenshots and a short explanation of the design. Ask for the user's design verdict and stop. Self-review is not user approval.

| User decision | Next authorized direction |
| --- | --- |
| Likes the page and asks to continue designs | Continue the existing full-page roadmap, one page at a time, using mockups as the functional base and current sections as reusable design material. Keep using the design-director workflow and evidence gates. |
| Does not like the page and asks to start implementation | Switch to page implementation. Use existing user-approved Figma designs and current Code Connect mappings, source contracts and reusable React components. Preserve the rejected GPT draft as a separate review artifact; do not implement its unapproved visual direction. |
| Requests adjustments | Revise only this pilot and show the updated result. |
| Gives no verdict | Leave the pilot ready for review; do not infer acceptance or rejection. |

The user reports that all Figma Code Connect mappings have now been added. Treat this as the expected starting state, then inspect the mappings needed by the selected implementation page. Use mapped owning-package imports, variants and props. Do not recreate mapped sections, silently change their APIs or treat Code Connect as proof that an entire page already exists.

For the implementation branch, first reconcile the chosen page's approved Figma frame, V12 flow, route, current React source and mappings. Resolve routine source/code differences from repository rules; ask only when the intended approved design cannot be determined. Read the applicable app/package skills, implement the page with existing components, preserve themes and authorization boundaries, update its manual guide, and run the required tests/typechecks/build/browser checks. Label blocked checks honestly. Do not begin implementation during the design-only trial.

## Start prompt for ChatGPT Work

Use the attached MyDevStudio app-pages plan and V12 HTML. Read the mydevstudio-design-director skill and current reconciliation/page plans from yusufyilmz/devhub-showcase. In the existing MyDevStudio Figma file KAr3jKpPrQdfRX4tJ2lR1O, design only the P5 `site-fitness` Fitness Today page, including workouts, meals, hydration, daily progress, and the specified responsive/theme/state specimens. Audit existing page work and reusable components first. Preserve Sonnet originals, component IDs, themes, library organization, Header/Footer and Studio Chat. Reuse linked instances and existing tokens; do not rebuild approved masters. Produce native editable Figma, inspect screenshots, apply the premium finishing pass and report exact links and evidence. Separate shipped behavior from V12 proposals and static prototypes. Do not implement React, publish libraries, spend AI/image credits or start another page during this trial. Show me the pilot and wait for my verdict. If I like it and ask to continue, proceed with the full page-design roadmap. If I dislike it and ask to implement pages instead, switch to approved existing Figma designs and current Code Connect mappings, not the rejected GPT draft.

## Execution checklist

- [ ] **CW1.1** Confirm source/V12 access, current Figma inventory and no overlapping owner edits.
- [ ] **CW1.2** Record source behavior, proposals, privacy rules and reusable native component dependencies.
- [ ] **CW1.3** Select/lock and screenshot the Fitness Today composition baseline.
- [ ] **CW1.4** Finish and visually inspect the 1440 Light pilot before expanding variants.
- [ ] **CW1.5** Finish 375 Light, 768 Dark and 375 Copper/Turkish specimens with screenshot evidence.
- [ ] **CW1.6** Add only justified state/control specimens and document motion/reduced-motion decisions.
- [ ] **CW1.7** Verify native structure, bindings, overrides and preservation of existing assets.
- [ ] **CW1.8** Complete a separate visual/construction critique; fix blocking in-scope findings.
- [ ] **CW1.9** Deliver editable Figma links, screenshots and an honest handoff; mark ready for user review and stop.
- [ ] **CW2.1** Record the user's explicit verdict: continue designs, revise this page, or switch to implementation. This remains unchecked until the user responds.
- [ ] **CW2.2** After the user's decision, start only the chosen branch and update the applicable design or implementation plan with its real evidence.
