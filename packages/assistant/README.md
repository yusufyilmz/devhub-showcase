# Shared assistant workflows

`@internal/assistant` runs assistant workflows, formats CV content, and generates PDFs. Apps bind sessions, environment settings, and transport. The package composes `@mystudio/ui` controls into chat screens and guides. The owner editor uses PageForge’s portfolio writing tools and proposal comparison. Keep client imports separate from model and provider code. Use the shallow imports listed in the [package catalog](CATALOG.md).

| Source | Responsibility |
| --- | --- |
| `src/chat/state` | Browser chat store, history and pending prompt. Internal to the package |
| `src/chat/ui` | `@internal/assistant/chat/ui` supplies the home launcher, visitor screen, referral popup and premium dialog |
| `src/studio/ui` | `@internal/assistant/studio/ui` supplies Studio chat, owner proposal review, preference commands, the AI profile inspector and the `AssistantActions` context |
| `src/companion` | `@internal/assistant/companion` builds guides from the feature lists in `@internal/config` and stores companion layout, tips and activity |
| `src/companion/ui` | `@internal/assistant/companion/ui` connects tips, progress and notices to the shared avatar and guide |
| `src/chat/visitor` | Main and premium visitor chat, portfolio context, and model tests |
| `src/chat/replies` | Reply classification, prompts, referrals, and summaries |
| `src/chat/state/portfolio-stream.ts` | Browser streaming through `@internal/assistant/stream-client` |
| `src/generation` | Provider client, token budgets, and structured generation used across features. `design-model.ts` is the PageForge design-model interface with OpenAI and optional Anthropic adapters, cost estimates and the `comparison` runner |
| `src/cv/import` | Extraction of a CV draft for review |
| `src/cv/model` | Preparing and formatting CV content for assistants |
| `src/cv/pdf` | Preparing and rendering PDFs and their HTTP responses |
| `src/studio/portfolio-edit` | Owner draft proposals and selected-source writing |
| `src/studio/pageforge-proposal.ts` | PageForge draft proposals |
| `src/fitness`, `src/jobs` | Fitness proposals and job workflows |

The PDF template is in [templates/cv.json.hbs](templates/cv.json.hbs). Shared request and document contracts live in `@internal/types`. Proposals remain drafts until their owners review and save them. Browser code never imports models or providers; the folder and import rules are in [source folders](../../docs/conventions.md#source-folders).

## Integration boundaries

- Mystudio owns [access and billing adapters](../../apps/devstudio/src/features/assistant), routes, Server Actions and the signed-in workspace. It passes profile snapshots, actions, account controls and published source links to the UI.
- Import the three `/ui` entries from React code. Use `@internal/assistant/chat`, `@internal/assistant/studio` and `@internal/assistant/jobs` for server workflows. Provider clients and PDF code stay out of the browser.
- Visitor history lives in `src/chat/state` and is scoped to the portfolio and revision. `@internal/assistant/chat` holds server code and never exports browser chat state. The main portfolio streams answers. Premium portfolios use an injected Server Action.
- The [companion service](../lib/src/services/companion/index.ts) verifies the user and request origin and stores progress. Guide actions come from local code. A remote feature record can supply copy and progress only.

## Mystudio chat ownership

The [shared chat components](../../public-packages/ui/src/chat) provide the controls for these workflows.

| Legacy folders | Current owner |
| --- | --- |
| `agent-companion` | `@internal/assistant/companion/ui` composes the avatar, tips and feature guide |
| `chat-launcher`, `chat-section`, `assistant-chat` | `@internal/assistant/chat/ui` owns the launcher, referral flow and visitor dialogs |
| `studio-chat-screen` | Studio and visitor chat share [ChatScreen](src/chat/ui/ChatScreen.tsx) |
| `chat-window`, `chat-composer`, `chat-bubble` | [Current UI](../../public-packages/ui/src/chat) provides ChatWindow, ChatInput and ChatBubble |
