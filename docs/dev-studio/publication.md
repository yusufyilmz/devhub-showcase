# Portfolio publication

## When to read

Read this before changing how a portfolio is saved, published, scheduled, shared or restored. For click-by-click checks, use [publication](../testing/manual-testing.md#publication), [revision history](../testing/manual-testing.md#revision-history), [field controls](../testing/manual-testing.md#output-fields), [username redirects](../testing/manual-testing.md#username-redirects), [scheduled publication](../testing/manual-testing.md#scheduled-publication) and [password access](../testing/manual-testing.md#password-access).

## Drafts and published snapshots

Saving updates only the private profile document. Publishing is a separate action on a saved revision. It copies the permitted fields into two public snapshots, one for the website and one for the CV, in a single transaction. Public pages, discovery, visitor chat and the public CV read those snapshots. Anonymous users cannot read the profile document.

The owner or current manager reviews both outputs before confirming. Publishing rejects unsaved drafts, stale revisions and callers who do not control the profile. The server takes the profile from the signed-in workspace. Clients cannot choose another profile or submit a document to publish.

Withdrawal removes both snapshots. Private saved work and private CV downloads stay available. Copies that visitors already downloaded cannot be recalled.

The editor uses Server Actions in [actions.ts](../../apps/devstudio/src/app/(studio)/[username]/edit/actions.ts): `loadPublicationAction` and `changePublicationAction`. Storage failures never fall back to another person's profile.

## Revision history

Each profile keeps at most 20 saved revisions. Revisions older than 90 days are hidden and are deleted on the next profile write. A database trigger creates and prunes them, and clients can only read. Access follows the current owner or manager, not the person who made the revision.

`listProfileHistoryAction` lists revisions and `readProfileRevisionAction` reads one. Missing, expired or incompatible revisions return an error and leave the draft unchanged. Restoring changes only the local draft. If the draft or saved revision changes after inspection, restore is blocked until the owner inspects again.

## Field visibility

Website and CV contact settings are independent. Hiding a field on one does not hide it on the other. Published output leaves out excluded fields, hidden or unselected records, private projects, birthdate and private CV URLs.

These settings do not scan text or images. Contact details written into prose or media need a separate review.

## Usernames and redirects

A published username becomes a retained alias when the portfolio publishes under a new name or is withdrawn. Names used only in drafts do not create aliases.

- An alias belongs to its portfolio through withdrawal and ownership transfer. Deleting the profile or account removes it.
- Another portfolio cannot claim an active username or a retained alias. The original portfolio can reuse its own.
- Every alias resolves straight to the current published username, so repeated renames do not form redirect chains. Withdrawn portfolios expose no destination.
- Page, CV, icon and share-image redirects keep their suffix. CV redirects disable caching.

## Public, unlisted and password access

| Mode | Who can open it | Discovery |
| --- | --- | --- |
| Public | Anyone | Listed in the sitemap |
| Unlisted | Anyone with the link | Left out of the sitemap, with `noindex` and `nofollow` |
| Password | Visitors who enter the password | Locked pages, CVs and generated images reveal no content |

Changing the mode takes effect only after publishing. Unlisted is not private.

Passwords have 12–128 characters and are stored as a hash. `unlockPortfolioAction` limits attempts and sets an HttpOnly cookie for one hour. Republishing revokes existing visitor access. Withdrawal and transfer remove the password. Password portfolios support immediate publication only, without scheduling or visitor chat. An external image URL stays reachable at its source.

## Scheduled publication

Scheduling freezes both outputs from the reviewed revision. Later edits do not change the job. The run time must be between one minute and one year ahead.

Publishing now, withdrawing, transferring or replacing the schedule cancels a pending job. At run time the worker checks access again and publishes both outputs together, or marks the job failed. Finished schedules are removed after 90 days.

New schedules need the server-only `CRON_SECRET`, with at least 32 characters, and `SUPABASE_SERVICE_ROLE_KEY`. See [worker configuration](../testing/manual-testing.md#scheduled-publication) and the [2026-11-04 production rollout record](../evidence/2026-11-04-publication-rollout.md).
