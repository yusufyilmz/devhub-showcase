# Trello boards

Start with the [Trello integration guide](../../../../packages/trello/README.md). Check `packages/trello/package.json` for public imports.

1. **Studio.** Trace `apps/my-dev-studio/src/app/studio/trello/boards/[boardId]` from `page.tsx` to `TrelloBoardWorkspace` and the bound `actions.ts`. Preserve the administrator and open-board checks in `src/features/boards/services/get-board-access.ts` within the app. Check card and list membership on the server, including comment access. Test cross-board rejection in `actions.test.ts`.
2. **Existing client integrations.** Under `packages/trello/src`, follow the relevant hook into `stores/trelloStore.ts` or `stores/commentStore.ts` and `services`. Article comments in `components/integration` have their own metadata path. Check `services/TrelloClient.ts` for HTTP 429 backoff. Reuse shared controls and tokens, with stories beside screens.
3. Keep board state independent of portfolio drafts. Trello credentials grant no Studio access. Preserve permission scopes and keep secrets server-side. Never add public credential variables or log tokens, member emails or response bodies. A presentation change requires no new provider permissions.
4. Run `pnpm --filter @internal/trello lint`, typecheck the package and test the affected behavior with stubbed fetch and fictional boards. Include ordering, denied access, retries and recovery when those paths change.
