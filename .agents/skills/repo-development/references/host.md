# repo-development in this repository

This is the MyStudio workspace. Read the [engineering conventions](../../../../docs/conventions.md).

## Decision map

For stored fields, start with [compatibility](persisted-fields.md). Open only the workflows for contracts that change.

| Change | Workflow |
| --- | --- |
| Routes, actions, screens, profile saves or editor recovery | [Studio](../workflows/studio.md) |
| Sign-in, sessions, origins or Google People API consent | [Auth](../workflows/auth.md) |
| Services, persistence, owner checks or Redis quotas | [Lib](../workflows/lib.md) |
| Browser hooks, chat state, storage and drafts | [Runtime](../workflows/runtime.md) |
| Visitor chat, prompts, model output, proposals, CV import or extraction | [Assistant](../workflows/assistant.md) |
| CV layout, visibility or downloads | [PDF](../workflows/cv-pdf.md) |
| Interface labels or locale | [i18n](../workflows/i18n.md) |
| Site URLs, portfolio templates, companion copy or defaults | [Config](../workflows/config.md) |
| Trello boards, cards or API | [Trello](../workflows/trello.md) |
| URL helpers, generic utilities or logging | [Utils](../workflows/utils.md) |

Use [business rules](../../repo-business/SKILL.md) for publication, access, transfers and CV visibility. Use the [skill map](../../../../AGENTS.md#package-and-app-skills) for UI, Storybook, sections and design. Use [repo-workflow](../../repo-workflow/SKILL.md) for setup, commands and failing checks. The [verification gates](../../../../AGENTS.md#verification-gates) apply.
