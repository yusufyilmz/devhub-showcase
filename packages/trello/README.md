# @shared/trello

Trello board screens, API services and client state for DevHub Showcase. See the [package catalog](CATALOG.md) for exports and source locations.

## Studio setup

1. Set `TRELLO_API_KEY` and `TRELLO_API_TOKEN` in the Studio server environment. Use a token with read and write access for the connected Trello account. See the [environment example](../../apps/my-dev-studio/.env.example).
2. Set `TRELLO_WORKSPACE_ID` to choose where new boards are created. If omitted, Trello chooses the connected account's default destination.
3. Sign in as a platform administrator and open [Trello boards](http://localhost:3001/studio/trello) from the Studio profile menu. Create a private board with starter lists or an empty layout, or select **Open board** for an existing board. Use **Open in Trello** for member management and other board settings.

Studio requires administrator access on the server. It checks access to the open board and verifies that targeted cards and lists belong to it before applying changes. Keep the integration credentials on the server. For preview checks, use a disposable Trello board and follow the [manual checklist](../../docs/testing/manual-testing.md#trello).

## Package entry points

| Import | Use |
| --- | --- |
| `@shared/trello/service` | `TrelloService` for direct, server-side Trello API access. Its domain services cover boards, lists, cards and members. |
| `@shared/trello/pages` | `TrelloBoardDirectory`, `TrelloBoardCreateForm` and `TrelloBoardWorkspace` for app-supplied data and server actions. |
| `@shared/trello/board-creation` | Board form parsing, validation limits and Trello board links. |
| `@shared/trello` | Shared types, services, hooks and the Zustand board store. |

The Studio [board route](../../apps/my-dev-studio/src/app/studio/trello/boards/%5BboardId%5D/page.tsx) loads the board, open lists and cards on the server. It passes those records and board-scoped actions to [TrelloBoardWorkspace](src/components/pages/TrelloBoardWorkspace.tsx). The workspace reads comments on demand and posts them as Trello card comments. Use the [Studio actions](../../apps/my-dev-studio/src/app/studio/trello/boards/%5BboardId%5D/actions.ts) as the example for binding the package screens to app authorization and credentials.

## Existing client integrations

- [useTrelloBoards](src/hooks/useTrelloBoards.ts) uses `TrelloApiService` and the Zustand board store. It uses `@shared/runtime/notifications` for toasts. Error toasts are on by default and success toasts are opt-in. [useTrelloBoardView](src/hooks/useTrelloBoardView.ts) returns loading and error state for list and card operations.
- The `TrelloBoardPageSSR` export seeds the client store from an initial board, lists, cards and members. The app supplies that initial data. Studio uses `TrelloBoardWorkspace` for its board route.
- Older article-linked cards may store metadata in Trello custom fields or a block in the card description. The [metadata reader](src/components/integration/TrelloArticleComments.tsx) tries custom fields first, then uses the [description parser](src/utils/articleMetadata.ts). Studio comments are read from and written to the Trello card.

## API troubleshooting

The [direct API client](src/services/TrelloClient.ts) makes up to two retries with a random delay after an HTTP 429. Use the request ID and HTTP status from its logs when investigating failures. Keep credentials, member emails and raw response bodies out of logs.

## Checks

From the repository root, run the package checks with stubbed Trello requests.

```sh
pnpm --filter @shared/trello lint
pnpm --filter @shared/trello typecheck
pnpm --filter @shared/trello test
```
