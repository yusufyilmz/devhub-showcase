# repo-workflow in this repository

Follow [Start locally](../../../../README.md#start-locally). The README also lists the [database](../../../../README.md#local-database-commands) and [everyday](../../../../README.md#everyday-commands) commands. These are easy to miss:

- `pnpm start` runs `pnpm --filter devstudio start` to serve the built app.
- `pnpm --filter storybook-app storybook:kill` stops Storybook on port 6006 and `storybook:clean` deletes its optimizer cache.

Checks:

- [Verification gates](../../../../AGENTS.md#verification-gates), [focused runs](../../../../docs/testing.md#focused-runs) and [standard checks](../../../../docs/testing.md#standard-checks).
- `pnpm lint` during implementation, `pnpm verify` before a PR, `pnpm test:cli` too after devtools or root config changes, and `pnpm test` with `pnpm typecheck` if the affected selection looks incomplete.
- After changing exports or catalog inputs, run `pnpm generate:catalogs` and `pnpm check:catalogs`.
- Hosted jobs are in [CI](../../../../.github/workflows/ci.yml). [Diagnose failures](../../../../docs/testing.md#diagnose-failures) covers browser ports and reports.
