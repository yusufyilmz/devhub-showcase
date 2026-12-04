# Fullscreen Studio chat and provider failure/streaming behavior

**Scope/status:** Implemented UI; provider access is optional.

**Prerequisites:** Use a disposable entitled account and configured provider or fixtures; never use real private client content.

Use the [shared setup and result rules](index.md#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mydevstudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Manual result:** Not run. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Open the fullscreen chat, enter a fictional edit request and send. | The conversation/composer fit desktop and phone widths; configured generation shows progress and incremental output where streaming is enabled. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Inspect the proposal and use Accept all proposed changes, then Apply selected changes to draft. | Nothing saves from generation/review alone; applying changes the local draft only. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Choose Save draft and follow the editor link. | Only an explicit private save occurs; publication remains a separate editor action. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/studio/chat) | `/studio/chat` | Use fixtures for missing provider configuration, stream failure and denied access; retry. | Errors are readable, pending UI settles and no partial change is silently saved; keys/raw provider payloads stay out of the UI. | Not run |
| 5 | [Studio assistant story](http://127.0.0.1:6006/?path=/story/pages-studio-assistant--empty) | `/?path=/story/pages-studio-assistant--empty` | Select a starter, send the message, and click **New chat**. | The starter fills the composer, the reply appears in the thread, and reset returns to the welcome screen. | Chromium verified the sequence at 1200px. |
| 6 | [Visitor assistant story](http://127.0.0.1:6006/?path=/story/pages-studio-assistant--portfolio-visitor) | `/?path=/story/pages-studio-assistant--portfolio-visitor` | At 390px, send a starter question, then open **Workspace** and click **New chat**. | The thread and composer fit the screen, and the mobile menu can reset the conversation. | Chromium verified the sequence at 390px. |
| 7 | [Local Studio chat](http://localhost:3100/studio/chat) | `/studio/chat` | With the disposable chat owner fixture, send a request, accept and apply the proposal, then click **Save draft**. | Only the explicit save persists the accepted changes. | Chromium verified review, apply, and private save at 390px with a mocked assistant response. |

## Related evidence and detail

- [e2e/edit/studio-chat.spec.ts](../../../apps/my-dev-studio/uitests/e2e/edit/studio-chat.spec.ts)
- [apps/my-dev-studio/app/api/chat/stream/route.test.ts](../../../apps/my-dev-studio/app/api/chat/stream/route.test.ts)

Return to the [manual testing index](index.md).
