# Mezatonline — Hosted Supabase migration reconciliation and staged rollout plan (MT-055)

**Status:** Operator preflight and verification plan only. **Hosted migration history has NOT been inspected or repaired. Do not run against production or a shared hosted project without explicit environment approval.** See [Notion MT-055](https://app.notion.com/p/42131f7bdb56812ba495ccdcf125e677), [unified member rollout](../project/10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md), [incident playbook](auction-incident-response.md), and [MVP gates](../project/12-MVP-ACCEPTANCE-MATRIX.md).

## Scope and safety invariant

The canonical source for desired database evolution is the **committed migration chain**, not a manually edited hosted database. Current hosted state is unknown. Never blindly `db push`, `migration repair`, `db reset` or modify the migration-history table to make local and hosted lists appear aligned. Never delete historical migrations just to quiet drift. Do not run a production migration without an independent approval and verified backup/rollback procedure.

## Inventory worksheet

| Item | Local/committed evidence | Hosted staging evidence | Reviewer decision |
| --- | --- | --- | --- |
| Checkout commit, branch and migration list/checksums | Record `git rev-parse HEAD`; ordered `apps/mezatonline/supabase/migrations` filenames, hashes and dependencies | Record environment and Supabase project identifier privately | Compare versions and checksum drift |
| Installed extensions, exposed schemas, grants and DB roles | `apps/mezatonline/supabase/config.toml` and migrations | Read-only inventory under approved DB operator role | Verify least privilege / compatibility |
| Tables, column constraints and RLS | Generated schema from clean local `supabase db reset` (local only) | Read-only staged schema diff | Review any unexpected DDL/RLS bypass |
| Auth, Storage, policies, Realtime publications and triggers | Code/migration expectations | Approved staging snapshot | Confirm membership isolation and file privacy |
| Historical applied migrations and manual fixes | Git history and release notes | Hosted migration-history **read-only** export | Resolve missing/partial versions with reviewed plan |
| API, release and billing configuration | Vercel SHA and env variable _names_ only | Deployment SHA and non-secret config manifest | Never export values of secrets into docs |

## Safe sequence

1. **Prove clean local reproducibility.** Pin tool versions. Record repo SHA and migrations; follow the local preflight below against disposable local Mezatonline Supabase. Capture exact command, exit code and migration list.
2. **Read-only hosted comparison.** With explicitly authorized staging project, obtain history/schema/role/extension snapshots. Export metadata into restricted storage; keep secrets, personal records and direct credentials out of Git. List differences by `missing`, `unexpected`, `modified`, or `unknown`.
3. **Choose recovery by category.** Missing legitimate DDL: reviewed forward migration. Historical checksum mismatch: determine actual applied effects, never relabel blindly. Unexpected sensitive data: isolate and request privacy review. A partially failed migration: documented remediation and test on cloned scrubbed staging before retry.
4. **Backup and rollback drill.** Confirm an independently usable backup/snapshot and restore runbook. Rehearse forward recovery for committed transactions; assume dropping tables may cause permanent data loss. Treat database rollback, Vercel rollback and background job compatibility as separate procedures.
5. **Deploy to disposable isolated staging** only after explicit environment approval, with service-role secrets stored in deployment secret manager. Run migrations in reviewed order; capture release SHA, migration version, time and operator.
6. **Stage smoke and negative tests.** Auth session isolation, member/inventory ownership, seller evidence, RLS on bids/orders/outbox/notifications, concurrent bids, auto close, restricted items, private files, and ineligible user rejection. Rehearse retry, idempotency and scheduler recovery.
7. **Go/no-go record.** No pilot invitations until results and coverage are linked. No real-money operations until separate provider/legal/financial approvals.

## Evidence manifest for each staging rehearsal

| Field | Required content |
| --- | --- |
| Build and schema | Git commit, environment identifier, ordered migration versions, Vercel deploy reference |
| Data safety | Backup identifier, restore proof and privacy-safe dataset description |
| Tests | Commands, logs with secrets removed, DB/RLS result counts, Playwright smoke path and any failures |
| Security | Confirm no service-role leakage, no cross-account reads/writes, signed private storage expiry |
| Operations | Successful close/retry/recovery drill, incident responder and alert destination |
| Decision | Date/time UTC, reviewer, residual risk, follow-ups, explicit go/no-go |

A document or a green local test **cannot** be used as evidence that the hosted environment is migrated or safe. This task remains open until the relevant environment has genuinely passed checks.

## Recorded hosted observation

On 2026-11-23 the linked `mezatonline-dev` project was reported to contain only the first three pilot migrations:

1. `20261121125753_auction_pilot.sql`
2. `20261121125918_auction_closing_schedule.sql`
3. `20261121130521_pilot_buyer_access.sql`

That note is the only hosted history on record. This change did not connect to a hosted project and did not run `db push`, `migration repair`, `db reset`, or any write against a remote database.

Local Postgres is 17. The API exposes `public` and `graphql_public`. Seeds live in `apps/mezatonline/supabase/seed.sql` and are for the local pilot, not for a hosted replay of real members.

## Local preflight

```sh
pnpm --filter mezatonline test:unit tests/migrations/migration-chain.test.mjs
```

The check reads `apps/mezatonline/supabase/migrations`. It fails when a filename is not `YYYYMMDDHHMMSS_snake_name.sql`, when a version repeats, or when the sorted names are not strictly increasing. It also fails if the chain no longer starts with the three files named above.

From the workspace root, reset only a disposable local Mezatonline stack:

```sh
pnpm mezatonline:db:start
pnpm --filter mezatonline exec supabase db reset --local
pnpm --filter mezatonline test:db
```

`db reset` deletes the local database. Do not point it at a hosted URL.

## Rollback and forward recovery

This procedure has not been rehearsed on a hosted project.

1. Before any approved staging migrate, take a backup and record its identifier outside Git.
2. Apply only the missing forward files, in filename order, on that approved staging project.
3. If a migration stops partway, stop. Repair with a new migration after the applied effect is understood. Do not edit a file staging has already recorded.
4. Restore the backup to return the database. Roll the Vercel deployment back separately. Do not `db reset` a hosted project.

## Go / no-go

Leave these unchecked until the named evidence exists.

- [ ] Approved staging project identified, with a backup id
- [ ] Missing migrations applied in order on that project only
- [ ] Local `pnpm --filter mezatonline test:db` results recorded
- [ ] Cross-account RLS, Auth, Storage and Realtime smoke results recorded against staging
- [ ] Restore rehearsal recorded
- [ ] Vercel preview SHA, public env names and schema version written in the evidence manifest
- [ ] Explicit go or no-go from the operator who may approve a later production migrate
