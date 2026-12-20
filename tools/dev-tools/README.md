# Repository CLI

The CLI uses Node 26 and has no workspace dependencies. Run the examples from the repository root with dependencies installed. The `pnpm` commands below are scripts in the host project's `package.json`.

To find code or documentation, start with `pnpm --silent lookup "Button"`. To reuse the CLI elsewhere, see [Use in another repository](#use-in-another-repository).

## Folder guide

| Folder | What belongs here | Where to start |
| --- | --- | --- |
| [agents/](agents/) | Builds the root agent guide from project files and optional project rules. | [Agent instructions](#agent-instructions) |
| [catalog/](catalog/) | Generates package catalogs from manifests, public exports and package guidance. | [Generate or check catalogs](#generate-catalogs-for-every-workspace-package) |
| [checks/](checks/) | Runs host checks, collects health reports and coordinates verification. | [Checks and verification](#checks-and-verification) |
| [ci/](ci/) | Turns Playwright results into Markdown summaries and HTML screenshot reports. | [CI reports](#ci-reports) |
| [claude/](claude/) | Optional Claude Code hook that shortens long verification output and saves the full log. | [Claude Code hook](#claude-code-hook) |
| [clean/](clean/) | Removes generated artifacts. | [Maintenance scripts](#maintenance-scripts) |
| [figma-diff/](figma-diff/) | Compares versioned Figma masters and finds their React owners. | [Figma release comparison](#figma-release-comparison) |
| [health/](health/) | Shared source scans and maintenance reports. | [Checks and verification](#checks-and-verification) |
| [kebab-folders/](kebab-folders/) | Renames folders to kebab-case and updates references. | [Maintenance scripts](#maintenance-scripts) |
| [generators/](generators/) | Defines Turbo generators for new packages and React components. | [Generators](#generators) |
| [links/](links/) | Discovers Markdown and MDX files, checks links and anchors, and repairs unambiguous local links. | [Markdown links](#markdown-links) |
| [lookup/](lookup/) | Searches repository files and returns matching records in one JSON response. | [Repository lookup](#token-bounded-repository-lookup) |
| [pack/](pack/) | Copies bundled templates and config into `dist/` during `pnpm pack`. | [Maintenance scripts](#maintenance-scripts) |
| [pr/](pr/) | Prepares, verifies, commits and pushes changes for a pull request. | [Pull requests](#pull-requests) |
| [setup/](setup/) | Sets up the workspace and local development. | [Maintenance scripts](#maintenance-scripts) |
| [shared/](shared/) | Provides project discovery, settings, logging and common error handling. | [Shared helpers](#shared-helpers) |
| [skills/](skills/) | Creates, validates and audits skills and manages editor links. | [Skills and checks](#skills-and-checks) |
| [sync-ui-models/](sync-ui-models/) | Refreshes or checks generated UI model copies. | [Maintenance scripts](#maintenance-scripts) |
| [storybook/](storybook/) | Derives story titles from paths and applies project naming rules. | [Storybook titles](#storybook-titles) |
| [typegen/](typegen/) | Generates database types from the local Supabase database. | [Maintenance scripts](#maintenance-scripts) |
| [yaml/](yaml/) | Parses YAML configuration and frontmatter with a shared schema. | [YAML loader](yaml/load-yaml.ts) |

The [package manifest](package.json) lists public imports. The generated [catalog](CATALOG.md) lists exported symbols, scripts and dependencies. Set `hostManifest` in [repo-cli.json](../../repo-cli.json) to resolve optional CV and UI registry dependencies from the host application.

The other directories are generated locally. `dist/` contains compiled JavaScript, type declarations and copied templates. `node_modules/` contains installed dependencies, and `.turbo/` holds local task files and logs.

## Agent instructions

Run these commands at the project root. Add `--root <directory>` to target another project.

| Command | Result |
| --- | --- |
| `pnpm --silent agents --dry-run` | Print the proposed `AGENTS.md` without writing. |
| `pnpm agents` | Create or refresh the guide. An unchanged file keeps its timestamp. |
| `pnpm check:agents` | Check the guide without writing. Exit code 1 means missing or stale output. Exit code 2 means invalid input or a protected file. |

The generator reads the root manifest, Node version files, lockfiles, pnpm or package.json workspaces, and the root README. It links workspace manifests, scoped instructions and READMEs. It reads local skill and agent descriptions under `.agents/` and indexes Markdown under `docs/`. A nested README represents its directory. Give a topic a `When to read` heading followed by a short paragraph to explain when to open it. The generator never runs package scripts.

The [agent template](agents/templates/template.hbs) defines the ten sections for every project. It groups workspace manifests in a folder tree with links to each scoped instruction file and README. A `docs/conventions.md` file provides the conventions link. A commits or pull requests heading in that file also supplies the PR link.

Keep project-specific instructions in [`.agents/rules.yaml`](../../.agents/rules.yaml). Its text fields accept Markdown relative to the project root. Use `skillRoutes` to map a task to one or more skill folder names in reading order. Other discovered skills use their descriptions as the task. An unknown skill stops generation before writing.

```yaml
constraints: |-
  Preserve existing user changes.
skillRoutes:
  Review a pull request: [ code-review ]
```

Customize daily commands in [project settings](#project-settings). Each selected script must exist. For an existing hand-written guide, move its rules into `.agents/rules.yaml`, review the preview, then run `pnpm agents --adopt` once. The generator preserves trailing tool instructions from the first `<!-- BEGIN:… -->` marker. On later runs it keeps everything after `<!-- END:generated-agents -->`.

`pnpm pr:prepare` refreshes the guide. The commit hook checks the staged version without regenerating it. `pnpm check:docs` also checks the guide.

## Token-bounded repository lookup

```sh
pnpm --silent lookup Button
pnpm --silent lookup "submit form" --limit 3 --max-tokens 1500
pnpm --silent lookup Button --package @example/widgets
pnpm --silent lookup Button --cursor '<cursor>'
pnpm --silent lookup '<id>'
```

Lookup reads public package entries, catalogs, root and package READMEs, nested Markdown guides under each `docs/` directory, skill folders, design guides and inventories. Use `--package` to select one package’s guides, exports and design records. Lookup reads CSV and JSON inventories under `docs/figma/` and `docs/designs/` at the project root and in each workspace. It can also read a supplied `.ai/manifest.json` bundle. It does not import the target project's modules or contact a model.

Each search writes one JSON document to stdout. Diagnostics go to stderr. Read `sources` for match counts across symbols, catalogs, capabilities, docs, skills, design and Figma. Missing optional sources have zero matches. Each entry in `results` has an ID, an artifact path and the sources that matched it. A catalog entry can also be a capability, so the counts can overlap.

Use the exact case of an export for symbol matches. Text searches require every word. Check all owners when `status` is `ambiguous`. Pass a result or locator ID as the query for a complete record, including design constraints. After editing a source, repeat the search to refresh IDs and cursors.

For symbols, `usage` summarizes imports, stories, Figma Code Connect files, catalogs and possible gaps. Query the symbol ID to see importer paths, available props, story names, Figma links and references in docs, skills and tests. Lookup skips usage for names shorter than three characters or searches matching more than 20 symbols.

The default page has up to 14 matches and 4000 tokens measured with `cl100k_base`. If `hasMore` is true, continue with the same query and filters plus `--cursor`. Optional filters are `--package` and `--audience UI|SERVER|SHARED`. Use `--root <path>` to target a different repository.

Exit codes are 0 for matches, 1 for command syntax, 2 for invalid inputs or artifacts, 3 for no match and 4 for insufficient budget. A tiny budget can leave stdout empty.

## Figma release comparison

Run `pnpm figma:diff` to review changes before a [Figma UI handoff](../../DESIGN.md#figma-ui-handoff). The [family register](../../packages/ui/docs/figma/ui-migration-register.csv) still maps master IDs to source files, stories, tests and Code Connect templates after migration. The comparison ignores migration status. It writes only to the terminal. A completed comparison exits 0 even when it finds changes. Errors exit nonzero without a partial report.

Use a personal access token in the shell variable `FIGMA_ACCESS_TOKEN` with `file_content:read`. Automatic version selection also requires `file_versions:read`. Keep credentials and exported designs outside Git. The CLI never loads application environment files.

```sh
pnpm figma:diff
pnpm figma:diff --node 118:1103
pnpm --silent figma:diff --from 2434742555191128593 --to 2434856679970465643 --node 118:1103 --json
pnpm figma:diff --from /tmp/before.json --to /tmp/after.json
```

- **Select versions.** By default the command looks through up to five [history pages](https://developers.figma.com/docs/rest-api/version-history-endpoints/) for two distinct versions labeled `Components published`. Check the reported pair in version history. For custom labels, a different baseline or unavailable history, pass both IDs or quoted Figma version links, older first. An ordinary file link lacks a version ID.
- **Select scope.** The [project settings](../../repo-cli.json) specify the design URL in `figma.fileUrl`, six component page IDs in `figma.pages` and the CSV path in `figma.register`. Use the base design link without query parameters or a fragment. Each page needs one [file nodes request](https://developers.figma.com/docs/rest-api/file-endpoints/#get-file-nodes) per version. Use `--node` for one page or master present in both versions. Compare its parent page for an added or removed master.
- **Work offline.** Supply two full-depth REST file nodes responses as local `.json` files with string `version` and matching `nodes` keys. Use the same file and geometry settings for both. The online command uses `geometry=paths`. Offline mode compares the roots in the responses unless you specify `--node`. It needs no credentials.
- **Read the report.** Each changed family links to its master and lists registered source files, stories, tests, CSS and Code Connect templates when available. `--json` adds layer IDs, field names and small before/after values for measurements, paints, effects and bindings. Inspect the linked version for text, prototype destinations and large values. Missing mappings require an ownership check.

The comparison ignores movement on the canvas, order within a component set and frames outside masters. It detects differences between file snapshots, which can include unpublished work. It cannot certify which assets shipped, historical variable values, runtime behavior or visual parity. Confirm those separately using the [design library checks](../../packages/ui/tools/design-library.md).

## Use in another repository

From the target project, run `node /path/to/tools/dev-tools/cli.ts agents --dry-run` or `node /path/to/tools/dev-tools/cli.ts lookup Button` with dependencies installed at the tool location. To use an archive, run `pnpm pack` inside the CLI directory. Install the resulting tarball as a development dependency in the target project and add the scripts you need to its package manifest.

```json
{
  "scripts": {
    "agents": "cli-agents",
    "check:agents": "dev-tools check-agents",
    "check:unused:docs": "dev-tools check-unused --docs",
    "lookup": "cli-lookup"
  }
}
```

The archive includes JavaScript and type declarations for every public helper. For catalog generation from an installed archive, run `pnpm exec dev-tools catalogs` in the host project. Add `--check` to verify existing catalogs.

Use `pnpm exec dev-tools --help` to see which commands are installed. Host projects supply their own tools such as Turbo, Biome, Knip and Vitest. Install the ones needed by the commands you use.

| Task | Executable | Root shortcut |
| --- | --- | --- |
| Search the repository | `dev-tools lookup Button` | `pnpm lookup Button` |
| Compare Figma components | `dev-tools figma-diff` | `pnpm figma:diff` |
| Preview the agent guide | `dev-tools agents --dry-run` | `pnpm agents --dry-run` |
| Generate catalogs | `dev-tools catalogs` or `dev-tools catalogs --ui` | `pnpm generate:catalogs` or `pnpm generate:ui-catalog` |
| Manage skills or stories | `dev-tools skills` or `dev-tools storybook` | `pnpm skills` or `pnpm storybook:tools` |
| Preview folder renames | `dev-tools kebab-folders src --dry-run` | `pnpm kebab-folders src --dry-run` |
| Check UI model copies | `dev-tools sync-ui-models --check` | `pnpm sync-ui-models --check` |
| Preview cleanup | `dev-tools clean --all --dry-run` | `pnpm clean:all --dry-run` |
| Set up local development | `dev-tools setup --development` | `pnpm dev:setup` |
| Generate database types | `dev-tools typegen` | `pnpm supabase:typegen` |
| Preview the push checks | `dev-tools prepush test typecheck --dry-run` | `pnpm prepush --dry-run` |

## Project settings

The agent guide, check runner, generators, Storybook title rewriter, export checks and health reports accept optional settings in `repo-cli.json` at the project root. Lookup needs no settings. Configure only the tools you use.

```json
{
  "agents": { "commands": { "dev": "Start the application", "test": "Run tests" } },
  "generators": { "scope": "@example", "componentDirectory": "src/components" },
  "storybook": { "directory": "docs", "roots": { "widgets": "Components" } },
  "exports": { "@example/widgets": ["./src/index.ts", "./src/public/"] },
  "health": { "buildDirectory": ".next", "schemas": ["src/env.ts"], "examples": [".env.example"] }
}
```

Set `health.externalClasses` to class prefixes that other libraries add at runtime, such as `["rdp-"]`. The unused CSS check skips them. List unused names you want to keep in `health.keptCss`, such as `[".site-header", "--clr-*"]`. A trailing `*` keeps every name with that start.

Use `checks` to map command names to nested scripts. For example, `{"checks":{"secrets":"check:secrets:worktree"}}` makes `pnpm checks secrets` run the worktree scan. See [settings.ts](shared/settings.ts) for the available fields.

## Checks and verification

The package `@shared/dev-tools` provides the `dev-tools` executable. Run `pnpm exec dev-tools --help` to list its commands. The host can register shortcuts such as `pnpm check:boundaries` in its own manifest. Run `pnpm checks --help` to see the host's shortcuts.

```sh
pnpm exec dev-tools check-boundaries
pnpm exec dev-tools check-unused
pnpm exec dev-tools check-unused --files
pnpm exec dev-tools check-unused --docs
pnpm exec dev-tools check-unused --files --docs
pnpm exec dev-tools check-unused --help
```

| Command | Default | Options |
| --- | --- | --- |
| `check-unused` | Run Knip, check inbound Markdown links and scan CSS usage | Combine `--files`, `--docs`, `--css`, `--code`, `--deps` and `--namespaces` to select checks. Use `raw` for Knip alone. |
| `check-size` | Check source files and client assets | Limit the check to `--files` or `--bundle`. |
| `check-lint` | Run the host linter | Choose `--format`, `--assist`, `--packages` or `--strict`. Add `--biome` to restrict strict mode to Biome. |
| `check-catalogs` | Check all generated catalogs | Use `--ui` or `--package <name>` to select a package. |

These commands run through Turbo. Hosts with matching tasks can use `pnpm exec dev-tools check`, `verify`, `verify --full` or `health`.

| Command | Group in [turbo.json](../../turbo.json) | Behavior |
| --- | --- | --- |
| `pnpm check` | `//#check:tasks` | Run the pre-commit checks plus Biome and Markdownlint on the staged snapshot without writing fixes. |
| `pnpm check:precommit` | `//#check:precommit:tasks` | Check affected skills, catalogs, agent instructions and staged secrets in parallel. The commit hook runs this group after `pnpm lint:staged` applies fixes. |
| `pnpm verify` | `//#verify:tasks` | Run static checks, the vulnerability audit and the staged secret scan, then `typecheck:affected` and `test:affected`. |
| `pnpm verify:full` | `//#verify:full:tasks` then `//#audit:quality:tasks` | Run the same initial checks, all typechecks and tests, production and Storybook builds, then maintenance audits. Each stage requires the previous one to pass. |
| `pnpm health` | `//#health:tasks` | Run maintenance checks and write `reports/health/latest.md` and `latest.json`. Findings are advisory. Incomplete results fail the command. |
| `pnpm quality:audit` | `//#audit:quality:tasks` | Run the full audit including package lint. The `pnpm audit:quality` alias still works. |
| `pnpm check:health --pr` | `//#health:pr:tasks` | Report the health checks outside the quality audit and CI. |
| `pnpm quality:audit --pr` | `//#quality:pr:tasks` | Report duplication and dependency checks once. CI handles package lint. |

Append `--list` to any of these commands to preview its tasks. `pnpm check:health` remains an alias. For a full local static and type check, run `pnpm check:project`.

### Add or remove a check

1. Add a flag to an existing category or create `checks/check-<name>.ts` with Commander. The [executable](cli.ts) discovers `check-<name>.ts` files automatically. Keep tests beside the command and put tool settings in [tools/configs/](../configs/) and resolve them with `configFile()` from [shared/configs.ts](shared/configs.ts), as the [imports command](checks/check-imports.ts) does. The [packaging script](pack/pack-templates.ts) copies tools/configs into `dist/configs`.
2. Add a script such as `"check:unused:files": "dev-tools check-unused --files"` in the host [package.json](../../package.json). The [dispatcher](checks/cli.ts) discovers these commands. Keep root scripts for options or variants that should appear as distinct tasks.
3. Register `//#check:<name>` under `tasks` in [turbo.json](../../turbo.json). Set `cache` to `false` for live checks. Add the task ID to the appropriate `dependsOn` list. Remove it from that list to stop running it in the group. For both verification modes, add parallel checks to `//#verify:checks` so they finish before TypeScript.
4. Preview the group and run the standalone command. A health check can use [runHealthCheck](health/result.ts) to return details. One parent writes the report. Never include raw logs or secrets.

For staged guards, `staged.skipCatalogs` and `staged.skipAgents` in [repo-cli.json](../../repo-cli.json) list paths known to have no effect on each generator. Unknown paths, deletions and both sides of renames participate in selection. For maintenance, set `health.sources` and `health.accessibility` to select scan directories.

## CI reports

The [PR health workflow](../../.github/workflows/pr-health.yml) combines the two `--pr` summaries in one non-blocking comment for the checked commit. Each command writes counts and statuses to the GitHub step output and leaves the full local health report untouched.

Both commands consume existing Playwright JSON results. Replace the sample paths with the report and screenshot paths from your test run.

```sh
node tools/dev-tools/ci/playwright-summary.ts "Browser tests" results.json
node tools/dev-tools/ci/visual-report.ts results.json screenshots/ visual-report.html
```

[playwright-summary.ts](ci/playwright-summary.ts) prints Markdown and writes to the GitHub Actions summary and output files when configured. [visual-report.ts](ci/visual-report.ts) writes a self-contained HTML page for reviewing screenshots.

## Claude Code hook

[filter-hook.mjs](claude/filter-hook.mjs) recognizes supported foreground pnpm verification commands. [run-verification.sh](claude/run-verification.sh) saves their output in a temporary log, prints its path and preserves the command's exit code. For long output, it shows selected diagnostics and the end of the log. This integration is optional and lives in the source checkout.

## Generators

[generators/config.ts](generators/config.ts) registers two interactive Turbo generators. Both write files.

- `pnpm create-package` uses [templates/package/](generators/templates/package/) to create a manifest, TypeScript and tsdown configuration, an entry point and a README. Configure `packageDirectory`, `scope` and optionally `configScope` for shared build settings.
- `pnpm create-component` uses [templates/component/](generators/templates/component/) to create a React component in `componentDirectory` and append an export to its index.

## Storybook titles

Run `pnpm storybook:tools rewrite-titles --dry-run` to preview changes. The command derives titles from file paths and updates only the top-level story title or MDX metadata. It skips generated output and leaves nested props alone.

Storybook supports `workspaceDirs`, path `prefixes` (longest match first), exact `titles` and filenames to `exclude`.

## Markdown links

The root `pnpm check:links` script checks local files, images, reference definitions and heading anchors in Markdown and MDX. It already passes `--no-external`. To include external URLs, run `pnpm exec dev-tools check-links`.

`--fix` rewrites a missing local document link when exactly one document in the repository matches its path suffix. Replacements are root-relative, such as `/docs/guide.md`. Ambiguous matches, missing anchors, external URLs, and links whose target already exists are left unchanged. Changed files are copied to `.link-fix-backups/` before they are written. `--dry-run` previews those repairs and requires `--fix`.

Run the configured scripts from the repository root.

```sh
pnpm check:links
pnpm check:links --paths docs README.md
pnpm check:links --fix --dry-run
pnpm check:links --fix
```

With no `--paths`, it checks `docs` directories plus `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `AGENTS.md`, and `CLAUDE.md`, skipping dependency and build directories. Exit code 1 means a broken link was found.

Run `pnpm check:unused:docs` from the repository root to list Markdown and MDX files under any `docs/` directory that have no local link from another Markdown or MDX file. The check includes tracked and non-ignored untracked files. A directory link counts toward its `README.md`. Findings exit with code 1 and leave files untouched. Review references from code and external sources before removing any reported document.

## Skills and checks

Keep each skill in a real directory at `.agents/skills/<name>/SKILL.md`. The [checker](checks/check-skills.ts) runs offline on Node 26. The [authoring commands](skills/cli.ts) use the same validator and the existing [draft templates](skills/templates/).

| Command | Behavior |
| --- | --- |
| `pnpm check:skills` or `pnpm checks skills` | Run structural validation and the authoring tests once each through Turbo. |
| `pnpm check:skills:validate` | Check files without writing. Add `--root <directory>` for another checkout or a fixture. |
| `pnpm fix:skills --dry-run` | Preview YAML formatting. Omit `--dry-run` to apply verified changes to canonical entries only. |
| `pnpm audit:skills` | Add trigger, repetition, overlap and token estimates. Review suggested overlaps manually. |
| `pnpm check:skills:strict` | Run the audit and fail on warnings too. |
| `pnpm --silent report:skills` | Emit one versioned JSON object with scope, counts, per-entry estimates and sorted findings, including on validation failure. |

Exit status 0 means the selected checks passed. Errors and strict warnings exit 1. Audit and JSON modes reject writes. The fixer validates the whole proposed batch before replacing individual files atomically, then validates again. It preserves YAML values, comments, line endings, permissions and Markdown bodies. Review the diff before committing. It does not repair prose, rename skills or change links.

**Errors** include an empty inventory, incorrect entry casing, malformed YAML, duplicate names, invalid [Agent Skills fields](https://agentskills.io/specification), broken Markdown links, images or anchors, and invalid editor aliases. The folder and name must match and use 1–64 lowercase letters or digits separated by single hyphens. Provide a nonblank description up to 1,024 characters. Host extensions such as `disable-model-invocation` remain valid.

The [project policy](../../repo-cli.json) specifies required Claude and Codex links, optional Cursor links and confirmed retired packages. pnpm-managed dependency links are excluded. Write explicit script commands, such as `node scripts/check.mjs`, and literal template references such as `templates/item.md` after the word “Use”. Paths starting with `scripts/`, `templates/` or `assets/` are skill-relative. Use `.agents/skills/…` for a repository-relative path. Commands are inspected as text. Label examples clearly and complete unresolved authoring markers in active instructions.

**Warnings** cover entries above 500 lines, other documents above 800 lines and files above 65,536 bytes. Audits use the lookup tokenizer (`cl100k_base`) and warn above 5,000 body tokens. The sum of complete entry files estimates inventory size. Actual sessions load a subset. Shared trigger words and repeated paragraphs across skills and the root guide indicate possible overlap. The audit also flags ambiguous references and possibly outdated examples. Inspect the cited locations before changing instructions or consolidating skills.

```sh
pnpm skills scaffold my-skill --description "Check deployment inputs before a release." --dry-run
pnpm skills symlink --dry-run
pnpm skills validate --root . --fix --dry-run
```

Staged preparation checks changed skills and inbound references against the Git index after staged lint. Alias, policy and validator changes trigger full structural validation. Standalone PR preparation runs the full gate for relevant changes or an unknown base. `pr:new` delegates that gate to `verify:full`. Pre-push stays unchanged. CI uses the existing static task graph. See the [manual checks](../../docs/testing/manual-testing.md#skill-validation).

## Generate catalogs for every workspace package

The [catalog script](catalog/cli.ts) loads the UI registry renderer only for catalog templates with registry markers. Set `uiPackage` to the host UI package name.

```sh
pnpm generate:catalogs
pnpm check:catalogs
pnpm generate:catalogs --package @shared/ui
```

In another project without custom registry markers, run `pnpm exec dev-tools catalogs` from its root.

The [catalog template](catalog/templates/template.hbs) supplies the lookup instructions and the tables of public exports, scripts and dependencies for every package. Keep package-specific prose and component rows in `catalog.guide.md` beside the manifest. Use an H1 for the catalog title and optional YAML frontmatter such as `query: button` for the lookup example. See the [UI guide](../../packages/ui/catalog.guide.md). Host code can pass a registry renderer to `runCatalogCli` for custom markers.

Use `--root <path>` to select another project. Check mode exits 1 for stale catalogs and 2 for invalid configuration or arguments.

## Maintenance scripts

Use these entry points from the repository root. Preview cleanup before removing generated files.

| Script | What it does |
| --- | --- |
| [Export check](checks/check-exports.ts) | Checks package export keys, target files, wildcards and configured path restrictions. |
| [Skills check](checks/check-skills.ts) | Validates repository skills, including `--fix` and `--dry-run`. |
| [Catalogs](catalog/cli.ts) | Runs the generic catalog generator. Use `--check` to detect stale catalogs without writing. |
| [Clean](clean/cli.ts) | Remove build output by default, test results and reports with `--artifacts`, caches with `--cache`, or everything with `--all`. Add `--dry-run` to preview. |
| [kebab-folders](kebab-folders/cli.ts) | Preview with `pnpm exec dev-tools kebab-folders <directory> --dry-run`. Omit `--dry-run` to rename child folders and update references. Use `--search <directory>` to limit the reference search. |
| [sync-ui-models](sync-ui-models/cli.ts) | Run `pnpm exec dev-tools sync-ui-models` to refresh generated UI models. Use `--dry-run` to preview or `--check` to fail when copies are stale. |
| [pack-templates.ts](pack/pack-templates.ts) | Copies agent, catalog, generator and skill templates into `dist/` during `pnpm pack`. |

## Pull requests

These commands run any root `package.json` scripts that you name, in order, and stop at the first failure. An unknown name fails before anything runs.

```sh
dev-tools precommit check:secrets check:exports typecheck
dev-tools prepush test typecheck --base main
dev-tools pr prepare format:affected generate:catalogs
```

| Command | What it does |
| --- | --- |
| [precommit](pr/precommit.ts) | Compares with `HEAD`. Skips the scripts when nothing is staged. |
| [prepush](pr/prepush.ts) | Compares with the pull request base or `--base <ref>`. `--hook <remote>` reads the pushed refs from Git. |
| [pr prepare](pr/prepare.ts) | Compares with the pull request base. `--require-clean` fails if files are still uncommitted. |
| [pr commit-push](pr/commit-push.ts) | Runs `precommit` for `staged` or `pr:prepare` for `all`, then verifies, commits and pushes. `all` also stages every change. |

The first three accept `--dry-run`. When there is a commit to compare with, `<name>:affected` replaces `<name>` if the project defines it. The commit is passed in `TURBO_SCM_BASE`, which Turbo's `--affected` also reads. Without one, the full script runs. `check-lint`, `check-docs lint`, `check-links` and `check-skills` accept `--affected` for use in such scripts.

To use these commands in another project, set `pr` in `repo-cli.json` if its names differ from the defaults.

```json
{ "pr": { "base": "origin/main", "verify": "verify:affected" } }
```

`base` is the `<remote>/<branch>` that pull requests target. `verify` is the root script that `commit-push` runs before each commit. `commit-push` also needs `precommit` and `pr:prepare` scripts.

## Shared helpers

- [repository.ts](shared/repository.ts) finds the project root and workspace packages from the caller's directory. It supports pnpm workspace patterns and npm workspaces.
- [settings.ts](shared/settings.ts) reads optional `repo-cli.json` settings. [helpers.ts](shared/helpers.ts) formats paths and errors and sets the process exit code on failure.
- [shared/logger/](shared/logger/) provides structured logging, console formatting and progress messages. Import the public helpers from `@shared/dev-tools/logger`.
- [yaml/load-yaml.ts](yaml/load-yaml.ts) provides `loadYaml` for configuration and frontmatter. It accepts a filename for diagnostics and returns `undefined` for empty input.
