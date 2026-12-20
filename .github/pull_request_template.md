# Pull request

## Problem and result

<!-- Explain the concrete problem and what users can do after this change. -->

## Linked tasks

<!-- Link each task. Describe its outcome separately when the PR handles multiple tasks. -->

- Task:
- Outcome:

## How to test each change

<!-- Repeat this section for each task or independently testable change. -->
<!-- Required: update the relevant section and contents entry in docs/testing/manual-testing.md using its template section. Keep incomplete features and unexecuted steps explicit. -->
<!-- Every step must include a clickable full URL and its route path. Replace PREVIEW-HOST with the actual deployment hostname; do not invent routes for tabs. -->
<!-- Give exact routes, visible control names, fixture/account requirements and expected results. -->
<!-- Replace the example rows. Do not mark an instruction as tested until you run it. -->

**Task / change:** **Manual guide section and contents entry:** <!-- Link docs/testing/manual-testing.md#<feature-section>; required for each feature. --> **Environment / preview URL:** **Clickable entry URL:** **Route path (for example `/yusufyilmaz/edit`):** **Account, fixture and configuration needed:**

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open screen](https://mydevstudio.vercel.app/yusufyilmaz/edit) | `/yusufyilmaz/edit` | Open the affected route with the stated account or fixture. | Describe the initial state. | Not run |
| 2 | [Open screen](https://mydevstudio.vercel.app/yusufyilmaz/edit) | `/yusufyilmaz/edit` | Perform the primary action using the visible control name. | Describe the resulting UI and saved data. | Not run |
| 3 | [Open screen](https://mydevstudio.vercel.app/yusufyilmaz/edit) | `/yusufyilmaz/edit` | Reload, go back, or retry a failure as relevant. | Describe preservation or recovery behavior. | Not run |
| 4 | [Open screen](https://mydevstudio.vercel.app/yusufyilmaz/edit) | `/yusufyilmaz/edit` | Verify access and public/private behavior when relevant. | Describe what an owner and visitor can see. | Not run |

## Section and visual checks

<!-- Complete for section/UI changes, or explain why not applicable. -->
<!-- Detailed walkthrough: docs/testing/manual-testing.md#built-in-sections and #custom-sections -->

- Sections and renderers exercised:
- Content tested: populated, empty, long text, media/error states:
- Visibility and selected-item checks:
- Reorder / keyboard / touch checks:
- Preview sizes and portfolio layouts:
- Light/dark theme, accent, contrast and focus checks:
- Saved portfolio and independent PDF checks:
- Screenshots or traces:

## Automated verification

<!-- Record exact commands and outcomes. Mark skipped checks with a reason. -->
<!-- For docs-only work, state which Markdown checks ran and which runtime checks were not rerun. -->

| Command / check | Result | Evidence or reason not run |
| --- | --- | --- |
| `pnpm check` | Not run | TODO: Provide reason |
| `pnpm test` or relevant focused unit tests | Not run | TODO: Provide reason |
| `pnpm check:docs` for documentation changes | Not run | TODO: Provide reason |
| `pnpm --filter my-dev-studio build` when app behavior changes | Not run | TODO: Provide reason |
| `pnpm exec playwright test <affected specs>` when browser behavior changes | Not run | TODO: Provide reason |

Studio browser tests run manually through the **Browser tests** workflow in GitHub Actions. Automatic runs are disabled. Report local tests, PR checks and deployed verification separately.

## Configuration and remaining work

- New environment variables, migrations or setup required:
- Known limitations and unverified external services:
- Remaining checks after merge/deployment:
