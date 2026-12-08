# Shared assistant workflows

`@shared/assistant` runs assistant workflows, formats CV content, and generates PDFs. Apps bind sessions, environment settings, and transport. User interfaces live in the apps and `@shared/ui`. Use the shallow imports listed in the [package catalog](CATALOG.md).

| Source | Responsibility |
| --- | --- |
| `src/chat/visitor` | Main and premium visitor chat, portfolio context, and model tests |
| `src/chat/replies` | Reply classification, prompts, referrals, and summaries |
| `src/chat/portfolio-stream.ts` | Browser streaming through `@shared/assistant/stream-client` |
| `src/generation` | Provider client, token budgets, and structured generation used across features |
| `src/cv/import` | Extraction of a CV draft for review |
| `src/cv/model` | Preparing and formatting CV content for assistants |
| `src/cv/pdf` | Preparing and rendering PDFs and their HTTP responses |
| `src/studio/portfolio-edit` | Owner draft proposals and selected-source writing |
| `src/studio/pageforge-proposal.ts` | PageForge draft proposals |
| `src/fitness`, `src/jobs` | Fitness proposals and job workflows |

The PDF template is in [templates/cv.json.hbs](templates/cv.json.hbs). Shared request and document contracts live in `@shared/types`. Proposals remain drafts until their owners review and save them.
