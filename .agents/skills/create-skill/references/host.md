# create-skill in this repository

- `pnpm skills`, `pnpm check:skills`, `pnpm check:docs`, `pnpm check:links`, `pnpm fix:skills` and `pnpm generate:agents-md` are the root scripts for the commands in this skill. Skill routes live in [rules.yaml](../../../rules.yaml). Run `pnpm test:agent-authoring` for the helper tests.
- To change what new skills start with, edit the [templates](../../../../public-packages/devtools/agents/skills/templates) or [scaffold.ts](../../../../public-packages/devtools/agents/skills/scaffold.ts), not a second scaffolder. The checks are in [validate.ts](../../../../public-packages/devtools/agents/skills/validate.ts). Both ship in `@mystudio/devtools`, so add a changeset.
- [design review](../../design-review/references/evaluation.md) is an example of kept evaluation cases.
- Also link the [engineering conventions](../../../../docs/conventions.md) and [workspace map](../../repo-architecture/references/workspace.md) instead of copying them. [repo-cli.json](../../../../repo-cli.json) lists retired names and editor requirements.

## Skills that other apps install

The skills listed in `sharedSkills` in [install.ts](../../../../public-packages/devtools/agents/skills/install.ts) are copied into apps such as Mezatonline, where this repository's files do not exist.

- A shared file links only to files in its own skill folder, to other shared skills and to the root `DESIGN.md`. Link `DESIGN.md` without a heading anchor, since headings differ between apps. A link to another skill also installs that skill, so link it only when the reader needs its files and name it otherwise.
- `references/CATALOG.md` is generated from the package, here by `pnpm generate:catalogs` and in other apps by the install command. Name package files by their installed place, such as `docs/styling.md` in `@mystudio/ui`.
- Put this repository's paths, callers, limits and commands in `references/host.md`. It is optional in other apps, so name it as text and write "if the folder has it". Keep the skill usable without it.
- List every shared file in `sharedSkills`. Files not listed, such as `references/evaluation.md`, stay here. A change to a shared file needs a `@mystudio/devtools` changeset.
- The installed package can be older than the skill. Tell the reader to confirm new exports and props first.
