# Pilot profiles and activity visibility

Apply the profile migration to the local Supabase stack before opening the app. Use two verified test accounts from the [pilot sign-in checklist](pilot-sign-in.md).

1. Sign in and open **Profile**. Both activity visibility options are initially off. Set a username, city, bio, and optional HTTPS avatar URL, then save.
2. Reload the page and confirm the saved fields. Turn on followed-collection visibility and save again. Confirm purchases remain private by default.
3. Sign in with the second account and open **Profile**. Confirm it shows that account's profile. Attempt to save the username used by the first account and check the duplicate-username message.
4. Sign out and open the profile URL. Confirm the app returns to sign-in. `pnpm --filter mezatonline test:db` also checks that anonymous requests and other accounts cannot read or update a profile through Postgres.

The visibility selections are stored for future public activity views. Profile rows remain owner-only.
