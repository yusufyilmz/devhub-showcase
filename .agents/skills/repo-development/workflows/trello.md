# Trello boards

Trace the interaction to `packages/trello/src`. Check `packages/trello/package.json` for public imports. For app access or configuration inspect `apps/my-dev-studio/src/features/boards`.

1. Find screens under `components/pages`, board layout in `components/board`, card UI in `components/cards` and comments in `components/integration`. Reuse shared controls and tokens. Keep board-specific layout and stories beside the screens.
2. Follow the hook into `stores/trelloStore.ts` or `stores/commentStore.ts`, then the relevant operation in `services`. Check `services/TrelloClient.ts` for transport and HTTP 429 backoff. Preserve existing permission scopes. Integration credentials do not authorize Studio access.
3. Keep board state independent of portfolio drafts. Keep secrets server-side. Never add public credential variables or log tokens, member emails or response bodies. A presentation change requires no new provider permissions.
4. Run `pnpm --filter @shared/trello lint`, typecheck the package and test the affected behavior with stubbed fetch and fictional boards. Include ordering, denied access, retries and recovery when those paths change.
