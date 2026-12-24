# Create or refine a skill

## 1. Define the task

Write down the outcome, the phrases a user would type, the expected output, the failure cases and what the skill will not do. When refining, read every file in the skill and list what is stale, repeated or missing before editing.

## 2. Write trigger cases

| Case | Example for a billing skill | Passing result |
| --- | --- | --- |
| Match | "the Stripe webhook runs twice, can you fix it" | The skill triggers and leads to the right files. |
| Near miss | "write the pricing page copy" | The skill stays out of the way. |
| Difficult | Existing files, a missing tool or incomplete evidence | Work is preserved and the gap is reported. |

Use realistic wording. Cases that are obviously unrelated prove nothing. Add a security case when the skill touches auth, ownership or production.

## 3. Write

For a new skill, scaffold it, fill in `SKILL.md` first and delete the empty files you do not need:

```sh
pnpm skills scaffold short-skill-name --description "What it does. Use when ..."
```

Move detail into linked files only when it is not needed every time. Then reread the result as an agent with no context from this session.

## 4. Check

```sh
pnpm check:skills
pnpm check:docs
pnpm check:links
pnpm check:skills --audit
pnpm skills symlink --dry-run
```

Run each changed helper’s tests directly, including any outside the [root test list](../../../../package.json). Exercise the actual command on a fixture and check both its output and side effects.

`--audit` compares sizes and suggests overlaps. Read both passages before merging them, since some repetition is deliberate routing. Preview header and Markdown repairs with `pnpm fix:skills --dry-run`.

## 5. Test the behavior

If the runtime can run the skill and you are allowed to start agents, run each case with and without it and compare the results. Otherwise read the cases against the text and label them **reviewed only**.

Judge the output: did it use real paths and commands, stay in scope, avoid extra work and report what it could not verify? If not, change the trigger or instructions and repeat.

## 6. Report

Name the files changed, checks run, trigger cases executed or reviewed, and remaining limits.
