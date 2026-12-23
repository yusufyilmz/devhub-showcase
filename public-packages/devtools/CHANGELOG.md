# @mystudio/devtools

## 1.3.0

### Minor Changes

- 549bad7: Generate `AGENTS.md` as one marked block per topic. Text outside blocks is preserved, `skipTopics` drops a topic, and existing generated guides convert on the next run.
- 549bad7: Add `devtools design` and `devtools check-design`, which fill the color, spacing and corner values in the `DESIGN.md` header from project CSS. Install `jsdom` and `@tailwindcss/node` to use them.
- 549bad7: Add `devtools lookup --pretty` for indented results, colored in a terminal when `jq` is installed.

## 1.2.0

### Minor Changes

- 32a9a2f: Set `agents.workspaceGuides` to `false` in `repo-cli.json` to leave the workspace guides out of the generated `AGENTS.md`.

## 1.1.0

### Minor Changes

- a25058f: `devtools --help` now describes every check, uses color in the terminal and shows examples. `devtools help <command>` opens the help of one command, and `devtools --version` prints the installed version.
- a25058f: `@mystudio/ui` now includes its component catalog. `devtools catalogs --ui` copies it into `UI-CATALOG.md` when the UI package is installed from npm, and keeps text outside the `component-catalog` markers.

## 1.0.0

### Major Changes

- 42a217f: Initial package versions

## 0.3.0

### Minor Changes

- c74c558: Restructure

## 0.2.0

### Minor Changes

- 132cd71: Expose shared section frames, categorized templates and the portfolio layouts and controls used by PageForge. Existing section component imports keep working. Share `MoveButtons` and the immutable `moveItem` helper through the sortable list entry.

  Reuse shared form fields, tabs, carousels, cards and steps in section templates and portfolio editors. Support visible labels on select fields, rich content in read-only steps, links in wizard steps and accessible labels on carousel controls.

## 0.1.2

### Patch Changes

- e9f36df: Update changesets

## 0.1.1

### Patch Changes

- a13d487: Include the missing `devtools ci changes` command in the npm package and fix the generated package manifest template. Generated internal packages now include a private Turbo tag.

## 0.1.0

### Minor Changes

- 6687a2b: Add `devtools ci changes`. It tells CI whether an app is affected by a push, pull request or manual run, using `--app`, `--app-path`, `--shared-path` and `--shared-file` for your own layout. It uses only Node built-ins, so it also runs before dependencies are installed.
- a5b80c3: The CLI and shared presets now use `@mystudio/devtools`. Replace `@mydevstudio/dev-tools` in your development dependencies and preset imports. The `devtools`, `cli-agents` and `cli-lookup` commands keep their names.
