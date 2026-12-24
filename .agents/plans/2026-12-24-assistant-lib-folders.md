# Assistant and lib folder plan

**Goal:** An agent or person can tell where assistant and lib code belongs, and a check fails when it goes elsewhere.

**Status:** Proposed. Nothing has been implemented. The baseline and the proposed import rules were run on December 24.

**Scope:** `packages/lib`, `packages/assistant`, the folder list for `public-packages/ui`, and the checks and docs that describe them. Code behavior, database schemas, public import names in use, and screens stay the same. No UI files move.

**Starting point:** `main` at `cf4d5fcfc`, with about 446 files staged by other work. 14 of them are in `packages/assistant`. None are in `packages/lib`. The `sourceFolders` check already protects `packages/pageforge/src`.

## Summary

Both packages already have good top folders, so this is a small cleanup, not a reorganization.

| Package | Keep | Fix |
| --- | --- | --- |
| lib | `db`, `repositories`, `services` | A catalog full of imports that do not exist, five imports in the wrong direction, unused code, CV files inside `profile`, two unclear folder names |
| assistant | `chat`, `companion`, `cv`, `fitness`, `generation`, `jobs`, `studio` | One browser file beside server code, and no rule that keeps model code out of the browser |
| ui | All 30 folders | Nothing. Only add the folder list to the check |

## Codebase findings

### Files read

| File | What matters here | Used by |
| --- | --- | --- |
| `packages/lib/catalog.guide.md` | Source for `CATALOG.md`. Lists 42 lib imports, but 30 are not in `package.json`, such as `@internal/lib/schedule` and `@internal/lib/repositories/profile`. Nine source paths do not exist, including `src/types/` and `src/schemas/`. 37 real exports are missing. Agents are told to read this file first, so it misleads them | P1.2 |
| `packages/lib/vitest.config.mts:3` | The project is named `@mystudio/lib`. `docs/testing/manual-testing.md` uses `--project @internal/lib` on lines 411, 2831 and 2960, which fails with "No projects were found" | P1.1 |
| `packages/lib/src/services/pageforge/errors.ts` | Only `PageForgePersistenceError`. Four repositories import it from the service layer | P2.1 |
| `packages/lib/src/services/pageforge/portfolio/formatter.ts` | 84 lines, five formatters. Only `referralFormatter` is used, by one repository. The repositories `education.ts`, `experience.ts` and `project.ts` define their own copies of three others | P2.2 |
| `packages/lib/src/services/pageforge/portfolio/resource-manager.ts` | 47 lines. No importer in the repository | P2.3 |
| `packages/lib/src/services/profile/cv-{file,import,library}.ts` | CV upload checks, drafts and saved versions. `index.ts` in the same folder does not import them. Only `cv-library.ts` and its test import `./workspace-client` | P3.1 |
| `packages/lib/src/services/notifications/` | Only fitness reminders. Its public names are already `fitness-notifications` and `fitness-reminders` | P3.2 |
| `packages/lib/src/services/management/index.ts` | Only managed portfolios. Its public name is already `managed-portfolios` | P3.2 |
| `packages/lib/src/db/migrations/convert-v1-workspace.ts:4` | Imports `ScheduleService`. `db/seed.ts` and `services/workspace/index.ts` need the conversion | P2.4 |
| `packages/assistant/src/chat/portfolio-stream.ts` | Browser code (`"use client"`) beside the server entry `chat/index.ts`. Public name: `@internal/assistant/stream-client` | P4.1 |
| `public-packages/devtools/mystudio/configs/.dependency-cruiser.cjs` | Holds the import rules. No rule covers the layers inside lib or the browser code in assistant | P2.4, P4.2 |

### Contracts and excerpts

`packages/lib/src/services/pageforge/errors.ts:1`

```ts
export class PageForgePersistenceError extends Error {
  constructor(public readonly code: string) {
    super("PageForge draft operation failed");
  }
}
```

`packages/lib/src/services/pageforge/drafts.ts:10` re-exports it, and apps use that export. Keep it:

```ts
export { PageForgePersistenceError } from "./errors";
```

Allowed folders in `repo-cli.json`:

```json
"sourceFolders": {
  "packages/pageforge/src": ["catalog", "document", "editor", "renderer"]
}
```

### Patterns to follow

- `packages/lib/src/repositories/profile/contract.ts` holds the profile errors, and services import them from there. Put the PageForge error in the repository layer the same way.
- `pageforge-renderer-without-editor` in the dependency rules shows the format: `comment`, `from`, `name`, `severity`, `to`.
- `packages/lib/src/repositories/pageforge/portfolio/experience.ts:69` keeps its formatter below the repository class. Do the same for referrals.

### Callers and side effects

- `services/pageforge/errors.ts` is imported by `repositories/pageforge/{drafts,collections,domains,releases}.ts`, `services/pageforge/save-page.ts` and `services/pageforge/drafts.ts`.
- `repositories/management` is imported by `services/management/index.ts:13` and `services/profile/index.ts:6`. `repositories/notifications` is imported by `services/notifications/index.ts:22` and mocked in its test on line 26.
- `chat/portfolio-stream.ts` is imported by `chat/ui/PortfolioVisitorChat.tsx:5`, its own test, `package.json:16` and `README.md:14`.
- The CV files and the two renamed folders are used outside lib only through `package.json` exports, so only the export targets change.
- 12 lib exports have no user outside lib: `workspace`, `workspace-access`, `schedule`, `scheduling`, `agenda`, `meal`, `meal-planning`, `shopping-list`, `weekly-planning`, `fitness-reminders`, `portfolio-formatter` and `resource-manager`. Lib uses most of the code itself through relative imports. `docs/architecture.md:30` uses `services/workspace` as an example.
- `workspace-defaults` is used by one assistant test. Keep it.
- After catalog or export changes run `pnpm generate:catalogs`. After `.agents/rules.yaml` changes run `pnpm generate:agents-md`.

### Rules that apply

- Import names have at most two segments after the package name ([AGENTS.md](../../AGENTS.md)).
- Lib groups domains inside service and repository layers. Assistant groups by feature, then role ([conventions](../../docs/conventions.md)).
- Only lib may import `src/db` or `src/repositories`. The rule `no-lib-persistence-imports` checks this.
- `@internal/*` changes need no changeset. The devtools change in P1.3 does.

### Commands already run

| Command | Observed result |
| --- | --- |
| `pnpm exec vitest run packages/lib/src` | 35 files, 171 passed, 4 skipped |
| `pnpm exec vitest run --project @internal/assistant` | 31 files, 126 passed |
| `pnpm exec tsc --noEmit -p .` in both packages | Exit 0 |
| `pnpm check:exports` | Exit 0 |
| The three proposed import rules, from a temporary config | 6 errors, all in lib: 5 repository imports and `convert-v1-workspace.ts`. The assistant rule found none |
| Catalog names compared with exports in every package | lib has 30 wrong names. `@internal/utils` has 2 (`i18n`, `types`) and 2 wrong paths. `@mystudio/ui/name` is a template example. Other catalogs are clean |

### Ruled out and unknown

- **Putting screens, models and rules in separate top folders in assistant.** Each feature is small and already split into `ui`, `state` or server files. This would touch every import for little gain.
- **Merging `meal`, `schedule`, `task` and `workspace` into `fitness` in lib.** Fitness is their main user today, but the calendar and workspace ideas are shared. Decide when the fitness app starts.
- **Moving `db/migrations` into services.** `db/seed.ts` also needs it, so this only moves the wrong-direction import. Use one named exception.
- **Moving UI folders.** The design categories match the Figma library. The others (`cv`, `jobs`, `platform`, `portfolio`, `studio`, `seo`, `theme`, `icons`, `motion`, `hooks`, `utils`, `assets`, `styles`) each have a clear owner. `utils` contains two Figma helper files that several `.figma.ts` files share, which is fine.
- **Unknown:** whether the fitness assistant is still wanted. `@internal/assistant/fitness` and `/fitness-context` have no users. The plan keeps them. The product owner can settle it.

### Checksums

