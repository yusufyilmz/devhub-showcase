# Pilot administration and moderation

Verified accounts can manage their own profiles and seller applications. Trusted Auth administration assigns staff roles through `app_metadata.mezatonline_role`. Use fixture accounts on local Supabase when checking these permissions.

| Account   | Review seller applications | Role administration scope |
| --------- | -------------------------- | ------------------------- |
| Member    | Denied                     | Denied                    |
| Moderator | Allowed                    | Denied                    |
| Admin     | Allowed                    | Allowed                   |

Role assignment itself remains an operator action in Supabase Auth. The app exposes the administrator scope for future role management flows. Postgres evaluates the current trusted role on each authorized operation, so removing a role takes effect without waiting for the session token to refresh.

1. With a `moderator` or `admin` fixture, sign in and open **Seller review** from **Profile**. Verify or decline a different account's pending application. Confirm that it leaves the review queue and the applicant can see the decision.
2. Open the same URL as a member. Confirm the review page is unavailable and no applicant details are returned.
3. Remove the moderator role while the moderator is signed in and reload the review page. Confirm access is revoked. `pnpm --filter mezatonline test:db` checks trusted metadata, reviewer scopes, revocation, and one-time status changes in Postgres.
