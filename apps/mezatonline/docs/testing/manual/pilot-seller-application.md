# Pilot seller applications

Apply the seller application migration to the local Supabase stack. Use verified test accounts from the [pilot sign-in checklist](pilot-sign-in.md).

1. Sign in, open **Profile**, then **Seller application**. Submit an individual application with a seller name and city. Confirm **Pending review** appears and persists after reload.
2. Repeat with a business applicant. Check that the registered business name is required and shown on the submitted application.
3. Use a separate account to confirm it sees its own application or an empty form. `pnpm --filter mezatonline test:db` checks that an applicant cannot see another row, impersonate another user, or write a verification decision.
4. Use a reviewer test account and the [seller review checklist](pilot-roles.md) to verify or decline the fixture. Reload as the applicant and confirm the status changes.

The intake form records basic seller details and displays the review decision. Private verification documents and the broader moderation dashboard are separate moderation work.