```text
58304f4418b6e4cde89c1ce87ebb6cbab9286e88  packages/lib/package.json
94a0226c5c4af5f6b3894a724743a1ebec07b04b  packages/lib/catalog.guide.md
d012f915de1d95c12bfb6978324c24ba648b3a9e  packages/lib/vitest.config.mts
1642481ec099912521165a4c9e091f450bffc301  packages/lib/src/services/pageforge/errors.ts
ceaa39704668f60ac8454b9a54f2df6328d0b5e3  packages/lib/src/services/pageforge/portfolio/formatter.ts
c882aff6c5e7b6164d229d4eb53638189bef548b  packages/lib/src/services/pageforge/portfolio/resource-manager.ts
20f21159f46e062a6192bd9ca4d6034b0c1e5d5c  packages/lib/src/repositories/pageforge/portfolio/referral.ts
bfa26054d493fd3a90f8020f38af1a188e328c95  packages/lib/src/services/profile/index.ts
0b689681c1854f0225c222078a8feb58a1a8c745  packages/lib/src/services/profile/cv-library.ts
8ecb23261ce4c1b11cfb47e643a89ff3325002f9  packages/lib/src/services/management/index.ts
453b6a096c95d85ecf8495b59e101420790a33a9  packages/lib/src/services/notifications/index.ts
c3a6df6d4a777bfb7b56458a7f906e8311d3376b  packages/lib/src/db/migrations/convert-v1-workspace.ts
4536fd804a7e0f53a2d1937f71feb4695df3e77d  packages/assistant/package.json
e53358fdfc58a31e47a8ef64134735e3b2614e1d  packages/assistant/src/chat/portfolio-stream.ts
412a9e7cd55e6c22ba4741d85c5ed17ef85b1c81  public-packages/devtools/mystudio/configs/.dependency-cruiser.cjs
40ec9b7d19c1100a18fa03a88c77ced69680f092  repo-cli.json
```

## Design

### Lib after the change

```text
packages/lib/src
├── db/                     clients, tables, seeds, old workspace conversion
├── repositories/           reads and writes data. Never imports services
│   ├── fitness-notifications/   (was notifications)
│   ├── managed-portfolios/      (was management)
│   ├── pageforge/               gains errors.ts
│   ├── profile/
│   └── workspace/
└── services/               checks who may act, then does the work
    ├── cv/                      (new: three CV files from profile)
    ├── fitness-notifications/   (was notifications)
    ├── managed-portfolios/      (was management)
    └── account, calendar, companion, fitness, jobs, meal, pageforge,
        profile, rate-limiter, schedule, task, workspace
```

### Assistant after the change

Only `portfolio-stream.ts` and its test move, into `chat/state`. Browser code then lives in `ui`, `state` and `companion`. All other folders hold server code.

### Import rules

| Rule | Files checked | Must not import |
| --- | --- | --- |
| `lib-repositories-without-services` | `packages/lib/src/repositories/`, not tests | `packages/lib/src/services/` |
| `lib-db-without-services` | `packages/lib/src/db/`, not tests or `migrations/convert-v1-workspace.ts` | `packages/lib/src/services/` |
| `assistant-browser-without-models` | `chat/ui`, `chat/state`, `studio/ui` and `companion` in assistant, not tests or stories | `packages/lib/`, and in assistant: `generation`, `cv`, `fitness`, `jobs`, `chat/replies`, `chat/visitor`, `chat/index`, `studio/index`, `studio/portfolio-edit`, `studio/free-chat`, `studio/pageforge-proposal` |

## Steps

### Step 1: Fix the information agents read

**Paths:** `packages/lib/vitest.config.mts`, `packages/lib/catalog.guide.md`, `packages/utils/catalog.guide.md`, `public-packages/devtools/catalog/`, `.changeset/`.

**Work:** Rename the test project to `@internal/lib`. Rewrite the lib catalog tables from `package.json` exports, and remove `src/types` and `src/schemas`. Fix the two utils names. Then make `check:catalogs` fail when a catalog names an import missing from `exports` or a `src/` path that does not exist. Write its test first with a wrong name and a wrong path. Skip the template block in the UI guide.

**Accept when:** `pnpm exec vitest run --project @internal/lib` runs 35 files. The new check reports the old lib guide and passes on the new one.

### Step 2: Fix the import direction and remove unused lib code

**Paths:** `packages/lib/src/{repositories,services}/pageforge`, `packages/lib/package.json`, the dependency rules, `docs/architecture.md:30`.

**Work:**

1. Add the two lib rules and record the six errors.
2. Move `errors.ts` to `repositories/pageforge/errors.ts` and update its six importers. `services/pageforge/drafts.ts` keeps re-exporting the error.
3. Move `referralFormatter` and its `ReferralForGpt` type into `repositories/pageforge/portfolio/referral.ts`, with its output text unchanged. Delete `formatter.ts` and `resource-manager.ts`.
4. Remove the 12 unused exports. In `docs/architecture.md:30`, use `services/fitness` as the example instead of `services/workspace`.

**Accept when:** `pnpm check:imports` and `pnpm check:exports` exit 0 with the new rules on.

### Step 3: Make lib folder names match their public names

**Paths:** The folders in the lib tree above and `packages/lib/package.json`.

