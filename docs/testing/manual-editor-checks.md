# Manual editor and section checks

Use this guide to review the changes in roadmap tasks 05, 08 and 17 and to test portfolio sections. Each step includes its expected result. Record what actually happened in the PR; these instructions alone are not evidence of a completed manual run.

Current per-feature guides and result recording are in the [manual testing index](manual-testing.md#index). Private saving and publication are separate actions in the current editor.

## Links and route paths

Replace `test-owner` with the disposable account's actual username. These links use the current app domain; use the same paths on the PR preview deployment when reviewing unreleased changes. Production links are navigation examples, not instructions to change a real portfolio.

| Screen | Clickable URL | Route path |
| --- | --- | --- |
| Home | [Open home](https://mydevstudio.vercel.app/) | `/` |
| Sign in | [Open sign in](https://mydevstudio.vercel.app/login) | `/login` |
| Editor entry | [Open your editor](https://mydevstudio.vercel.app/studio) | `/studio` |
| Test portfolio editor | [Open test-owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` |
| Test public portfolio | [Open test-owner portfolio](https://mydevstudio.vercel.app/test-owner) | `/test-owner` |
| Test public CV | [Open test-owner CV](https://mydevstudio.vercel.app/test-owner/cv.pdf) | `/test-owner/cv.pdf` |
| Plan and allowance | [Open billing](https://mydevstudio.vercel.app/studio/billing) | `/studio/billing` |

Editor tabs such as PDF, AI assistant, Section display, Custom sections and Section order share `/test-owner/edit`; they are controls within that screen, not separate routes.

## Setup

Use a preview deployment and a disposable confirmed account with a private test portfolio. Use fictional content. A new account is needed to see the first-time setup; an existing account normally opens the full editor. Keep a second tab available for conflict checks.

For repeatable local checks without real accounts, OpenAI requests or payments, use the synthetic fixture tests:

```sh
pnpm --filter my-dev-studio build:e2e
pnpm --filter my-dev-studio test:e2e uitests/e2e/edit/editor-workflow.spec.ts uitests/e2e/edit/ai-editor.spec.ts uitests/e2e/edit/studio-chat.spec.ts
```

The command runs desktop Chromium and Pixel 7 emulation. See [focused runs](../testing.md#focused-runs) to select one browser project and [browser setup](../testing.md#browser-environment) for the fixture ports.

Manual AI generation needs an assistant-enabled test account with remaining allowance and configured provider access. Generating a proposal consumes an attempt. The fixture tests simulate the provider and entitlement responses instead.

## Task 05: Guided onboarding

| Clickable URL | Route path | Step | Action | Expected result |
| --- | --- | --- | --- | --- |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 1 | Open the [test account editor](https://mydevstudio.vercel.app/test-owner/edit), path `/test-owner/edit` (replace the username and use the PR preview host). | Step 1 shows profession and layout choices; the portfolio is private. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 2 | Select Designer's audience under **What kind of work do you do?**. | The recommended layout becomes Designer. Existing content is retained. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 3 | Pick Consultant in the layout cards. | The layout changes, while the profession choice stays Designer. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 4 | Select **Use this layout**, then **Skip import · enter manually**. | Step 2 and the profile fields are available without uploading anything. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 5 | Enter a valid professional title and short introduction. In **PDF**, choose Compact under **CV layout**. | Both profile content and the independent CV choice are held in the draft. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 6 | Select **Back to layout**, change the layout, then **Use this layout** again. | The title, introduction and Compact CV choice remain intact. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 7 | Select **Import a CV** and exercise a failed import using the fixture scenario. | The error is visible and existing fields remain unchanged. **Skip import · enter manually** still works. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 8 | Wait for **Recovery saved in this tab**, reload and accept the browser's leave warning if shown. Inspect **Review recovered work**, then choose **Restore recovered draft**. | Entered values, selected tab, profession and setup step return. Nothing is published by restoring. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 9 | Select **Review draft**. | Step 3 explains review, visibility and explicit saving. The draft preview remains available below the editor. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 10 | Select **Finish setup** or **Continue in full editor**. | Guidance closes without discarding the draft or automatically saving it. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 11 | Do not confirm publication; select **Save changes** and reload. | The revision advances, the saved data persists, and an anonymous visit to the [test portfolio](https://mydevstudio.vercel.app/test-owner), path `/test-owner`, returns 404. |

The automated onboarding scenario also verifies failed-save retry and the second-tab conflict below. Import responses are simulated; it does not validate a live CV provider.

## Task 08: Autosave and recovery

Start at the [test account editor](https://mydevstudio.vercel.app/test-owner/edit), path `/test-owner/edit`, on the PR preview host. Use the editor tab named in each step.

| Clickable URL | Route path | Step | Action | Expected result |
| --- | --- | --- | --- | --- |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 1 | Change a title several times quickly without selecting Save. | Recovery changes from pending to saved after approximately 500 ms of inactivity. The latest title is retained; server revision and public content do not change. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 2 | Type another value and immediately reload or leave the editor, then return. | Pending work is flushed on exit/navigation and offered for recovery. The browser may ask before leaving unsaved work. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 3 | Expand **Review recovered work** before choosing **Restore recovered draft**. | The recovery is inspectable; restoring updates only the local editor and does not save or publish. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 4 | Run the blocked-storage recovery unit test listed below. | A failed recovery write stays visible with **Retry recovery save**. Retrying after storage becomes available saves recovery; the UI does not claim success early. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 5 | Exercise the fixture's failed explicit save, then retry **Save changes**. | The error is visible, entered data remains intact, and only the successful retry advances the saved revision. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 6 | In tab A, make an unsaved title change. In tab B, open the same account/portfolio, change the title and save it. | Tab A warns of the newer revision and disables Save where cross-tab notifications are supported. Server revision checks still reject stale saves if notifications are unavailable or another device made the change. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 7 | Reload tab A and inspect its older recovery. | **Restore recovered draft** is disabled for the stale record. The editor contains tab B's saved version. Recovery remains readable for manual reconciliation. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 8 | Select **Discard recovery**. | Only the recovery is removed; the newer server content stays unchanged. Copy desired text into the current draft manually rather than replacing the newer revision. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 9 | Make another unsaved edit, then use **Sign out** and confirm leaving. | This tab's recovery records are cleared and the editor requires sign-in. Appearance preferences are not deleted. The clearing and exit-flush behavior have separate unit coverage. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 10 | Check expiry/corrupt-record tests, and open a separate browser/session. | Expired or structurally invalid records are not restored. Recovery is tab-local with 24-hour expiry, not a cross-device backup. |

```sh
pnpm exec vitest run --project @shared/pageforge packages/pageforge/src/editor/portfolio/recovery
```

## Task 17: AI change review

Start at the [test account editor](https://mydevstudio.vercel.app/test-owner/edit), path `/test-owner/edit`, on the PR preview host. Use the editor tab named in each step.

| Clickable URL | Route path | Step | Action | Expected result |
| --- | --- | --- | --- | --- |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 1 | Make a small manual edit so **Undo draft change** is available, then open **AI assistant**. Ask for a title and summary revision. | An authorized account can generate a structured proposal. Generating does not change the draft or saved portfolio. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 2 | Inspect **Current value**, **Suggested value** and **Compare before and after**. | Prose is readable and full data remains available, including large values shortened in the readable summary. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 3 | Before selecting any fields, inspect **Apply selected changes to draft**. | No fields start accepted and Apply is disabled. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 4 | Accept only the **title** field and apply. | Only the title changes in the draft. The rejected summary remains unchanged, and the public portfolio/CV do not update. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 5 | Select **Undo AI changes**. | The pre-application draft returns without saving. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 6 | Generate another proposal. Use **Accept all proposed changes**, then **Reject all proposed changes**. | The accepted count changes accordingly; rejecting all disables Apply and changes no fields. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 7 | While a proposal is visible, use **Undo draft change** above the assistant to alter its baseline. | A stale-proposal warning appears and applying is disabled. Generate a fresh proposal to proceed. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 8 | Run the malformed-field and revision-mismatch unit tests below. | Unsupported, malformed or mismatched proposals are refused without partial changes or changes to private-project publication. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 9 | Apply a fresh accepted change, inspect the draft preview, then explicitly save if desired. | Application and preview remain local until Save; a private portfolio remains private until **Review publication** and **Confirm publication** are completed separately. |

```sh
pnpm exec vitest run --project unit packages/assistant/src/studio/ai-assistant-editor.test.tsx packages/lib/src/schemas/profile/ai-edit.test.ts
```

## Portfolio sections

Start at the [test account editor](https://mydevstudio.vercel.app/test-owner/edit), path `/test-owner/edit`, on the PR preview host. Use the editor tab named in each step.

Start with a test portfolio containing at least two experience entries, public and private projects, skills, education and languages. Use short text, long text and at least one empty optional section. Check the actual section rather than relying only on a screenshot of the page header.

| Clickable URL | Route path | Step | Action | Expected result |
| --- | --- | --- | --- | --- |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 1 | In **Section display**, locate a built-in section such as Experience. Change **Display style** to an offered alternative. | Its inline preview and **Preview your draft** use that renderer with the current draft content. Unsupported renderers are not offered. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 2 | Under **Included content**, turn off **All items, including future additions** and select one item. | Only the selected item appears in that portfolio section. Other source records remain in the editor. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 3 | Uncheck **Show section**. | The section disappears from the portfolio preview; its content is not deleted. Rechecking restores it. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 4 | Inspect Projects and any section bound to project data. | Private projects do not appear, even when all source items are selected. Hidden sections remain excluded. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 5 | Open **Custom sections**, choose a **Section starter**, then **Add custom section**. Set **Section name**, add items and enter fictional titles/details. | The authored section appears in the draft and can be edited without replacing existing sections. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 6 | Exercise the offered Accordion, Tabs, Carousel or Grid presentation with empty and populated content. | Accordion reveal is deliberate, tabs switch the intended panel, carousel arrows move content, and empty content produces no broken controls. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 7 | Exercise relevant media sections with valid media, missing media, long descriptions and descriptive image text. | Images/layouts remain usable, missing-media states stay readable and unrelated content does not disappear. Script-based embeds may be disabled in the private draft frame; verify their interactive behavior separately on the disposable published preview portfolio. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 8 | Duplicate a custom section, edit the copy, then remove only the copy and confirm. | The original content remains intact and only the intended section is removed. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 9 | In **Section order**, use **Move … up/down** or focus a **Reorder …** handle and use its keyboard controls. | Ordering updates without requiring dragging. Introduction/contact placement and hidden-section rules remain intact. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 10 | Open **Preview your draft** and check Mobile 375px, Tablet 768px and Desktop 1280px. Repeat affected layouts. | Order, renderer, selections and unsaved text persist. The portfolio fits its viewport; only intentional carousels and the wider desktop canvas scroll horizontally, not the entire editor page. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 11 | Check light/dark mode, accents, keyboard focus, touch targets and reduced motion for changed controls. | Text and controls remain readable and usable without hover-only access. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 12 | On a disposable preview portfolio, explicitly save the changes and reload. If publishing is part of the test, publish explicitly and inspect the anonymous URL. | Saved configuration survives reload; public readers see only the explicitly published allowed snapshot. Saving a newer draft alone does not change it. |
| [Open editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | 13 | Download the saved CV using the editor control. For a published disposable portfolio, also check the [public CV](https://mydevstudio.vercel.app/test-owner/cv.pdf), path `/test-owner/cv.pdf`, and inspect its own settings. | Portfolio-only section order, visibility and selected-item settings do not implicitly redefine the PDF layout/content controls. |

Representative automated section checks:

```sh
pnpm --filter my-dev-studio test:e2e uitests/e2e/edit/custom-sections.spec.ts uitests/e2e/edit/section-library.spec.ts uitests/e2e/edit/media-sections.spec.ts uitests/e2e/portfolio/section-order.spec.ts uitests/e2e/portfolio/section-library.spec.ts uitests/e2e/portfolio/media-sections.spec.ts uitests/e2e/edit/responsive-preview.spec.ts
```

Record the section names, source bindings, display styles, layouts, viewport widths and actual outcomes in the [PR template](../../.github/pull_request_template.md). Link screenshots or traces using synthetic data. Mark steps not run, unavailable live services and remaining deployed checks explicitly.
