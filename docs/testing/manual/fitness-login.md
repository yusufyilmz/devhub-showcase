# Fitness login and saved workspace compatibility

**Scope/status:** PR #97 fixed workspace loading after the standalone-to-monorepo deployment move. Accepts stored exercise prescriptions, set history and postponed-workout details while keeping earlier basic records valid. No database migration or record rewrite is required. This does not enable Google OAuth or add standalone exercise editing features.

**Prerequisites:** A disposable confirmed Fitness owner, a different account and a signed-out browser. Use fictional exercise history and postponed workouts in a test database; never edit production records to create fixtures. Fitness currently uses its own Supabase project; Studio sessions on a different hostname do not establish a Fitness session.

**Observed configuration issue during PR #97:** Production Google authorization returned `Unsupported provider: provider is not enabled`. An administrator must enable Google with the appropriate OAuth client in [Fitness Auth providers](https://supabase.com/dashboard/project/dtqqopvrimmlmntnlegx/auth/providers). Configure Google's authorized redirect URI as `https://dtqqopvrimmlmntnlegx.supabase.co/auth/v1/callback`, and allow the Fitness application callback URL in Supabase. Do not change projects or copy another project's secrets to bypass this setup.

Use the production links below after deployment, or replace the origin with the actual HTTPS preview URL and configure its callback. Local Fitness runs at `http://localhost:3002`.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Login](https://yusuf-fitness-os.vercel.app/login) | `/login` | Open signed out; sign in with a disposable confirmed owner's email and password. | Redirects to the day view with a valid Fitness session. | Login page HTTP 200; real credential login not run. |
| 2 | [Google login](https://yusuf-fitness-os.vercel.app/login) | `/login` | Choose Google sign-in after enabling the provider; return through the callback. | Google consent completes and the app opens. | Blocked: live provider authorization returns HTTP 400, provider disabled. |
| 3 | [Callback](https://yusuf-fitness-os.vercel.app/auth/callback) | `/auth/callback` | Complete the Google flow in step 2, then reload the workspace. | Session survives reload; no workspace connection error. | Not run; requires configured provider and disposable account. |
| 4 | [Workspace](https://yusuf-fitness-os.vercel.app/) | `/` | Load a fixture containing standalone exercise details and a postponed workout. | Existing records load without a parsing error. | Local schema and SQL repository regression passed. Deployed acceptance not run. |
| 5 | [Workspace API](https://yusuf-fitness-os.vercel.app/api/state) | `/api/state` | Check the request status in browser Network without copying private payloads. | Configured workspace returns 200 after deployment. | Before PR #97: production HTTP 500. Signed-in acceptance not run. |
| 6 | [Workspace](https://yusuf-fitness-os.vercel.app/) | `/` | As fixture owner, edit an exercise title, save and reload; inspect the test database details. | Title changes; prescription, historical reps/weight/notes and postponed flag remain intact. Earlier basic records still load. | Local domain and SQL roundtrip regression passed; hosted/manual save not run. |
| 7 | [Workspace](https://yusuf-fitness-os.vercel.app/) | `/` | As a different account and signed out, attempt to save; as owner retry with a stale revision. | Existing write permissions and revision conflict protection remain enforced. No ownership change. | Existing repository isolation/conflict tests passed; hosted/manual checks not run. |

Automated evidence: `packages/lib/src/schemas/task.test.ts` covers modern/earlier shapes, saving and invalid records. `apps/my-fitness-app/tests/persistence.test.ts` covers raw persisted JSON loading and saving through SQL, plus existing access and revision guards. Fictional fixtures only; no production data was changed.

See [Private Fitness workspaces](fitness-workspaces.md) for the new access model and two-account checks.
