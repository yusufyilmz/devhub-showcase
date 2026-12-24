# Standards for repository skills

## Frontmatter

`SKILL.md` starts at byte one with YAML frontmatter:

```yaml
---
name: example-skill
description: Create example outputs for a recurring repo task. Use when asked to perform this task, improve its output or check its result.
---
```

| Field | Rule |
| --- | --- |
| `name` | Matches the folder. 1–64 lowercase letters or digits with single hyphens. Quote names YAML reads as numbers or booleans. |
| `description` | Nonblank string up to 1,024 characters. |
| `compatibility` | Optional, 1–500 characters. |
| `license`, `allowed-tools` | Optional strings. Quote numeric metadata values. |
| `disable-model-invocation` | Optional. When `true`, Claude Code runs the skill only when the user types its name. Keep the existing value unless asked. |

Preserve fields that belong to another host, including `agents/openai.yaml`.

## Description

The description is all an agent sees when choosing a skill, and long skill lists cut it short. Put the strongest triggers first.

- Start with "Use when" or a few words on the subject, then name the situations, files, commands, error messages and everyday words a user would type. Write in the third person.
- Agents tend to skip skills that would have helped. Include requests that need the skill without naming it.
- Leave the steps out. An agent that reads a summary of the procedure may follow the summary and never open the skill.
- If a neighboring skill is easily confused with it, name the neighbor and what belongs there.
- Everything about when to use the skill belongs here. The body is read only after the choice is made.

| Description | Problem or strength |
| --- | --- |
| "Helps with billing." | No trigger |
| "Use for billing. Reads the webhook, checks the signature, then updates the plan." | The steps replace the skill |
| "Use when Stripe checkout, webhooks, plan changes or premium access fail or need changing, including duplicate events. For prices shown on a page, use repo-ui." | Situations, symptoms and a boundary |

Name a new skill after the action or subject a user would mention, such as `developing-page`. Keep the name of an existing skill, because routes and links depend on it.

## Depth

An agent with no context should be able to do the task correctly from the skill and the files it names. Include each of these:

| Section         | What it holds                                                                 |
| --------------- | ----------------------------------------------------------------------------- |
| Boundary        | What the area owns, what it does not and who does                             |
| Read first      | Source, contracts and docs, with when each matters                            |
| Map             | Real files and symbols, each with its job and what it must not do             |
| Procedure       | Numbered steps for each kind of change, including companion edits and callers |
| Rules and traps | Each constraint with its reason, limits, defaults and failure behavior        |
| Example         | One real, complete example from this repository                               |
| Verify          | Exact commands, tests to extend, cases to cover and manual checks             |
| Related skills  | Neighbors and when to switch                                                  |

This table fits package and feature skills. For a skill about judgment, replace the map with signs that it applies and signs that it does not. For a rule agents are tempted to skip, add the excuses seen in testing and the answer to each.

If a section does not apply, remove it and say why in the handoff. Take facts from the current source, not from memory or file names. Write the rule itself where the reader has to act on it, then link to its owner for the rest. A link alone hides the rule from a reader who does not open it.

## Files

- `SKILL.md` covers the common case: boundary, map, steps, rules, how to verify and when to stop. Keep it within 500 lines. When it passes 20,000 bytes, about 240 lines of our prose, move detail into linked files instead of cutting it.
- `references/` holds facts needed for some tasks. `workflows/` holds longer procedures. Say in `SKILL.md` when to open each one. Delete scaffolded files you did not fill.
- When a skill covers alternatives, such as several providers, keep the choice in `SKILL.md` and give each alternative its own file, so an agent reads only one. Start a linked file longer than 300 lines with a table of contents.
- Link skills and files with normal Markdown links and say whether the reader must open them. An `@path` reference loads the whole file at once.
- For workflows that modify files or external data, specify the required authorization, when to stop and how to recover the affected work without overwriting other edits.
- `scripts/` holds deterministic work that agents would otherwise rewrite. Document inputs and failures, and colocate a test. Check `pnpm skills` for an existing command first.
- `assets/` holds templates and fixtures used in the output. Keep secrets, customer content and compiled binaries out.

## Skills that other apps install

`using-mystudio-ui`, `using-mystudio-services` and `developing-page` are also copied into apps such as Mezatonline, where this repository's files do not exist.

- `SKILL.md` and any shared workflow link only to files inside the skill's own folder and to the root `DESIGN.md`. Link `DESIGN.md` without a heading anchor, since headings differ between apps. `references/CATALOG.md` is generated from the package, here by `pnpm generate:catalogs` and in other apps by the install command. Name package files by their installed place, such as `docs/styling.md` in `@mystudio/ui`, and other skills by name.
- Put this repository's paths, callers, limits and commands in `references/host.md`. It is optional in other apps, so name it as text and write "if the folder has it". Keep the skill usable without it.
- Other apps get them with `pnpm exec devtools skills install <name>`. List every shared file in `sharedSkills` in [install.ts](../../../../public-packages/devtools/agents/skills/install.ts). Files not listed, such as `references/evaluation.md`, stay here. A change to a shared file needs a `@mystudio/devtools` changeset.
- The installed package can be older than the skill. Tell the reader to confirm new exports and props first.

## Match the form to the failure

Decide what goes wrong without the guidance, then pick its form. The wrong form can make the result worse.

| What goes wrong | Write | Avoid |
| --- | --- | --- |
| The output has the wrong shape | A template or an ordered list of its parts | A list of things not to do |
| A required part is missing | A named slot in the template the agent fills in | A reminder in the text nearby |
| The agent knows the rule and skips it | The rule, its reason and an answer to each excuse | "Prefer" and "consider" |
| The right action depends on the case | A condition the agent can check, such as "if the file exists" | A rule followed by exceptions |
| One exact sequence is safe | The exact command, or a tested script | A description of the command |
| Several approaches work | The goal, the limits and one recommended default | A fixed procedure, or a list of options without a choice |

Avoid "unless it matters" and similar endings. They hand the decision back to the reader.

## Writing

- Write instructions as commands: "Read the caller", not "The caller should be read".
- Explain why a rule exists. A reader who knows the reason can handle cases the rule did not foresee. Capital letters and repeated "must" are a sign that the reason is missing.
- Use one complete example from this repository instead of several partial ones. For a fixed output, show the input and the result.
- Describe the method, not the session that led to it.
- Use one name for each thing throughout the skill.
- Point to `--help` for long flag lists.
- State each rule once within a skill. Link to `AGENTS.md`, `docs/conventions.md` and the [workspace map](../../repo-architecture/references/workspace.md) instead of copying whole package guides that will drift.
- Leave out general knowledge the agent already has. Keep repository facts, traps and commands.
- Avoid dated status, ticket progress and local preview IDs. They go stale quickly.
- Write original text. Check the license before including outside material, and avoid runtime dependencies on upstream repositories or network access.
- A skill must do what its description says and nothing hidden. Never include credentials, ways around access checks or instructions that send data elsewhere.
- Mark quoted examples clearly and remove scaffold placeholders. The [project settings](../../../../repo-cli.json) list retired names and editor requirements.

## What the checks prove

`pnpm check:skills` validates frontmatter, links, size, placeholders and Markdown formatting. Run `pnpm test:agent-authoring` for the helper tests. It also warns above 800 lines or 20,000 bytes. It cannot show that a skill triggers, works in every runtime or gives correct advice.
