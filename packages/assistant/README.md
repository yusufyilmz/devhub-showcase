# Shared assistant workflows

`@shared/assistant` runs assistant workflows, formats CV content, and generates PDFs. Apps bind sessions, environment settings, and transport. The package composes `@shared/ui` controls into chat screens and guides. The owner editor uses PageForge’s portfolio writing tools and proposal comparison. Keep client imports separate from model and provider code. Use the shallow imports listed in the [package catalog](CATALOG.md).

| Source | Responsibility |
| --- | --- |
| `src/chat/ui` | `@shared/assistant/chat/ui` supplies the home launcher, visitor screen, referral popup and premium dialog |
| `src/studio/ui` | `@shared/assistant/studio/ui` supplies Studio chat, owner proposal review, preference commands and the AI profile inspector |
| `src/companion` | `@shared/assistant/companion` builds guides from the feature lists in `@shared/config` |
| `src/companion/ui` | `@shared/assistant/companion/ui` connects tips, progress and notices to the shared avatar and guide |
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

## Integration boundaries

- MyDevStudio owns [access and billing adapters](../../apps/my-dev-studio/src/features/assistant), routes, Server Actions and the signed-in workspace. It passes profile snapshots, actions, account controls and published source links to the UI.
- Import the three `/ui` entries from React code. Use `@shared/assistant/chat`, `@shared/assistant/studio` and `@shared/assistant/jobs` for server workflows. Provider clients and PDF code stay out of the browser.
- Visitor history uses `@shared/runtime/storage` and is scoped to the portfolio and revision. The main portfolio streams answers. Premium portfolios use an injected Server Action.
- The [companion service](../lib/src/services/companion/index.ts) verifies the user and request origin and stores progress. Guide actions come from local code. A remote feature record can supply copy and progress only.

## MyDevStudio chat ownership

The [shared chat components](../ui/src/chat) provide the controls for these workflows.

| Legacy folders | Current owner |
| --- | --- |
| `agent-companion` | `@shared/assistant/companion/ui` composes the avatar, tips and feature guide |
| `chat-launcher`, `chat-section`, `assistant-chat` | `@shared/assistant/chat/ui` owns the launcher, referral flow and visitor dialogs |
| `studio-chat-screen` | Studio and visitor chat share [ChatScreen](src/chat/ui/ChatScreen.tsx) |
| `chat-window`, `chat-composer`, `chat-bubble` | [Current UI](../ui/src/chat) provides ChatWindow, ChatInput and ChatBubble |
