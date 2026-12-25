# Repository CLI

`@mystudio/devtools` is a public npm package in `public-packages/devtools`. Use `pnpm changeset` at the root to record a [package release](../../docs/deployments.md#npm-package-checks). Run `pnpm test:publish` to build temporary public archives at each workspace's own version and check their contents and checksums. The dry run is offline. Fresh consumer installs need a populated pnpm store or registry access. No package is published locally.

Run `pnpm build:tools` to compile the CLI and copy its templates and presets. Packaging runs this build automatically. The dry run uses the [npm guide](docs/npm.md) as the archive README and leaves the workspace manifest unchanged. The package generator creates private libraries with a `private` Turbo tag.

The CLI uses Node 26 and has no workspace dependencies. Run the examples from the repository root with dependencies installed. The `pnpm` commands below are scripts in the host project's `package.json`.

To find code or documentation, start with `pnpm --silent lookup "Button"`. To reuse the CLI elsewhere, see [Use in another repository](#use-in-another-repository).

## Command layout

The entry point is [cli/index.ts](cli/index.ts). [cli/register.ts](cli/register.ts) registers the command groups. Standalone checks live in `checks/check-<name>.ts` and become `devtools check <name>`.

| Command | Purpose | Where to start |
| --- | --- | --- |
| `check` | Checks staged changes by default, or runs one named check. Each standalone check is `check <name>`. | [Checks and verification](#checks-and-verification) |
| `generate` | Generates the package catalogs, agent guide, `DESIGN.md` values and database types. | [Agent instructions](#agent-instructions), [Generate catalogs](#generate-catalogs-for-every-workspace-package) |
| `pr` | Prepares, verifies, commits and pushes changes for a pull request. | [Pull requests](#pull-requests) |
| `figma` | Compares releases, manages Code Connect and syncs UI models. | [Figma commands](#figma-commands) |
| `ci` | Turns Playwright results into Markdown summaries and HTML screenshot reports. | [CI reports](#ci-reports) |
| `skills` | Creates, validates and links repository skills. | [Skills and checks](#skills-and-checks) |
| `storybook` | Derives story titles from paths and applies project naming rules. | [Storybook titles](#storybook-titles) |
| `lookup` | Searches repository files and returns matching records in one JSON response. | [Repository lookup](#token-bounded-repository-lookup) |
| `clean` | Removes generated artifacts. | [Maintenance scripts](#maintenance-scripts) |
| `publish`, `setup`, `verify:changeset` | MyStudio-only commands. They are registered only in this checkout. | [MyStudio tools](#studio-tools) |

The layout by folder:

| Folder | What belongs here |
| --- | --- |
| [agents/](agents/) | The agent guide generator ([instructions/](agents/instructions/)) and the skill tools ([skills/](agents/skills/)). |
| [checks/](checks/) | Standalone checks, the check dispatcher and the grouped checks: [conventions/](checks/conventions/), [health/](checks/health/), [kebab-folders/](checks/kebab-folders/) and [links/](checks/links/). |
| [ci/](ci/) | Playwright summaries, screenshot reports and the portable deployment selection. |
| [cli/](cli/) | The command router, the MyStudio registration in [mystudio-commands.ts](cli/mystudio-commands.ts) and the command catalog. |
| [.config/](.config/) | Default check files. |
| [lint/](lint/) | Biome presets. |
| [compile/](compile/) | [TypeScript](compile/typescript/) and [tsdown](compile/tsdown/) presets. |
| [design/](design/) | Figma commands ([figma/](design/figma/)), UI model sync ([sync-ui-models/](design/sync-ui-models/)) and UI effects ([ui-effects/](design/ui-effects/)). |
| [generators/](generators/) | Catalog, types, `DESIGN.md` values, Turbo generators and their templates. |
| [lookup/](lookup/) | Token-bounded repository search. |
| [mystudio/](mystudio/) | Studio-only tools, configuration and tests, plus the package build and release scripts in [pack/](mystudio/pack/). Excluded from the installed package. |
| [repository/](repository/) | Git workflows in [pr/](repository/pr/) and cleanup in [clean/](repository/clean/). |
| [shared/](shared/) | Project discovery, settings, logging, YAML loading and command helpers. |
| [storybook/](storybook/) | Storybook title rewriting. |
| [testing/](testing/) | Vitest presets, shared test mocks and fixtures. |

The [catalog](CATALOG.md) lists the generated command inventory. The [package manifest](package.json) lists public entry points, scripts and dependencies.

The other directories are generated locally. `dist/` contains compiled JavaScript, type declarations and copied templates. `node_modules/` contains installed dependencies, and `.turbo/` holds local task files and logs.

## Shared presets

Install `@mystudio/devtools` as a development dependency. In this workspace use `workspace:*`. Choose the preset matching the consumer. The source folder `compile/typescript/` is exposed as `@mystudio/devtools/typescript/*`.

| Tool | How to use it |
| --- | --- |
| TypeScript | Set `"extends": "@mystudio/devtools/typescript/react-library.json"` in `tsconfig.json`. Other presets are `base.json`, `build.json`, `library.json`, `nextjs.json` and `node.json`. The React and Next.js presets include CSS declarations. |
| Biome | Set `"extends": ["@mystudio/devtools/biome/nextjs.json"]` in `biome.json`. The [Biome presets](lint/) also include Node, UI and a package self-import template. |
| tsdown | Install `tsdown` in the library. Import `defineLibraryConfig` from `@mystudio/devtools/tsdown` and export `defineLibraryConfig()`. The CLI works without this optional peer. |
| Dependency Cruiser | Extend `require("@mystudio/devtools/checks/dependency-cruiser.cjs")` with the host's additional import rules. |

The CLI uses [bundled check defaults](.config/) in both the workspace and the installed archive. A file with the same name in the client's `.config/` overrides that check. Set `checkConfigDirectory` in `repo-cli.json` to choose another project-relative directory. Missing files use the bundled defaults. The duplicate check reads `jscpd.json`, or `.jscpd.json` if a project still uses it.

## Studio tools

[MyStudio](mystudio/) contains the tools that depend on this checkout. [mystudio-commands.ts](cli/mystudio-commands.ts) adds `devtools setup`, `devtools verify:changeset` and `devtools publish` only in this checkout. The package build excludes the whole directory. [Project settings](../../repo-cli.json) select the Studio presets and catalog renderer.

- [Dependency rules](../../.config/.dependency-cruiser.cjs), [Knip settings](../../.config/knip.json), [duplicate settings](../../.config/jscpd.json) and [depcheck exceptions](../../.config/.depcheckrc) apply to this workspace. The UI effects [baseline](../../.config/ui-effects-component-baseline.json), [Figma snapshot](../../.config/ui-effects-figma-snapshot.json) and [allowlist](../../.config/ui-effects-allowlist.json) belong to Studio.
- [Workspace setup](mystudio/setup/cli.ts) runs through `pnpm run setup`. Use `--skip-install` to skip dependencies, `--skip-supabase` to skip local database startup and migrations, or `--with-e2e` to install Chromium. `pnpm dev:setup` only initializes the app's local defaults and preserves existing files. Add `--supabase` to use a running local stack.
- `pnpm cv:generate` uses the [CV generator](mystudio/generators/cv.ts) and `generators.cvTemplate`. The generator and [UI registry renderer](mystudio/catalog/ui-registry.ts) resolve Studio modules through `hostManifest` and `hostModules`.
- [Deployment selection](mystudio/ci/changes.ts) applies this repository's rules to the [portable command](ci/changes.ts), the [Vercel build filter](mystudio/ci/ignore-build.sh) and the [Studio stylesheet test](mystudio/checks/studio-styles.test.ts).

### Check a local npm release

Run `pnpm verify:changeset` to [check each changed public package](mystudio/ci/verify-changeset.ts) against the changesets in the branch and working tree. It reports missing packages and invalid notes. Use `--since <ref>` to change the comparison from `origin/main`. Run `pnpm changeset:status` for version previews and `pnpm test:publish` for the separate archive checks.

Run `pnpm publish:packages --force --dry-run` to preview pending bumps or, if there are no notes, see unpublished versions on npm. Run `pnpm publish:packages --force` to reuse your npm login, build only missing versions and publish them through Changesets with Git tags. This skips the temporary app installs and tests. CI still runs `pnpm test:publish`. Append `--push` to run `git push --follow-tags` after publication.

For token authentication, set `NPM_TOKEN` or `NODE_AUTH_TOKEN` in your shell or the repository root's ignored `.env.local`. The command checks the shell, `.env.local` and `.env` in that order. It falls back to your existing npm login. Keep credentials out of tracked files.

Pending notes are consumed in a local version commit. Commit unrelated edits first. Without pending notes, the command packs the current checkout using the existing versions, including any local source changes. Review your working tree first. Published versions cannot be overwritten.

Use the [local command](mystudio/publish/cli.ts) with `--dir` for a first release. Point it at a trusted directory with `SHA512SUMS` and the matching archives. Each checksum line contains a SHA-512 hex digest, two spaces and a filename such as `ui.tgz`. Use `--checksums <path>` for a separate trusted copy.

```sh
pnpm publish:packages --dir ./packages-to-release --version 0.1.0
pnpm publish:packages --dir ./packages-to-release --version 0.1.0 --package ui services --verify
```

The first command checks all listed archives offline. The second compares selected packages with npm and exits with code 2 if any are absent or pending. A conflict exits with code 1. The retired `dev-tools` package is always treated as submitted.

In archive mode, only `--publish` and `--resume` upload missing packages. Both require `--user <npm-account>` and default to `--tag latest`. Keep the `.tgz.accepted` receipts next to the archives. If npm accepted an upload before the command stopped, pass `--accepted ui` for that package to prevent another submission while npm processes it. Use the [release workflow](../../docs/deployments.md#npm-package-checks) for subsequent versions.

## Agent instructions

Run these commands at the project root. Add `--root <directory>` to target another project.

| Command | Result |
| --- | --- |
| `pnpm --silent generate:agents-md --dry-run` | Print the proposed `AGENTS.md` without writing. |
| `pnpm generate:agents-md` | Create or refresh the guide. An unchanged file keeps its timestamp. |
| `pnpm check:agents` | Check the guide without writing. Exit code 1 means missing or stale output. Exit code 2 means invalid input or a protected file. |

The generator reads the root manifest, Node version files, lockfiles, pnpm or package.json workspaces, and the root README. It reads local skill and agent descriptions under `.agents/` and indexes Markdown under `docs/`. A nested README represents its directory. The generator never runs package scripts.

To include a workspace README in **Topic Docs and When to Read**, add a `When to read` or `When to use` heading and describe the task in one short sentence. The generator links the workspace's `docs/` directory and its top-level Markdown and MDX guides. If the directory has a README, it links that index in place of individual guides. Deeper files stay out of the list. Set `agents.workspaceGuides` to `false` in `repo-cli.json` to leave these guides out. Run `pnpm generate:agents-md` after changing these headings or links.

The [agent template](agents/instructions/templates/template.hbs) defines the ten sections for every project. It groups workspace manifests in a folder tree with links to each scoped instruction file and README. A `docs/conventions.md` file provides the conventions link. A commits or pull requests heading in that file also supplies the PR link.

Keep project-specific instructions in `.agents/rules.yaml` at the project root. Its text fields accept Markdown relative to the project root. Use `skillRoutes` to map a task to one or more skill folder names in reading order. Other discovered skills use their descriptions as the task. An unknown skill stops generation before writing.

Folders listed in `agents.roots` in `repo-cli.json` get their own guide from their own `.agents/rules.yaml`. MyStudio lists `apps/devstudio` and `apps/devportfolio`. `pnpm generate:agents-md` and `pnpm check:agents` cover the root and every listed folder. Use `--root <folder>` to target one guide. Apps use the repository's package manager and lockfile. Markdown in an app's rules is relative to that app, and code spans use repository paths. A hand-written app guide needs one `--root <folder> --adopt` run first.

```yaml
constraints: |-
  Preserve existing user changes.
skillRoutes:
  Review a pull request: [ code-review ]
```

Customize daily commands in [project settings](#project-settings). Each selected script must exist. For an existing hand-written guide, move its rules into `.agents/rules.yaml`, review the preview, then run `pnpm generate:agents-md --adopt` once. The generator preserves trailing tool instructions from the first `<!-- BEGIN:… -->` marker.

### Topic blocks

Each topic is written between its own pair of markers:

```md
<!-- mystudio:agents.md:begin id=hard-constraints -->
...
<!-- mystudio:agents.md:end id=hard-constraints -->
```

The IDs are `overview`, `toolchains`, `session-start`, `quick-start`, `commands`, `hard-constraints`, `skill-map`, `conventions`, `verification` and `topic-docs`.

- The generator owns the text inside a block. `--check` reports hand edits and the next run replaces them.
- Text outside blocks is yours and is left as it is.
- A deleted block comes back. To drop a topic, list it in `.agents/rules.yaml`, for example `skipTopics: [ quick-start ]`.
- A malformed, duplicate, unclosed or unknown marker stops the run without writing.

A guide from an earlier version, which ends with `<!-- END:generated-agents -->`, converts on the next run. Text after that marker is kept. Earlier versions of the tool refuse to overwrite a converted guide.

`pnpm pr:prepare` refreshes the guide. The commit hook checks the staged version without regenerating it. `pnpm check:docs` also checks the guide.

## Package exports

`devtools generate exports` fills `exports` and `publishConfig.exports` for each workspace package that has an `exports.config.json`. Other packages stay unchanged. `src/<name>/index.ts` and `src/<group>/<name>/index.ts` both become `./<name>`. The published list points to the matching files in `dist`.

```json
{
  "nested": ["sections"],
  "publishTypes": true,
  "skip": ["section/section-frame"],
  "exports": { "./sheet": "./src/overlays/drawer/Sheet.tsx" }
}
```

- `nested` lists groups that keep their path, such as `./sections/career`.
- `publishTypes` adds the `types` path beside `default` in the published list.
- `skip` lists folders without an automatic name: private ones, or ones named in `exports`.
- `exports` lists the single files, stylesheets and extra names that the folder rule cannot cover.

Any other folder with an index file becomes public, so check the added and removed names that the command prints. It writes nothing when two targets want the same name. Use `--check` to report stale lists without writing. `devtools check exports` also reports them.

## DESIGN.md values

`devtools generate design` fills the `colors`, `spacing` and `rounded` values in the YAML header of `DESIGN.md` from your CSS. `devtools check design` reports stale values. Typography and the text below the header stay yours.

Configure it in `repo-cli.json`:

```json
"design": {
  "css": ["node_modules/@mystudio/ui/dist/styles/foundation.css"],
  "themes": { "": { "mode": "light" }, "dark": { "mode": "dark" } },
  "colors": ["background", "foreground", "primary"],
  "spacing": ["unit", "sm", "md"],
  "rounded": ["sm", "md", "full"]
}
```

`css` is one stylesheet or a list, in the order the app imports them. Each theme lists the data attributes that select it. A named theme adds a suffix, such as `background-dark`. Install `jsdom` and `@tailwindcss/node` in the project. Generated values sit between `# mystudio:design.md` comments, and your own entries beside them are kept.

## Token-bounded repository lookup

```sh
pnpm --silent lookup Button
pnpm --silent lookup "submit form" --limit 3 --max-tokens 1500
pnpm --silent lookup Button --package @example/widgets
pnpm --silent lookup Button --cursor '<cursor>'
pnpm --silent lookup '<id>'
pnpm --silent lookup Button --pretty
```

Use `--pretty` to read results yourself. It indents the JSON and, in a terminal, colors it with [jq](https://jqlang.org). Without jq you get indented JSON with no colors. Token budgets and `accounting` describe the compact output, so agents should leave the flag off.

Lookup reads public package entries, catalogs, root and package READMEs, nested Markdown guides under each `docs/` directory, skill folders, design guides and inventories. Use `--package` to select one package's guides, exports and design records. Lookup reads CSV and JSON inventories under `docs/figma/` and `docs/designs/` at the project root and in each workspace. It can also read a supplied `.ai/manifest.json` bundle. It does not import the target project's modules or contact a model.

Each search writes one JSON document to stdout. Diagnostics go to stderr. Read `sources` for match counts across symbols, catalogs, capabilities, docs, skills, design and Figma. Missing optional sources have zero matches. Each entry in `results` has an ID, an artifact path and the sources that matched it. A catalog entry can also be a capability, so the counts can overlap.

Use the exact case of an export for symbol matches. Text searches require every word. Check all owners when `status` is `ambiguous`. Pass a result or locator ID as the query for a complete record, including design constraints. After editing a source, repeat the search to refresh IDs and cursors.

For symbols, `usage` summarizes imports, stories, Figma Code Connect files and possible gaps. `usage.catalogs` lists catalogs that mention the symbol in their guidance. Lookup ignores the generated example command and allows symbols without individual catalog entries. Query the symbol ID to see importer paths, available props, story names, Figma links and references in docs, skills and tests. Lookup skips usage for names shorter than three characters or searches matching more than 20 symbols.

The default page has up to 14 matches and 4000 tokens measured with `cl100k_base`. If `hasMore` is true, continue with the same query and filters plus `--cursor`. Optional filters are `--package` and `--audience UI|SERVER|SHARED`. Use `--root <path>` to target a different repository.

Exit codes are 0 for matches, 1 for command syntax, 2 for invalid inputs or artifacts, 3 for no match and 4 for insufficient budget. A tiny budget can leave stdout empty.

## Figma commands

Run `pnpm exec devtools figma --help` to list the commands. Code Connect uses the host's `@figma/code-connect` CLI and [figma.config.json](../../figma.config.json). The [UI guide](../../public-packages/ui/docs/storybook.md#code-connect-migration) covers standalone templates and batch manifests.

| Root command | Devtools command | Purpose |
| --- | --- | --- |
| `pnpm figma:parse` | `devtools figma parse` | Parse local mappings. Use `--outFile <path>` to save JSON. |
| `pnpm figma:check` | `devtools figma check` | Validate mappings against Figma with a publish dry run. |
| `pnpm figma:preview` | `devtools figma preview` | Preview snippets in Figma. Pass the file before `--all` to check its variants. |
| `pnpm figma:publish` | `devtools figma publish` | Publish mappings to Figma only after explicit approval. |
| `pnpm figma:diff` | `devtools figma diff` | Compare component releases or local snapshots using [repo-cli.json](../../repo-cli.json). |
| `pnpm sync-ui-models` | `devtools figma sync-ui-models` | Refresh or check generated UI model copies. |

## Figma release comparison

Run `pnpm figma:diff` to review changes before a [Figma UI handoff](../../DESIGN.md#figma-ui-handoff). The [family register](../../public-packages/ui/docs/figma/ui-migration-register.csv) still maps master IDs to source files, stories, tests and Code Connect templates after migration. The comparison ignores migration status. It writes only to the terminal. A completed comparison exits 0 even when it finds changes. Errors exit nonzero without a partial report.

Use a personal access token in the shell variable `FIGMA_ACCESS_TOKEN` with `file_content:read`. Automatic version selection also requires `file_versions:read`. Keep credentials and exported designs outside Git. The CLI never loads application environment files.

```sh
pnpm figma:diff
pnpm figma:diff --node 118:1103
pnpm --silent figma:diff --from 2434742555191128593 --to 2434856679970465643 --node 118:1103 --json
pnpm figma:diff --from /tmp/before.json --to /tmp/after.json
```

- **Select versions.** By default the command looks through up to five [history pages](https://developers.figma.com/docs/rest-api/version-history-endpoints/) for two distinct versions labeled `Components published`. Check the reported pair in version history. For custom labels, a different baseline or unavailable history, pass both IDs or quoted Figma version links, older first. An ordinary file link lacks a version ID.
- **Select scope.** The [project settings](../../repo-cli.json) specify the design URL in `figma.fileUrl`, six component page IDs in `figma.pages` and the CSV path in `figma.register`. Use the base design link without query parameters or a fragment. Each page starts with one [file nodes request](https://developers.figma.com/docs/rest-api/file-endpoints/#get-file-nodes) per version. If a response is too large, unreadable or times out, the CLI reads the children one at a time at the same version. Missing children, permission errors and rate limits stop the comparison. Use `--node` for one page or master present in both versions. Compare its parent page for an added or removed master.
- **Work offline.** Supply two full-depth REST file nodes responses as local `.json` files with string `version` and matching `nodes` keys. Use the same file and geometry settings for both. The online command uses `geometry=paths`. Offline mode compares the roots in the responses unless you specify `--node`. It needs no credentials.
- **Read the report.** Each changed family links to its master and lists registered source files, stories, tests, CSS and Code Connect templates when available. `--json` adds layer IDs, field names and small before/after values for measurements, paints, effects and bindings. Inspect the linked version for text, prototype destinations and large values. Missing mappings require an ownership check.

The comparison ignores movement on the canvas, order within a component set and frames outside masters. It detects differences between file snapshots, which can include unpublished work. It cannot certify which assets shipped, historical variable values, runtime behavior or visual parity. Confirm those separately using the [design library notes](mystudio/design-library/design-library.md).

## Use in another repository

Run `pnpm pack` in this directory. Install the resulting archive in a Node 26+ project with `npm install --save-dev ./mystudio-devtools-0.0.0.tgz` or `pnpm add -D ./mystudio-devtools-0.0.0.tgz`. Use the actual archive name if its version differs. From the client root, try `npx --no-install devtools generate agents --dry-run` and `npx --no-install devtools --help`. The client only needs the installed package and the inputs for the commands it uses.

Add shortcuts to the client's `package.json` as needed.

```json
{
  "scripts": {
    "agents": "devtools generate agents",
    "check:agents": "devtools check agents",
    "check:unused:docs": "devtools check unused --docs",
    "lookup": "devtools lookup"
  }
}
```

The archive includes JavaScript and type declarations for every public helper. For catalog generation from an installed archive, run `pnpm exec devtools generate catalog` in the host project. Add `--check` to verify existing catalogs.

The CLI selects npm or pnpm using `packageManager`, then the project's lockfiles. It defaults to pnpm when neither is specified. The [command router](cli/index.ts) groups tools by task. [Command forwarding](shared/cli/commands.ts) locates the installed code. [Process execution](shared/cli/run.ts) runs scripts and tools in the client project.

### Client requirements

| Commands | What the client provides |
| --- | --- |
| `lookup`, `generate agents`, `generate catalog`, `check exports`, `check links --no-external` | A project manifest and the files to inspect. Use a named package for catalogs. The matching `check agents` and `check catalogs` expect generated files. |
| `check todos`, `check size --files`, `check unused --css` | Source files. Scans use Git when available and skip dependencies and build output in unpacked projects. |
| `check scripts`, `check build`, `check types`, `check unit`, `check coverage`, `check lint` | Root scripts named `check:<name>`, `build`, `typecheck`, `test`, `test:coverage` and `lint` respectively. |
| `check accessibility`, `check complexity`, `check imports`, `check circular`, `check unused`, `check duplicates`, `check depcheck`, `check i18n` | Install the relevant tool locally. These checks use Biome, dependency-cruiser, Knip, jscpd, depcheck or Vitest. The i18n check also needs test paths or a project. |
| `check security`, `check outdated`, `check licenses` | Dependency metadata and registry access for audits or updates. The license report uses pnpm's license inventory. |
| `check`, `check verify`, `check health`, `check docs`, `check lint --strict` | Turbo and the matching [task groups](#checks-and-verification). Use `check docs lint` with markdownlint-cli2 or `check lint --strict --biome` for individual tools. |
| `pr`, `clean`, affected checks and staged checks | Git and any named scripts. Staged secret scans require Gitleaks. `check secrets --worktree` uses the bundled scanner. Exit codes are 0 for a complete clean scan, 1 for matches and 2 for incomplete scans, including unreadable files or directories. |
| `figma`, `generate types`, `check ui-effects` | The [project settings](#project-settings) and the files or services for the selected integration. Code Connect commands also require the Figma CLI. |

The shortcuts below belong to this repository. Use the executable column when setting up a new client.

| Task | Executable | Root shortcut |
| --- | --- | --- |
| Search the repository | `devtools lookup Button` | `pnpm lookup Button` |
| Summarize Playwright results | `devtools ci playwright-summary` | `pnpm ci:playwright-summary` |
| Build a screenshot report | `devtools ci visual-report` | `pnpm ci:visual-report` |
| Select the apps a change affects | `devtools ci changes` | `node public-packages/devtools/mystudio/ci/changes.ts` |
| Compare Figma components | `devtools figma diff` | `pnpm figma:diff` |
| Preview the agent guide | `devtools generate agents --dry-run` | `pnpm generate:agents-md --dry-run` |
| Generate catalogs | `devtools generate catalog` or `devtools generate catalog --ui` | `pnpm generate:catalogs` or `pnpm generate:ui-catalog` |
| Generate package exports | `devtools generate exports` | `pnpm generate:exports` |
| Manage skills or stories | `devtools skills` or `devtools storybook` | `pnpm skills` or `pnpm storybook:tools` |
| Preview folder renames | `devtools check kebab-folders src --dry-run` | `pnpm kebab-folders src --dry-run` |
| Check UI model copies | `devtools figma sync-ui-models --check` | `pnpm sync-ui-models --check` |
| Preview cleanup | `devtools clean --all --dry-run` | `pnpm clean:all --dry-run` |
| Generate database types | `devtools generate types` | `pnpm supabase:typegen` |
| Preview the push checks | `devtools pr prepush test typecheck --dry-run` | `pnpm prepush --dry-run` |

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

For a single app, the default host is the root `package.json` and `uiSource` defaults to `src`. For a workspace, set `hostManifest` to the app's manifest. Paths are relative to the project root, except the keys of `uiModels.files`, which are relative to `uiSource`.

```json
{
  "hostManifest": "clients/web/package.json",
  "supabase": { "typesFile": "clients/web/src/database.generated.ts" },
  "uiSource": "libraries/widgets/src",
  "uiPackage": "@example/widgets",
  "uiModels": {
    "files": { "model/theme.ts": "domain/theme.ts" },
    "imports": { "@example/appearance": "./appearance" }
  }
}
```

- `generate types` needs local Supabase, Biome and `supabase.typesFile`. It validates and formats the result before writing the file.
- `figma sync-ui-models` copies the listed TypeScript sources and rewrites configured imports. Preview with `--dry-run`. `generate catalog --ui` selects `uiPackage`.
- `generate catalog --ui` updates the package's catalog when `uiPackage` is in the workspace. When it comes from npm, the command writes its component list to `UI-CATALOG.md` at the project root. In an existing file, put `<!-- BEGIN:component-catalog -->` and `<!-- END:component-catalog -->` around the list first. Text outside the markers is kept. Check it with `check catalogs --ui`.
- `check ui-effects` reads `component-baseline.json`, `figma-snapshot.json` and `allowlist.json` from the `ui-effects/` folder under `checkConfigDirectory` (default `.config`), or from that directory itself with a `ui-effects-` prefix. For `--figma-script --design-library`, set the first ID in `figma.pages` to the client's design library page.

Set `health.externalClasses` to class prefixes that other libraries add at runtime, such as `["rdp-"]`. The unused CSS check skips them. List unused names you want to keep in `health.keptCss`, such as `[".site-header", "--clr-*"]`. A trailing `*` keeps every name with that start.

Use `checks` to map command names to nested scripts. For example, `{"checks":{"secrets":"check:secrets:worktree"}}` makes `pnpm checks secrets` run the worktree scan. See [settings.ts](shared/settings.ts) for the available fields.

## Checks and verification

The package `@mystudio/devtools` provides the `devtools` executable. Run `pnpm exec devtools --help` to list its commands. Use `pnpm exec devtools help <command>` for the options of one command. The host can register shortcuts such as `pnpm check:boundaries` in its own manifest. Run `pnpm checks --help` to see the host's shortcuts.

```sh
pnpm exec devtools check boundaries
pnpm exec devtools check unused
pnpm exec devtools check unused --files
pnpm exec devtools check unused --docs
pnpm exec devtools check unused --files --docs
pnpm exec devtools check unused --help
```

| Command | Default | Options |
| --- | --- | --- |
| `check unused` | Run Knip, check inbound Markdown links and scan CSS usage | Combine `--files`, `--docs`, `--css`, `--code`, `--deps` and `--namespaces` to select checks. Use `raw` for Knip alone. |
| `check size` | Check source files and client assets | Limit the check to `--files` or `--bundle`. |
| `check lint` | Run the host linter | Choose `--format`, `--assist`, `--packages` or `--strict`. Add `--biome` to restrict strict mode to Biome. |
| `check catalogs` | Check all generated catalogs | Use `--ui` or `--package <name>` to select a package. |

These commands run through Turbo. Hosts with matching tasks can use `pnpm exec devtools check`, `verify`, `verify --full` or `health`.

| Command | Group in [turbo.json](../../turbo.json) | Behavior |
| --- | --- | --- |
| `pnpm check` | `//#check:tasks` | Run the pre-commit checks plus Biome and Markdownlint on the staged snapshot without writing fixes. |
| `pnpm check:precommit` | `//#check:precommit:tasks` | Check affected skills, catalogs, agent instructions and staged secrets in parallel. The commit hook runs this group after `pnpm lint:staged` applies fixes. |
| `pnpm verify` | `//#verify:tasks` | Run static checks, the vulnerability audit, the staged secret scan, `typecheck:affected` and `verify:tests` together. `verify:tests` runs every unit test except the devtools suite; run that with `pnpm test:cli`. |
| `pnpm exec devtools check verify --full` | `//#verify:full:tasks` then `//#check:quality:tasks` | For hosts that define both groups. This repository does not; CI runs the full typechecks, tests and builds. |
| `pnpm check:health` | `//#health:tasks` | Run maintenance checks and write `reports/health/latest.md` and `latest.json`. Findings are advisory. Incomplete results fail the command. |
| `pnpm exec devtools check health --audit` | `//#check:quality:tasks` | Run the full audit including package lint. |
| `pnpm exec devtools check health --pr` | `//#health:pr:tasks` | Report the health checks assigned to this part of the pull request. |

Append `--list` to `devtools check health`, `verify` or `verify --full` to preview the tasks without running them.

### Convention checks

`pnpm exec devtools check conventions` reports all naming and source-organization findings. `--path public-packages/ui` or `--changed` limits the scope. `--changed` covers uncommitted files only. For a pull request, use `--changed --all` to add the commits since `pr.base` (default `origin/main`). It needs that branch and its history, so a CI checkout needs `fetch-depth: 0`. `--rule <name>` filters by rule.

- `--errors` (alias `--error`), `--warnings` (alias `--warning`) and `--info` show one severity. Omit them to show all three.
- `--fix --dry-run` previews the supported filename fixes and `--fix` applies them. Review the diff and rerun the check. Other findings stay manual.
- Only errors fail by default. `--strict` also fails on warnings. Informational suggestions never fail or trigger fixes.
- `--rule import-paths` reviews unresolved and deep relative imports. An unknown rule name fails and lists the allowed names.
- Naming and import checks cover files under `src/` and in the folders of each source root listed in `sourceFolders`.

### Add or remove a check

1. Add a flag to an existing category or create `checks/check-<name>.ts` with Commander. The [dispatcher](cli/register.ts) discovers `check-<name>.ts` files automatically. Add its one-line summary to [help.ts](shared/cli/help.ts). Keep tests beside the command. Put reusable defaults in [.config/](.config/) and resolve them with `configFile()` from [shared/configs.ts](shared/configs.ts), as the [imports command](checks/check-imports.ts) does. Read project data from the host root.
2. Add a script such as `"check:unused:docs": "devtools check unused --docs"` in the host [package.json](../../package.json). Keep root scripts for options or variants that should appear as distinct tasks.
3. Register `//#check:<name>` under `tasks` in [turbo.json](../../turbo.json). Set `cache` to `false` for live checks. Add the task ID to the appropriate `dependsOn` list. Remove it from that list to stop running it in the group. For verification, add parallel checks to `//#verify:checks` so they finish before TypeScript.
4. Preview the group and run the standalone command. A health check can use [runHealthCheck](checks/health/result.ts) to return details. One parent writes the report. Never include raw logs or secrets.

Set `sourceFolders` in [repo-cli.json](../../repo-cli.json) to list the top folders allowed in a source root, such as `packages/example/src`. `check conventions` reports a file in any other folder. Files directly in the root and test support folders such as `__mocks__` are allowed. A source root without `src/`, such as `tools/example`, also gets naming and import checks in its folders. Outside `src/`, `*.config` modules keep their names.

For staged guards, `staged.skipCatalogs` and `staged.skipAgents` in [repo-cli.json](../../repo-cli.json) list paths known to have no effect on each generator. Unknown paths, deletions and both sides of renames participate in selection. For maintenance, set `health.sources` and `health.accessibility` to select scan directories.

### CLI inputs and environment variables

Pass settings that change per run as flags. Use `repo-cli.json` for project defaults. For example, `pnpm check:links --affected --base origin/main` selects the comparison ref for one run.

| Caller | Arguments |
| --- | --- |
| `pr prepare` and affected lint, docs, link and skill checks | `--base <ref>` overrides the runner's `TURBO_SCM_BASE`. Otherwise the project PR base applies. |
| Staged check tasks | `--staged-root <directory>` selects the indexed copy for one task. |
| Health collectors and the shared source scan | `--results-dir <directory>` selects the run's private scratch directory. The source scan writes `sources.json` before the file, CSS and TODO collectors read it. |
| GitHub Actions | Health PR summaries take `--github-output`. Playwright summaries and deployment selection also take `--step-summary`. The deployment workflow supplies `--head`, plus `--event-name` and `--event-path` for event selection. |
| Vercel | The ignore command passes the previous deployment commit with `--previous-sha`. Missing history triggers a build. |

Turbo only forwards flags to tasks named on its command line. The staged and health runners share temporary directories with dependent tasks through `STAGED_CHECK_ROOT` and `HEALTH_RESULTS_DIR`. Explicit flags take precedence. Keep credentials such as `FIGMA_ACCESS_TOKEN` in the environment. Terminal settings, executable search paths and CI worker limits follow the runtime.

## CI reports

The [PR health workflow](../../.github/workflows/pr-health.yml) combines the two `--pr` summaries in one non-blocking comment for the checked commit. Each command writes counts and statuses to the GitHub step output and leaves the full local health report untouched.

The [CI commands](ci/cli.ts) read existing Playwright JSON results. Relative paths start in the directory where you run the CLI. Replace the sample paths with files from your run.

```sh
devtools ci playwright-summary "Browser tests" results.json
devtools ci visual-report results.json screenshots/ visual-report.html
devtools ci changes --paths --app web --app-path apps/web/ --shared-path libs/ libs/a.ts
```

- [playwright-summary](ci/playwright-summary.ts) prints Markdown. In GitHub Actions, pass `--step-summary "$GITHUB_STEP_SUMMARY"` to append it to the job summary and `--github-output "$GITHUB_OUTPUT"` to set the `summary` step output.
- [visual-report](ci/visual-report.ts) embeds PNG baselines and differences in a standalone HTML file. The output path defaults to `visual-report.html`.

Both commands report a missing results file so CI can still produce a summary after an interrupted run. Invalid JSON exits with an error.

## Generators

[generators/config.ts](generators/config.ts) registers two interactive Turbo generators. Both write files.

- `pnpm create-package` uses [templates/package/](generators/templates/package/) to create a manifest, TypeScript and tsdown configuration, an entry point and a README. Set `generators.packageDirectory` and `generators.scope` in `repo-cli.json`. Set `generators.devToolsVersion` to `workspace:*` in this monorepo to use the shared presets and catalog versions of tsdown and TypeScript. Omit it for standalone configuration.
- `pnpm create-component` uses [templates/component/](generators/templates/component/) to create a React component in `componentDirectory` and append an export to its index.

## Storybook titles

Run `pnpm storybook:tools rewrite-titles --dry-run` to preview changes. The command derives titles from file paths and updates only the top-level story title or MDX metadata. It skips generated output and leaves nested props alone.

Storybook supports `workspaceDirs`, path `prefixes` (longest match first), exact `titles` and filenames to `exclude`.

## Mock paths

Vitest ignores `vi.mock("path")` when nothing lives at that path, so a moved module leaves its test running against the real code. `devtools testing transform-mocks` rewrites such calls to `vi.mock(import("path"))`, which the typecheck rejects once the path is gone.

```bash
pnpm exec devtools testing transform-mocks            # preview
pnpm exec devtools testing transform-mocks --write    # apply
```

It scans `packages/` and `apps/` at the repository root, or the folder you run it from. Pass paths to narrow it and `--skip <text>` to leave some specifiers as they are. Run the typecheck after writing: TypeScript then also checks each mock factory against the real module.

## Markdown links

The root `pnpm check:links` script checks local files, images, reference definitions and heading anchors in Markdown and MDX. It already passes `--no-external`. To include external URLs, run `pnpm exec devtools check links`. External failures identify the document, line, host and status. Query values, credentials and provider error details stay out of diagnostics.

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

Keep each skill in a real directory at `.agents/skills/<name>/SKILL.md`. The [checker](checks/check-skills.ts) runs offline on Node 26. The [authoring commands](agents/skills/cli.ts) use the same validator and the existing [draft templates](agents/skills/templates/).

| Command | Behavior |
| --- | --- |
| `pnpm check:skills` | Check skills and agent-read documents without writing. |
| `pnpm check:skills --affected` | Check only what local changes can affect. Add `--base <ref>` to compare elsewhere. |
| `pnpm check:skills --external` | Also request web links. Without it the check makes no network requests. |
| `pnpm fix:skills --dry-run` | Preview header, Markdown and lint repairs. Omit `--dry-run` to apply them. |
| `pnpm check:skills --audit` | Add trigger, repetition, overlap and token estimates. Review suggested overlaps manually. |
| `pnpm check:skills --strict` | Fail on warnings too. |
| `pnpm --silent check:skills --audit --json` | Emit one versioned JSON object with scope, counts, per-entry estimates and sorted findings, including on validation failure. |

Use `--root <directory>` for another checkout or a fixture. Run `pnpm test:agent-authoring` for the authoring script tests.

The documents are `.agents/skills`, the rest of `.agents/` except `plans/`, `docs/`, every `AGENTS.md`, `CLAUDE.md` and `README.md`, and the root `DESIGN.md`, `CONTRIBUTING.md` and `SECURITY.md`. All get Biome formatting, markdownlint and local link checks. `AGENTS.md`, `CLAUDE.md` and `.agents/` files also get the placeholder, helper path and retired package rules. A project without Biome or markdownlint sees a notice that the check was skipped. A `pnpm --filter <name> <script>` command must name a workspace package, other than the root, that can run the script. Records under `docs/evidence/` are exempt.

Exit status 0 means the selected checks passed. Errors and strict warnings exit 1. `--fix` rejects `--audit`, `--json`, `--strict`, `--external` and `--affected`. The fixer validates the whole proposed batch before replacing individual files atomically, then validates again. It preserves YAML values, comments, line endings, permissions and Markdown bodies. Review the diff before committing. It does not repair prose, rename skills or change links.

**Errors** include an empty inventory, incorrect entry casing, malformed YAML, duplicate names, invalid [Agent Skills fields](https://agentskills.io/specification), broken Markdown links, images or anchors, and invalid editor aliases. The folder and name must match and use 1–64 lowercase letters or digits separated by single hyphens. Provide a nonblank description up to 1,024 characters. Host extensions such as `disable-model-invocation` remain valid.

The [project policy](../../repo-cli.json) specifies required Claude and Codex links, optional Cursor links and confirmed retired packages. pnpm-managed dependency links are excluded. Write explicit script commands, such as `node scripts/check.mjs`, and literal template references such as `templates/item.md` after the word “Use”. Paths starting with `scripts/`, `templates/` or `assets/` are skill-relative. Use `.agents/skills/…` for a repository-relative path. Commands are inspected as text. Label examples clearly and complete unresolved authoring markers in active instructions.

**Warnings** cover entries above 500 lines, other documents above 800 lines and files above 20,000 bytes. Audits use the lookup tokenizer (`cl100k_base`) and warn above 5,000 body tokens. The sum of complete entry files estimates inventory size. Actual sessions load a subset. Shared trigger words and repeated paragraphs across skills and the root guide indicate possible overlap. The audit also flags ambiguous references and possibly outdated examples. Inspect the cited locations before changing instructions or consolidating skills.

### Install the shared skills in another app

```sh
pnpm exec devtools skills install using-mystudio-ui --dry-run
pnpm exec devtools skills install using-mystudio-ui
```

Name one or more shared skills. Without a name the command lists them and exits 1.

| Area | Skills |
| --- | --- |
| `@mystudio` packages | `using-mystudio-ui`, `using-mystudio-services`, `developing-page` |
| Repository work | `repo-development`, `repo-workflow`, `repo-pr`, `repo-review`, `repo-ui`, `repo-storybook`, `repository-lookup` |
| Design | `design-review`, `design-implementation` |
| Agents and sessions | `create-plan`, `create-skill`, `create-subagent`, `compact-context`, `save-tokens` |

Skills that a named skill links to are installed with it. Each one is copied into the app's `.agents/skills`. For the `using-mystudio-*` skills the command also writes the package's catalog to `references/CATALOG.md`, from the installed release of `@mystudio/ui` or `@mystudio/services`. If the package is missing or its release has no catalog, the command exits 1. Some skills link to `DESIGN.md` at the project root.

After updating a package, run `devtools generate catalog` to refresh these catalogs. `devtools check catalogs` reports a stale one.

An app can add its own paths, callers and limits in `references/host.md`. That file is optional and never replaced.

Run it again after updating the package. If a shared file has local edits, that skill is left as it is and the command exits 1. Move the notes to `host.md`, then add `--force`. The installed versions come from the devtools package, so they change with its releases.

```sh
pnpm skills scaffold my-skill --description "Check deployment inputs before a release." --dry-run
pnpm skills symlink --dry-run
pnpm skills validate --root . --fix --dry-run
```

Staged preparation checks changed skills and inbound references against the Git index after staged lint. Alias, policy and validator changes trigger full structural validation. Standalone PR preparation runs the full gate for relevant changes or an unknown base. `pr:new` delegates that gate to `verify:full`. Pre-push stays unchanged. CI uses the existing static task graph. See the [manual checks](../../docs/testing/manual-testing.md#skill-validation).

## Generate catalogs for every workspace package

The [catalog generator](generators/catalog/cli.ts) loads `catalogRenderer` only for templates with registry markers. Set it to a project-relative module that default-exports a synchronous function `(template, registry, owner) => string`. The invoking project selects the renderer even when `--root` points to a different snapshot. Set `uiPackage` to the host UI package name.

```sh
pnpm generate:catalogs
pnpm check:catalogs
pnpm generate:catalogs --package @mystudio/ui
```

In another project without custom registry markers, run `pnpm exec devtools generate catalog` from its root.

`CATALOG.md` is a file you edit. The generator rewrites only its `<!-- BEGIN:… -->` blocks and keeps everything else:

- `catalog-lookup`: an example lookup command and a link to `package.json`. Change the query in the command to keep your own.
- `catalog-exports` (`component-catalog` and `service-catalog` for the UI and services skills): one row for each public source entry in `package.json` `exports`. The description is the first paragraph of the JSDoc above the export. Storybook and Figma links come from the `.stories.tsx` and `.figma.ts` files named after it.

A missing file or block is added on the next run.

To write a package's catalog outside its folder, map the package name to a Markdown file in `catalogOutputs` in `repo-cli.json`. Relative links are rewritten for the new location. MyStudio writes the UI and services catalogs into the skills that use them.

Changing exports or their JSDoc makes a catalog stale. Changing a script or dependency version does not. The generator still validates workspace dependency references and export target shapes. It also stops when a catalog names an import of its own package that `exports` does not make public, or a `src/` path that does not exist. Text in fenced code blocks and placeholders such as `src/<name>.ts` are skipped. Host code can pass a registry renderer to `runCatalogCli` to fill `<!-- BEGIN:registry:name -->` blocks.

Use `--root <path>` to select another project. Check mode exits 1 for stale catalogs and 2 for invalid configuration or arguments.

## Maintenance scripts

Use these entry points from the repository root. Preview cleanup before removing generated files.

| Script | What it does |
| --- | --- |
| [Export check](checks/check-exports.ts) | Checks package export keys, target files, wildcards and configured path restrictions. |
| [Skills check](checks/check-skills.ts) | Validates repository skills, including `--fix` and `--dry-run`. |
| [Catalogs](generators/catalog/cli.ts) | Runs the generic catalog generator. Use `--check` to detect stale catalogs without writing. |
| [Clean](repository/clean/cli.ts) | Remove build output by default, test results and reports with `--artifacts`, caches with `--cache`, dependencies with `--dependencies`, or everything with `--all`. Add `--dry-run` to preview. |
| [kebab-folders](checks/kebab-folders/cli.ts) | Preview with `pnpm exec devtools check kebab-folders <directory> --dry-run`. Omit `--dry-run` to rename child folders and update references. Use `--search <directory>` to limit the reference search. |
| [sync-ui-models](design/sync-ui-models/cli.ts) | Run `pnpm exec devtools figma sync-ui-models` to refresh generated UI models. Use `--dry-run` to preview or `--check` to fail when copies are stale. |
| [pack-templates.ts](mystudio/pack/pack-templates.ts) | Copies agent, catalog, generator and skill templates into `dist/` during `pnpm pack`. |

## Pull requests

These commands run any root `package.json` scripts that you name, in order, and stop at the first failure. An unknown name fails before anything runs.

```sh
devtools pr precommit check:secrets check:exports typecheck
devtools pr prepush test typecheck --base main
devtools pr prepare format:affected generate:catalogs
```

| Command | What it does |
| --- | --- |
| [precommit](repository/pr/precommit.ts) | Compares with `HEAD`. Skips the scripts when nothing is staged. |
| [prepush](repository/pr/prepush.ts) | Compares with the pull request base or `--base <ref>`. `--hook <remote>` reads the pushed refs from Git. |
| [pr prepare](repository/pr/prepare.ts) | Compares with the pull request base. `--require-clean` fails if files are still uncommitted. |
| [pr commit-push](repository/pr/commit-push.ts) | Runs `precommit` for `staged` or `pr:prepare` for `all`, then verifies, commits and pushes. `all` also stages every change. |

The first three accept `--dry-run`. When there is a commit to compare with, `<name>:affected` replaces `<name>` if the project defines it. The commit is passed in `TURBO_SCM_BASE`, which Turbo's `--affected` also reads. Without one, the full script runs. `check lint`, `check docs lint`, `check links` and `check skills` accept `--affected` for use in such scripts.

To use these commands in another project, set `pr` in `repo-cli.json` if its names differ from the defaults.

```json
{ "pr": { "base": "origin/main", "verify": "verify:affected" } }
```

`base` is the `<remote>/<branch>` that pull requests target. `verify` is the root script that `commit-push` runs before each commit. `commit-push` also needs `precommit` and `pr:prepare` scripts.

## Shared helpers

- [repository.ts](shared/repository/repository.ts) finds the project root and workspace packages from the caller's directory. It supports pnpm workspace patterns and npm workspaces.
- [settings.ts](shared/settings.ts) reads optional `repo-cli.json` settings. [helpers.ts](shared/helpers.ts) formats paths and errors and sets the process exit code on failure.
- [shared/logger/](shared/logger/) provides structured logging, console formatting and progress messages. Import the public helpers from `@mystudio/devtools/logger`.
- [yaml/load-yaml.ts](shared/yaml/load-yaml.ts) provides `loadYaml` for configuration and frontmatter. It accepts a filename for diagnostics and returns `undefined` for empty input.

### Discover commands and package-local imports

See [CATALOG.md](CATALOG.md) for the generated command inventory. Use `devtools --help` for live discovery and `devtools help <command>` for options and subcommands. Regenerate with `pnpm exec devtools generate catalog --package @mystudio/devtools`.

Application aliases use the application's own TypeScript configuration. For package-local aliases, configure the package's tsconfig (for example, `"paths": { "@ui/*": ["./src/*"] }`) and ensure its build rewrites aliases in both JavaScript and declarations, or otherwise supports them at runtime. Only then opt in to suggestions and fixes:

```sh
devtools check conventions --path public-packages/ui --rule import-paths --package-alias @ui/ --fix --dry-run
```

Remove `--dry-run` to apply. The checker requires the original and proposed specifier to resolve to the same file, within the same workspace source root. Nearby relative imports remain unchanged. No barrel is required.
