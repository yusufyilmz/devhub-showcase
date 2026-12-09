# Pilot sign-in and email verification

Keep public sign-ups disabled for the pilot and enable email confirmations in the Supabase project. Existing users with a verified email and password can continue using the email form. Add pilot permissions through trusted Supabase administration. An authenticated session alone does not grant bidding access.

## Project setup

1. Set the Supabase Auth Site URL to the app origin, without a trailing slash. Apply the [invitation template](../../../supabase/templates/invite.html) in Supabase Auth. The local stack reads it from `supabase/config.toml`.
2. For Google, enable the provider in Supabase with the OAuth client ID and secret. Register the **Supabase** `/auth/v1/callback` URL in Google, and allow both **app** callbacks, `/en/auth/callback` and `/tr/auth/callback`, in Supabase Redirect URLs. Use exact URLs for each app origin. See [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-login/auth-google).
3. Set the server environment variable `MEZATONLINE_AUTH_ORIGIN` to that app origin to show the Google button. For local checks, use the same loopback host in the browser, app origin, callback allowlist, and Supabase Site URL.

## Manual checks

1. Invite a test account from Supabase Auth. Open the invite email, follow the confirmation link, and confirm the browser returns to the auction with an active session. Reopening the used link should show the sign-in error.
2. Sign out. Sign in with a verified pilot account and its password. Confirm the selected lot is preserved and that reloading preserves the session. Check that an unconfirmed account is prompted to confirm its email.
3. Using an existing account with a matching verified Google email, start from the Turkish sign-in screen with a selected lot. Complete Google sign-in and confirm the same locale and lot are restored. Cancel a second attempt and check that the localized error page offers another attempt.
4. On a phone-width window, confirm the form is a single column and the editorial panel is not required to sign in. At desktop width, confirm the form stays in a readable column beside the panel. The page should say that public registration is not offered and that signing in does not by itself grant bidding permission. An unconfirmed email and a failed callback should stay readable without moving the email and password fields.
