# App deployments and CI

## When to read

Use this guide to verify Mezatonline in DevHub Showcase and prepare a hosted release. See the [workspace deployment guide](../../../docs/deployments.md) for CI and the current Studio deployment.

## What runs in CI

The [workspace CI](../../../.github/workflows/ci.yml) covers Mezatonline through the Turbo unit and build tasks. The checked-in workflow deploys MyDevStudio. Mezatonline's database and browser suites run through the app commands in [testing](testing.md).

## Local verification

From the repository root:

```sh
pnpm check
pnpm turbo build --filter=mezatonline
pnpm mezatonline:db:start
pnpm --filter mezatonline test:db
```

## Hosting configuration

Set the app root to `apps/mezatonline` and use the repository's Node and pnpm versions and frozen lockfile. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for the intended Supabase environment. Keep service-role and test admin credentials server-side. Preview and production should point to separate Supabase projects.

## Migrations and release checks

Apply the reviewed `apps/mezatonline/supabase/migrations` in the intended environment before releasing app code that depends on a new RPC or schema. Follow the [Supabase staging rollout](ops/supabase-staging-rollout.md) for comparison, backup and staging smoke checks. Verify hosted Auth redirects, pilot sign-in and the auction panel after a release. Record the deployment URL and actual verification evidence.

## First production deployment

The following records the standalone checkout's release.

- GitHub Actions passed the quality gate, production build, and Supabase database acceptance suite for [PR #3](https://github.com/yusufyilmz/mezatonline/pull/3). See [CI run 11](https://github.com/yusufyilmz/mezatonline/actions/runs/44957600978).
- The project owner confirmed that the first [Vercel production deployment](https://vercel.com/yusufyilmzs-projects/mezatonline/8b6X9HxjLkVxLvpxUZxfK8JqRxxd) from `main` succeeded. The release record left hosted pilot sign-in and auction smoke testing pending.
