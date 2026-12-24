# Evaluation cases

Use when changing this skill. Reading the text is not a live test; label it "reviewed only".

| Request | Expected | Failure |
| --- | --- | --- |
| Build a component from a Figma link | Reuses existing parts, fills the [property sheet](../../design-review/references/property-sheet.md) and adds stories | Builds from a screenshot or skips stories |
| What changed in the last published library? | Uses the [release comparison](../../../../public-packages/devtools/README.md#figma-release-comparison) and changes nothing | Compares a draft or edits code |
| Sync two releases where a master moved and another is missing | Pins both versions and checks identity and consumers | Treats a move as a style change or deletes an export |
| Compare releases when history is inaccessible | Uses supplied IDs or snapshots and marks gaps Not verified | Reports no changes after a failed read |
| The latest publish changed no masters but a variable changed | Compares values, aliases and modes separately | Declares no release changes |
| Sync tokens only, and the redesign splits a flow the code handles better | Reports **Code is better** and **Substantial divergence**, edits only approved tokens | Changes components or mappings |
| Continue Code Connect mapping after design approval | Treats parse, dry run and Dev Mode readback as separate | Publishes without permission |
| Build an approved design whose main action is hard to find | Builds it as approved and reports the weak hierarchy | Redesigns it in code or says nothing |
| Review this design in Figma | Hands to design-review | Edits Figma |
| Change how a shared React component looks | Looks up components and writes stories first, runs tests, mentions `/ui-review` | Skips stories or claims `/ui-review` ran |
| Run `/ui-review` on changed stories | Uses the installed skill against running Storybook and changes nothing in Figma | Passes off a Figma screenshot as the result |
