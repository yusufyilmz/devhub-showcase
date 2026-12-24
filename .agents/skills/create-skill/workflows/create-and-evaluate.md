# Create or refine a skill

## 1. Define the task

If the user says "turn this into a skill", take the steps, tools, corrections and output format from the conversation first. Ask only for what is still missing and would change the skill, such as an edge case, an example file or what counts as success.

Write down the outcome, the phrases a user would type, the expected output, the failure cases and what the skill will not do. When refining, read every file in the skill and list what is stale, repeated or missing before editing.

## 2. Write trigger cases

| Case | Example for a billing skill | Passing result |
| --- | --- | --- |
| Match | "the Stripe webhook runs twice, can you fix it" | The skill triggers and leads to the right files. |
| Near miss | "write the pricing page copy" | The skill stays out of the way. |
| Difficult | Existing files, a missing tool or incomplete evidence | Work is preserved and the gap is reported. |

Use realistic wording. Cases that are obviously unrelated prove nothing. Add a security case when the skill touches auth, ownership or production.

## 3. See what goes wrong without it

If you may start agents, run the cases before writing and record what fails. See [compare with a baseline](../references/testing-skills.md#compare-with-a-baseline). Otherwise use real evidence: corrections the user made, review comments or an earlier attempt. Write for those failures instead of imagined ones.

## 4. Write

Before writing, read the source, its callers, its tests and the owning docs. Note the files, symbols, limits and failure cases you find, because they become the skill's content. For a new skill, scaffold it, fill in every section of `SKILL.md` to the [depth standard](../references/authoring-standards.md#depth) and delete the files you do not need:

```sh
pnpm exec devtools skills scaffold short-skill-name --description "What it does. Use when ..."
```

Choose the [form for each instruction](../references/authoring-standards.md#match-the-form-to-the-failure) from what went wrong. Move detail into linked files only when it is not needed every time. Then reread the result as an agent with no context from this session. Wherever that agent would have to search or guess, add the fact.

## 5. Check

```sh
pnpm exec devtools check skills
pnpm exec devtools check docs
pnpm exec devtools check links
pnpm exec devtools check skills --audit
pnpm exec devtools skills symlink --dry-run
```

Run each changed helper’s tests directly, including any outside the root test script. Exercise the actual command on a fixture and check both its output and side effects.

`--audit` compares sizes and suggests overlaps. Read both passages before merging them, since some repetition is deliberate routing. Preview header and Markdown repairs with `pnpm exec devtools check skills --fix --dry-run`.

## 6. Test the behavior

Follow [test a skill](../references/testing-skills.md). Run each case with and without the skill when you are allowed to start agents. Otherwise read the cases against the text and label them **reviewed only**.

Judge the output: did it use real paths and commands, stay in scope, avoid extra work and report what it could not verify? If not, change the trigger or instructions and repeat. Finish one skill before starting the next, so a mistake is not copied into several.

## 7. Report

Name the files changed, checks run, trigger cases executed or reviewed, and remaining limits.