**Work:** Move with `git mv` semantics, tests included. Update relative imports, `vi.mock` paths and export targets. Public import names do not change, so no app file changes.

**Accept when:** Lib tests report the same totals as the baseline and `git diff --name-only` lists no app source file from this step.

### Step 4: Separate browser code in assistant

**Paths:** `packages/assistant/src/chat`, `packages/assistant/{package.json,README.md}`, the dependency rules.

**Work:** Move `portfolio-stream.ts` and its test to `chat/state`. Point `./stream-client` at the new path and update the import in `PortfolioVisitorChat.tsx`. Add the assistant rule. Prove it works by temporarily importing `../../generation/provider` in `chat/ui/copy.ts`, then remove the import.

**Accept when:** The rule fails on the temporary import and passes without it. Assistant tests stay at 126 passed.

### Step 5: Turn on the folder check

**Paths:** `repo-cli.json`, `docs/conventions.md:322-330`, `.agents/rules.yaml`, `packages/assistant/README.md`, `.agents/skills/repo-development/workflows/{lib,assistant}.md`.

**Work:** Add these lists. `__mocks__` is always allowed.

```json
"packages/assistant/src": ["chat", "companion", "cv", "fitness", "generation", "jobs", "studio"],
"packages/lib/src": ["db", "repositories", "services"],
"public-packages/ui/src": ["actions", "assets", "blocks", "cards", "chat", "collections", "cv", "displays", "editors", "effects", "feedback", "forms", "hooks", "icons", "jobs", "layout", "motion", "navigation", "overlays", "planning", "platform", "portfolio", "sections", "seo", "socials", "studio", "styles", "theme", "typography", "utils"]
```

Write each rule once in `docs/conventions.md`. Other files link to it.

**Accept when:** A temporary file in a `helpers` folder fails `pnpm check:conventions:errors` in each package, and the check passes after its removal.

## Verification

| Check | Command | Result |
| --- | --- | --- |
| Lib and assistant tests | `pnpm exec vitest run --project @internal/lib --project @internal/assistant` | Not run |
| Devtools tests | `pnpm exec vitest run --project @mystudio/devtools` | Not run |
| Types | `pnpm check:types` | Not run |
| Boundaries and catalogs | `pnpm check:architecture`, `pnpm check:exports`, `pnpm check:catalogs` | Not run |
| Docs | `pnpm check:docs`, `pnpm check:links`, `pnpm check:agents` | Not run |
| Builds | `pnpm build:devstudio`, `pnpm build:devportfolio` | Not run |
| Everything, once at the end | `pnpm verify` | Not run |

## Risk and rollback

- **Low risk for users.** No database, permission or screen changes. The main risk is a missed import path, which typechecks and builds catch. Stale `vi.mock` paths can pass silently, so compare test totals with the baseline.
- **Overlap.** Assistant has staged work from another session. Run Step 4 after that work is committed, or check `git status` first.
- **Rollback.** Each step stands alone and can be reverted by itself. Commit only when asked.
- **Deleting code.** Step 2 deletes two files with no users except `referralFormatter`, which moves first.

## Execution checklist

- [x] **P1.1** Rename the lib test project to `@internal/lib`.
- [x] **P1.2** Correct the lib and utils catalogs.
- [x] **P1.3** Make `check:catalogs` reject imports and paths that do not exist.
- [ ] **P2.1** Move the PageForge error into the repository layer.
- [ ] **P2.2** Move `referralFormatter` and delete `formatter.ts`.
- [ ] **P2.3** Delete `resource-manager.ts` and remove the 12 unused exports.
- [ ] **P2.4** Turn on the two lib import rules.
- [ ] **P3.1** Move the CV files to `services/cv`.
- [ ] **P3.2** Rename the notification and management folders.
- [ ] **P4.1** Move the chat stream client to `chat/state`.
- [ ] **P4.2** Turn on the assistant import rule and prove that it fails.
- [ ] **P5.1** Add the folder lists for assistant, lib and ui.
- [ ] **P5.2** Update the docs, then run the verification table.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | vitest run --project @internal/lib: 35 files, 171 passed, 4 skipped. No @mystudio/lib name remains in the config. |
| P1.2 | All 49 lib exports are listed with real source paths; utils drops i18n and types and adds 3 exports. check:catalogs, check:docs and check:links exit 0. |
| P1.3 | New tests failed first, then catalogs.test.ts passed 30 of 30. The check rejected the old lib guide and passes on the corrected ones. devtools tsc exits 0. Changeset added. |
