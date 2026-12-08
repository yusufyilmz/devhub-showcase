---
name: developing-trello-package
description: "Change Trello board screens, client services, card and list
  operations, comments, hooks or Zustand state."
---

# Trello boards

Find the owning service, store or screen in the [Trello map](references/map.md). Use the [manifest](../../../packages/trello/package.json) for public imports. Reuse shared controls and tokens, with board-specific layout in the package. Colocate stories with screens.

Keep board state separate from portfolio drafts. The app authorizes access to its screens. Trello credentials grant integration access only. Preserve sanitized client logs, HTTP 429 backoff and existing scopes. Keep secrets server-side and exclude tokens, member emails and raw response bodies from logs. A UI change needs no additional Trello permissions.

Run the package's typecheck and lint, and run affected Vitest tests with stubbed fetch. Use fictional board data in stories and tests.
