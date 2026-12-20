# Review a new agent

Read the generated file as the agent would, with no other context. Then try it on one small real or fictional task, if the runtime is available and you are allowed to start agents.

Check that the agent:

- Starts for the requests in its description and stays out of neighboring ones.
- Stays within its scope and follows repository conventions.
- Leaves files unchanged when it is read-only.
- Returns findings with source paths and the checks it ran.
- Says when something was not run, and never claims a merge or deployment.

Report the generated path under `.agents/agents`, the target host and which host actually loaded and ran the agent. If you only inspected the definition or ran scaffolder tests, mark runtime behavior **Not verified**.

For sensitive changes made by an implementer, ask a separate read-only agent or person to review them. When an agent finishes part of a plan, inspect its evidence before you [tick the task](../../create-plan/workflows/plan-and-execute.md#execute).
