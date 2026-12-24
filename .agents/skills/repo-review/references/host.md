# repo-review in this repository

- Without a checkout, open files under <https://github.com/yusufyilmz/mystudio/blob/main/>.
- **PageForge pass:** a schema change also updates the SQL document check, `save_site_page` and the renderer. Migrations redefine these functions, so compare with the newest one.
- Public reads use the published snapshot, not the draft.
- External dependencies use `catalog:` and internal ones `workspace:*`.
- Interface copy exists in `en` and `tr`. Changed features update `docs/testing/manual-testing.md`.
- Run one test file with `pnpm exec vitest run --project <workspace-name> <file>`.
