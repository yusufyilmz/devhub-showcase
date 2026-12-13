# Storybook integration: separate design and implementation evidence

The Design Director owns visual direction and Figma craft. Official Figma skills own native editing. Storybook owns the running component/stories review. Do not copy, fork, or redefine the upstream `/ui-review` skill as a Figma review command.

Run `pnpm storybook` for the current library on port 6006. Use `pnpm storybook:old` on 6007 only for existing legacy consumers. With both running, select the target explicitly, for example `npx storybook tools --port 6006 test run <file>` from `apps/storybook-app`.

## Route by task

- **Figma-only review or polish:** inspect native frames, variants, theme variables and screenshots. Storybook may establish current shipped behavior or provide a visual reference if accessible. Do not require code edits, new stories or `/ui-review` just because Figma was edited. Record runtime parity as Not verified when unavailable.
- **React implementation or UI change:** read [repository rules](../../../../AGENTS.md), applicable package/app instructions and [Storybook development](../../developing-storybook-app/SKILL.md). Follow the Storybook-managed block in AGENTS.md rather than duplicating it elsewhere. Verify the installed Storybook version and available skills before invoking them.
- **Review existing implemented UI:** use the installed `/ui-review` skill with the affected stories and running Storybook as supported by its current instructions. Do not invent its output, invocation, or version requirements.

## Implementation sequence

1. Before editing a visual code file, invoke the available Storybook `/component-docs` and `/write-stories` skills as directed by the repository. Look up existing components and source props, reuse shared UI, and write or update stories for the changed component. If an installed skill is inaccessible, state that rather than simulating a slash command; follow the repository's verified local story conventions as far as possible.
2. Run the applicable targeted story tests using the repository's current command. The managed block documents `npx storybook tools test run [files...]` and `npx storybook tools test run --changed`; check installed version/tooling before running. For UI changes also run required local tests, typecheck, and applicable builds per AGENTS.md. Use safe fictional fixtures.
3. Inspect real rendered story states and representative consuming views. Compare to the approved Figma design where relevant. Screenshots do not prove keyboard, scroll, reduced-motion behavior, or test results; report each separately.
4. After a user-visible code change, follow AGENTS.md: inform the user "Use the /ui-review skill to see the changed components in Storybook". Invoke it when requested and available; do not assert successful execution without actual evidence.

## Handoff rules

Record current source/story paths, tested commands and outcomes, checked viewports/themes, known design drift, and missing evidence. Separate story test results from visual review results. Keep Code Connect mappings, Figma masters and React component APIs aligned only when the task explicitly includes that work. Do not modify or install an upstream skill without authorization.
