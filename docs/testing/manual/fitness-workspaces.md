# My Fitness Studio workspaces and shared UI

**Scope/status.** Each confirmed account can use its own Fitness workspace. Existing accounts retain their records. Public preview uses fictional activities. The daily dashboard, settings, and loading and error states use shared UI components. The existing workspace schema supports this release.

**Prerequisites.** Use two confirmed disposable Fitness accounts and two browser profiles. Use fictional logs. For Google self-service signup, enable Google and new-user signup in the Fitness Supabase project and allow the deployment's callback URL. Email/password testing requires provisioned accounts. Set `APP_URL` to the tested origin. Local examples use port 3002. For deployed checks, replace the origin with the Fitness preview or production host.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Fitness workspace](http://localhost:3002/) | `/` | Open in a signed-out browser. | Redirects to sign-in. | Local browser fixture. Hosted check not run. |
| 2 | [Workspace API](http://localhost:3002/api/state) | `/api/state` | Open signed out, including with a different account ID in the query. | HTTP 401 with no workspace snapshot. | Local API tests. Hosted check not run. |
| 3 | [Sign in](http://localhost:3002/login) | `/login` | Sign in as account A, then repeat in a separate browser with account B. | Each sees only their own workspace. A new account starts with an empty routine and an editable meal plan. | Route and SQL isolation fixtures. Live credential flows not run. |
| 4 | [Daily dashboard](http://localhost:3002/) | `/` | In account A, click **250 ml water** and reload. Reload account B. | A sees the extra 0.25 L. B's data stays the same. | SQL saves and independent account reads tested locally. Manual hosted check not run. |
| 5 | [Workspace API](http://localhost:3002/api/state) | `/api/state` | Using disposable fixtures, submit account A's snapshot ID and revision with account B's session. Repeat a stale revision save under the correct session. | Both return HTTP 409. Neither overwrites records. | API precondition and SQL revision tests. Hosted check not run. |
| 6 | [Settings](http://localhost:3002/?view=More) | `/?view=More` | Select **Sign out**, then reopen the workspace. | Sign-in appears and private data is unavailable. | Browser auth and route fixtures. Hosted check not run. |
| 7 | [Public demo](http://localhost:3002/preview) | `/preview` | Open signed out. View **Daily progress**, **Hydration**, and **More**. Open Appearance controls and switch theme at phone and desktop sizes. | Fictional activities appear, writes stay disabled, and the demo makes no private workspace or notification requests. Both themes stay readable. | Local desktop and mobile browser coverage. Hosted check not run. |
| 8 | [Device settings](http://localhost:3002/?view=More) | `/?view=More` | With push configured, enable reminders for both accounts on separate devices and schedule fictional tasks for the same minute. | Each subscribed device receives its own reminder. | Local worker and SQL fixtures. Live provider and device check not run. |

See [notification setup](../../notifications.md) for scheduler and device prerequisites and [saved workout compatibility](fitness-login.md) for regression steps for existing records.

| Branding check | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 9 | [Public demo](http://localhost:3002/preview) | `/preview` | Open on desktop and inspect the sidebar and tab title. | Both show My Fitness Studio. | Hosted check not run. |
| 10 | [Sign in](http://localhost:3002/login) | `/login` | Open the sign-in screen and inspect the brand. | My Fitness Studio appears above the form. | Hosted check not run. |
| 11 | [Install manifest](http://localhost:3002/manifest.webmanifest) | `/manifest.webmanifest` | Check the full and short names, then install from the browser on a test device. | Full name is My Fitness Studio and short label is Fitness Studio. | Hosted install not run. |

## Branded address rollout

Use the [extra hostname steps](../../fitness-app/workspace.md#extra-hostname) before hosted checks. The new hostname is pending. Keep the existing public address for bookmarks.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 12 | [Existing state API](https://yusuf-fitness-os.vercel.app/api/state) | `/api/state` | After deploying the private workspace release, request the endpoint signed out. | HTTP 401 with no workspace snapshot before attaching the new host. | Hosted check pending. |
| 13 | [New sign-in page](https://myfitnessstudio.vercel.app/login) | `/login` | Open the new address and sign in with a disposable confirmed Fitness account. | The branded login opens on HTTPS and the account's private workspace loads. | Hosted check pending. |
| 14 | [New Auth callback](https://myfitnessstudio.vercel.app/auth/callback) | `/auth/callback` | Complete Google sign-in using the new domain once Google is configured. | Returns to the same hostname and loads the account's workspace. | Hosted check pending. |
| 15 | [New workspace](https://myfitnessstudio.vercel.app/) | `/` | Save a fictional water entry. Sign in as the same user at the old address and reload. | The save succeeds on the new host and the same record appears on both. | Local tests cover both configured origins. Hosted check pending. |
| 16 | [New state API](https://myfitnessstudio.vercel.app/api/state) | `/api/state` | Request signed out. Attempt a fixture write with an unrelated Origin. | The read returns 401 and the write returns 403. | Local API checks cover signed-out and cross-origin requests. Hosted check pending. |
