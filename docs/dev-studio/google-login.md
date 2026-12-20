# Google sign in for CV workspaces

The Studio login offers **Continue with Google** alongside email/password when Supabase is configured. The form calls a Server Action and the provider returns to `/auth/callback`. It uses Supabase SSR cookies and PKCE. Google authenticates the identity; the server verifies the confirmed user and opens only that user’s CV workspace. First sign in creates a private profile owned by that UUID. The original site moderation guard remains separate. This requests basic identity only, with no Gmail mailbox access.

## Activate the provider

Replace `https://your-app.example` and `YOUR_PROJECT_REF` with the actual deployment origin and Supabase project reference. These are placeholders, not values to paste into production.

1. In [Google Auth Platform](https://console.cloud.google.com/auth/overview), select your project, configure branding/audience, and create an OAuth client of type **Web application**. Use `openid`, email and profile scopes. If the consent app is in testing mode, add your owner Google account as a test user.
2. Add `https://your-app.example` as an authorized JavaScript origin. Add `http://localhost:3001` for local development if needed.
3. Add this **Google authorized redirect URI**:

   ```text
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   ```

4. Open your Supabase project's Google provider settings, enable Google, and enter the client ID and client secret there. Do not put the client secret in source code, browser environment variables or chat. Leave nonce/email verification checks enabled.
5. In your Supabase project's URL Configuration, set the production Site URL and allow these application callback URLs:

   ```text
   https://mydevstudio.vercel.app/auth/callback
   http://localhost:3001/auth/callback
   ```

   Add exact callback URLs for any other domain you actually use, such as `https://devhub-showcase.vercel.app/auth/callback`. Both the Google application origin and Supabase redirect allow list must cover that domain. Avoid broad production wildcards.

## Consent screen branding and policy links

The provider consent screen is hosted by Google. Login-page text cannot configure its app name, logo or policy links. In [Google Auth Platform → Branding](https://console.cloud.google.com/auth/branding), select the Google Cloud project whose OAuth client is configured in Supabase and enter:

| Field                 | MyDevStudio value                                                  |
| --------------------- | ------------------------------------------------------------------ |
| App name              | `MyDevStudio`                                                      |
| Application home page | `https://mydevstudio.vercel.app/`                                  |
| Privacy policy        | `https://mydevstudio.vercel.app/auth/privacy`                      |
| Terms of service      | `https://mydevstudio.vercel.app/auth/terms`                        |
| User support email    | The maintainer's monitored support email shown on the policy pages |

Use the actual canonical deployment domain if it differs. Deploy the pages through the normal reviewed process before registering these links. Confirm they load while signed out. The homepage footer and login page link to the same public policies. The policy pages describe the platform's practices; they are separate from legal sections users add to their own PageForge sites.

Configure the corresponding authorized domains and follow Google's branding verification requirements for the app's audience and publishing status. Use MyDevStudio's own branding and policies. If an unrelated name appears, check the selected Google Cloud project and the OAuth client registered with Supabase.

Basic login requests identity only. Google provides name, profile picture and email for account identification. Additional Google profile import and Calendar/Tasks connections retain their separate permission steps. No page-creation or import flow is changed by the policy links. Previously authorized users may not see Google's consent screen again; the app retains the account picker and does not force repeated consent. To verify first consent, use a disposable Google account or revoke only that test account's connection at [Google Account connections](https://myaccount.google.com/connections), then sign in again.

See [Google's OAuth branding documentation](https://support.google.com/cloud/answer/15549049) and the [manual policy and consent guide](../testing/manual-testing.md#auth-policies). Live Google branding configuration and provider verification must be recorded separately from local UI tests.

## Workspaces and the original site owner

Every confirmed user receives a separate private CV automatically. Complete [the multiuser migrations](multiuser-cvs.md) first. Only the original site portfolio needs the manual owner assignment described there; new users never claim it through sign in.

The app uses the public Supabase URL and publishable or anon key. Optionally set `GOOGLE_AUTH_ORIGIN` to restrict the sign-in action to one application origin. Leave it empty to use the verified origin of the login request.

## Verify after deployment

Sign in with two Google accounts and confirm each reaches its own `/{username}/edit` workspace through `/studio`, can save its own CV and remains signed in after a reload. Each must be unable to edit the other account’s profile or moderate site reviews. Verify cancellation, email/password fallback and sign out. Automated tests cover the route flow and authorization rejection, but cannot replace a real provider round trip after credentials are configured.

References: [Supabase Google OAuth](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) and [redirect URL configuration](https://supabase.com/docs/guides/auth/redirect-urls).

## Local testing without Google OAuth

The MyDevStudio login page can show **Continue as local test user** when the app is running in development against **local Supabase**. This signs in through Supabase's normal email/password flow and still runs the standard confirmed-user workspace provisioning and ownership checks. It does not forge a session or make any existing portfolio accessible.

1. Start the full local stack with `pnpm supabase:start:full` and run the local database migrations required by MyDevStudio. If the stack is already running with the default services, stop it first with `pnpm supabase:stop`.
2. In the local Supabase Studio Auth users screen (usually `http://127.0.0.1:54323`), create a **confirmed**, disposable test user with an email address and password.
3. Run `pnpm dev:setup --supabase` from the repository root to create `apps/my-dev-studio/.env.development.local` with the local public key. Existing files are preserved; edit them manually when necessary. Set:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<local anon/publishable key from pnpm supabase:status>
   LOCAL_TEST_LOGIN=true
   LOCAL_TEST_EMAIL=<confirmed local test user's email>
   LOCAL_TEST_PASSWORD=<test user's password>
   ```

4. Restart with `pnpm dev:studio` to bind to `127.0.0.1`, navigate to `http://localhost:3001/login`, and select **Continue as local test user**. It opens the normal studio with a disposable local user's workspace.
5. Sign out normally when finished. Disable the shortcut by changing `LOCAL_TEST_LOGIN=false` or stopping the local Supabase stack.

Never expose or forward the development port when the shortcut is enabled. The origin check protects browser requests. The loopback listener restricts network access. The shortcut is unavailable in production/test builds, when Supabase points to a hosted or non-loopback URL, or when the request is not from an exact same-origin loopback HTTP origin. It has no service-role dependency. Never add these credentials to Vercel, commit them, or copy a real user's credentials into this local-only setup. If you want to test the full real OAuth flow, continue using **Continue with Google**.
