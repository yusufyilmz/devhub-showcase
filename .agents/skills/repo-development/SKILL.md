---
name: repo-development
description: Use when implementing or debugging MyDevStudio features across
  routes, auth, services, client state, assistant, CVs, translations, config,
  Trello or utilities, including changes that span packages.
disable-model-invocation: true
---

# Develop MyDevStudio

Follow root and scoped `AGENTS.md` and the [engineering conventions](../../../docs/conventions.md). Trace the requested behavior from each caller to its owner. Confirm the public export, implementation and nearest test before editing.

## Decision map

For stored fields, start with [compatibility](references/persisted-fields.md). Open only the workflows for contracts that change.

| Change                                                     | Workflow                            |
| ---------------------------------------------------------- | ----------------------------------- |
| Routes, actions, screens, profile saves or editor recovery | [Studio](workflows/studio.md)       |
| Sign-in, sessions, origins or consent                      | [Auth](workflows/auth.md)           |
| Services, persistence, owner checks or quotas              | [Lib](workflows/lib.md)             |
| Browser hooks, stores or draft storage                     | [Runtime](workflows/runtime.md)     |
| Chat, proposals, CV import or extraction                   | [Assistant](workflows/assistant.md) |
| CV layout, visibility or downloads                         | [PDF](workflows/cv-pdf.md)          |
| Interface labels or locale                                 | [i18n](workflows/i18n.md)           |
| Site URLs, companion copy or defaults                      | [Config](workflows/config.md)       |
| Trello boards, cards or API                                | [Trello](workflows/trello.md)       |
| Generic helpers or logging                                 | [Utils](workflows/utils.md)         |

Use the [skill map](../../../AGENTS.md#package-and-app-skills) for UI, Storybook, sections and design. See the [development workflow](../repo-setup/references/workflow.md) for setup and commands.

Use fictional fixtures and stub providers. Run focused tests, affected typechecks and the [verification gates](../../../AGENTS.md#verification-gates). Report results and gaps.
