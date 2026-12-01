# Local development setup and test login

Scope: local development setup, test login, and Next.js build checks.

## Prerequisites

Use Node and pnpm versions from root package.json and install dependencies. Start Docker and run `pnpm supabase:start` from the repository root for authentication. `pnpm supabase:stop` and `pnpm supabase:restart` control the same stack. `pnpm supabase:status` prints the local URL and keys. `pnpm supabase:studio` opens Studio at <http://127.0.0.1:54323>. Use a confirmed disposable local Studio user and fictional content. Run `pnpm dev:setup --supabase` before the app environment file exists, add its credentials to the ignored app file, enable `LOCAL_TEST_LOGIN`, and start `pnpm --filter my-dev-studio dev`. Never copy hosted credentials. Existing environment files require manual edits; the setup command preserves them.

## Steps

| Step | Clickable URL                          | Route path | Action                                                                                         | Expected result                                               | Actual result / evidence |
| ---- | -------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ |
| 1    | [Login](http://localhost:3001/login)   | `/login`   | Run setup twice, start the app and open login.                                                 | Second setup preserves file bytes; login loads on port 3001.  | Not run in browser       |
| 2    | [Local Studio](http://127.0.0.1:54323) | `/`        | Create a confirmed disposable Auth user; configure its credentials in the ignored app file.    | Credentials remain local; no service-role key is needed.      | Not run                  |
| 3    | [Login](http://localhost:3001/login)   | `/login`   | Select Continue as local test user, then reload the resulting studio page.                     | Normal private workspace and session persist.                 | Not run                  |
| 4    | [Login](http://localhost:3001/login)   | `/login`   | Sign out, set an incorrect disposable password, restart and retry; restore password and retry. | Failure grants no access; corrected credentials permit login. | Not run                  |
| 5    | [Login](http://localhost:3001/login)   | `/login`   | Set LOCAL_TEST_LOGIN=false and restart; revisit signed out.                                    | Shortcut is hidden.                                           | Not run                  |
| 6    | [Login](http://localhost:3001/login)   | `/login`   | Repeat with a second disposable account and try the first account's editor URL.                | Each user accesses only their own workspace.                  | Not run                  |

See [Google login](/docs/dev-studio/google-login.md) for guard requirements. Setup does not apply pending migrations to an already running database; use the reviewed local migration workflow when needed. Missing CLI/Docker/stack must fail without creating an environment file. No browser or local database verification is claimed until recorded above.

## Studio logger and Turbopack

The development logger writes JSON at debug level by default and honors `LOG_LEVEL`. It writes directly to stdout without a transport worker.

Studio's `dev` and `build` commands use Turbopack through the Next.js default. If Studio was running with Webpack, stop it and restart with `pnpm --filter my-dev-studio dev` on port 3001. If an old cache causes problems after switching, run `pnpm --filter my-dev-studio clean` while the server is stopped.

| URL                                                       | Route                | Action                                                                | Expected result                                                                   | Evidence                                                                                                                                |
| --------------------------------------------------------- | -------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [Portfolio fixture](http://127.0.0.1:3112/yusufyilmz)     | `/yusufyilmz`        | Open and reload the Playwright portfolio fixture with the dev server. | The route returns `200` on both requests. The first request includes compilation. | An isolated Turbopack dev server returned `200` in 28.2s on the first request and 0.39s on reload. The logger reported no worker error. |
| [CV PDF fixture](http://127.0.0.1:3112/yusufyilmz/cv.pdf) | `/yusufyilmz/cv.pdf` | Download the CV for the same fixture profile.                         | The response contains a valid PDF.                                                | The Turbopack dev server returned `200` with a `%PDF-` signature. The dev probes used polling to work around restricted file watching.  |
| Local build                                               |                      | Run `pnpm --filter my-dev-studio build`.                              | Next.js selects Turbopack and completes static page generation.                   | Next.js 16.4.6 completed the production build with the fixture environment.                                                             |

## Fitness Studio Turbopack

Run `pnpm --filter my-fitness-app dev` and open the [Fitness demo](http://localhost:3002/preview). The startup banner identifies Turbopack. Reload the demo to compare the initial compile with a warm request. The demo shows fictional tasks. With the fixture environment, signed-out visitors reach `/login` from the home page and `GET /api/state` returns `401`.

In the isolated dev checkout, the demo returned `200` in 45.8s on the first request and 0.83s on reload. Login returned `200`, and the signed-out state request returned `401`. This run used polling because the test sandbox restricts the native file watcher.

Run `pnpm --filter my-fitness-app build` to verify the production bundle, then use `pnpm --filter my-fitness-app start` to check the same paths. The local build passed, and Chromium verified the login redirect, state guard, and interactive demo at 1280px and 390px.
