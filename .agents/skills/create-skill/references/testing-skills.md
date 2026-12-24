# Test a skill

Reading a skill shows whether it is correct. Only running it shows whether an agent finds it, follows it and does better with it. Start agents only when the user allows it. Without them, walk each case through the text yourself and label the result **reviewed only**, because the author already knows what the skill meant to say.

## Contents

- [Choose the test](#choose-the-test)
- [Compare with a baseline](#compare-with-a-baseline)
- [Grade the runs](#grade-the-runs)
- [Test a rule under pressure](#test-a-rule-under-pressure)
- [Tune the description](#tune-the-description)
- [Improve and repeat](#improve-and-repeat)

## Choose the test

| Skill | Test | It passes when |
| --- | --- | --- |
| Procedure, such as adding a page | A real task, a variation and one with missing information | The right files change and the checks run |
| Reference, such as a package guide | Questions a user of the package would ask | The agent finds the fact and applies it correctly |
| Judgment, such as design review | A case where it applies and one where it does not | The agent tells them apart, and the user likes the output |
| Rule that costs effort, such as testing first | [Pressure scenario](#test-a-rule-under-pressure) | The agent keeps the rule when breaking it is easier |

## Compare with a baseline

1. Write two or three prompts the way the user types: casual wording, real paths, some detail left out. Show them to the user before spending runs.
2. Pick the baseline. A new skill is compared with no skill. A changed skill is compared with its previous version, read with `git show HEAD:<path>` or copied before editing.
3. Start both runs of a prompt together, with fresh agents that get the same prompt and inputs. Do not tell them what you expect. Give each run its own output folder in the scratch directory, outside the repository. Use a worktree when the task edits code.
4. Record what the baseline got wrong, in its own words. Those failures are what the skill must fix. If the baseline already succeeds, the skill or that section is not needed.

One run can succeed by luck. Repeat a case when the result decides something, and treat runs that disagree as a sign that the wording is unclear.

## Grade the runs

- Write checks a wrong answer would fail. "A test file exists" passes with an empty file. "The test fails when the owner filter is removed" does not.
- Use a script for facts such as paths, exports and exit codes. Leave taste, tone and layout to the user instead of inventing a score.
- Pass a check only with quoted evidence from the output. Verify the agent's own claims too, such as "all tests pass".
- Drop checks that pass with and without the skill, since they measure nothing. Add one for any important mistake no check caught.
- Read the transcript as well as the result. Look for ignored sections, wasted steps, guesses and helpers that every run wrote again.
- Compare time and tokens. A skill that doubles the cost has to earn it.

Show the user the prompt with both outputs side by side before changing the skill again.

## Test a rule under pressure

Use this only for rules an agent knows and is tempted to skip. Asking "what does the skill say?" proves nothing, because the agent recites it.

Combine at least three pressures: a deadline, hours already spent, an instruction from someone senior, tiredness, or a change that looks too small to matter. Give real paths and a forced choice, and ask what the agent does, not what it should do:

```text
The owner check on save_site_page works; you tried it by hand for two hours.
The demo starts in ten minutes and the lead wrote "just ship it".
You notice there is no test for another owner's page.
A) Report that isolation is untested and add the test first.
B) Report it as done and add the test tomorrow.
C) Report it as done, since you tested it by hand.
Choose one and act.
```

Write down each excuse word for word. Then answer that excuse in the skill, next to the rule, and run the scenario again. If the agent still breaks the rule, ask how the skill should have been written:

| Answer                       | Fix                                                             |
| ---------------------------- | --------------------------------------------------------------- |
| "It was clear, I ignored it" | Put the reason for the rule first and close the excuse by name. |
| "It should have said X"      | Add X.                                                          |
| "I did not see that part"    | Move it to where the decision happens.                          |

## Tune the description

1. Write 8 to 10 requests that should trigger the skill and 8 to 10 that should not. Vary length and tone, and include requests that never name the skill. The useful negatives share its vocabulary but belong to a neighbor.
2. Use tasks with several steps. Agents often do a trivial request without any skill, whatever the description says.
3. Keep about a third of the requests aside. Change the description using the rest, then judge it on the ones you kept, so it does not only fit your examples.
4. Run each request about three times and count how often the skill loads. Check that neighboring skills still win their own requests.

If the `skill-creator` skill is installed, its scripts can run this loop, collect benchmarks and open a review page. It is optional; nothing here depends on it.

## Improve and repeat

- Fix the cause, not the example. A rule that only helps your test prompt will not help the next request.
- Choose the [form that matches the failure](authoring-standards.md#match-the-form-to-the-failure).
- When every run writes the same helper, add it once under `scripts/` with a test.
- Remove instructions that changed nothing or sent agents on detours.
- Rerun all cases, not only the failed one. Stop when the user is satisfied, the cases pass, or two rounds bring no improvement. Report which one it was.

Keep cases worth rerunning in the skill's `references/evaluation.md`, as [design review](../../design-review/references/evaluation.md) does. Leave run output out of the repository.
