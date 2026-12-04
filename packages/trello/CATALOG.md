<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# Trello catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "board" --package @shared/trello --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/trello`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

Trello board UI and client services for `@shared/trello`. The package root exports services, hooks, stores, constants, and types. Board screens live under `src/components` and are not all re-exported from the root.

| Area         | Path                         | Use                                      |
| ------------ | ---------------------------- | ---------------------------------------- |
| Package root | `src/index.ts`               | Services, hooks, store, constants, types |
| Board        | `src/components/board`       | `TrelloBoard`, background, and sidebar   |
| Cards        | `src/components/cards`       | `TrelloCard`, list, and detail modal     |
| Integration  | `src/components/integration` | Card and article comments                |
| Layout       | `src/components/layout`      | `TrelloErrorBoundary`                    |
| Pages        | `src/components/pages`       | `TrelloBoardPage`                        |
| Local UI     | `src/components/ui`          | Board-local layout pieces                |

| Symbol                                     | Use                        |
| ------------------------------------------ | -------------------------- |
| `TrelloClient`, `TrelloService`            | Trello API access          |
| `TrelloBoardService`, `TrelloCardService`  | Board and card operations  |
| `TrelloListService`, `TrelloMemberService` | List and member operations |
| `useTrelloBoards`, `useTrelloBoardView`    | Board data hooks           |
| `useTrelloStore`                           | Board client state         |

## Generated package reference

| Import | Source / condition | Declared symbols |
| --- | --- | --- |
| `@shared/trello` | `./src/index.ts` | `CLIENT_TRELLO_CONFIG`, `DEFAULT_BOARD_LISTS`, `DEFAULT_TRELLO_CONFIG`, `MEMBER_ID`, `ORGANIZATION_ID`, `TRELLO_BACKGROUNDS`, `TRELLO_CARD_AGING`, `TRELLO_CARD_POSITIONS`, `TRELLO_COLORS`, `TRELLO_COMMENT_PERMISSIONS`, `TRELLO_CONFIG`, `TRELLO_ERRORS`, `TRELLO_INVITATION_PERMISSIONS`, `TRELLO_LABEL_COLORS`, `TRELLO_MEMBER_TYPES`, `TRELLO_PERMISSIONS`, `TRELLO_RATE_LIMITS`, `TRELLO_SUCCESS_MESSAGES`, `TRELLO_VOTING_PERMISSIONS`, `TRELLO_WEBHOOK_EVENTS`, `TrelloApiService`, `TrelloBoardService`, `TrelloCardService`, `TrelloClient`, `TrelloListService`, `TrelloMemberService`, `TrelloService`, `isDev`, `trelloActions`, `trelloSelectors`, `type ARTICLE_CUSTOM_FIELDS`, `type ArticleCustomFields`, `type CreateBoardOptions`, `type CreateCardOptions`, `type TrelloApiResponse`, `type TrelloAttachment`, `type TrelloAttachmentPreview`, `type TrelloBoard`, `type TrelloBoardCardProps`, `type TrelloBoardMembership`, `type TrelloBoardResponse`, `type TrelloBoardsResponse`, `type TrelloCard`, `type TrelloCardProps`, `type TrelloCardResponse`, `type TrelloCardsResponse`, `type TrelloCheckItem`, `type TrelloChecklist`, `type TrelloComment`, `type TrelloConfig`, `type TrelloCustomField`, `type TrelloCustomFieldItem`, `type TrelloCustomFieldOption`, `type TrelloLabel`, `type TrelloList`, `type TrelloListProps`, `type TrelloListsResponse`, `type TrelloLoadingState`, `type TrelloMember`, `type TrelloServiceConfig`, `type TrelloStore`, `type TrelloWebhook`, `type UpdateCardOptions`, `type UseTrelloBoardsOptions`, `type UseTrelloBoardsReturn`, `type UseTrelloCardsOptions`, `type UseTrelloCardsReturn`, `type UseTrelloListsOptions`, `type UseTrelloListsReturn`, `useTrelloBoardView`, `useTrelloBoards`, `useTrelloStore` |
| `@shared/trello/board-creation` | `./src/board-creation.ts` | `BOARD_DESCRIPTION_LIMIT`, `BOARD_NAME_LIMIT`, `parseBoardCreation`, `trelloBoardHref`, `type BoardCreationState` |
| `@shared/trello/pages` | `./src/components/pages/index.ts` | `TrelloBoardCreateForm`, `TrelloBoardDirectory`, `TrelloBoardPageSSR`, `TrelloBoardWorkspace`, `type BoardCommand`, `type BoardCommandResult`, `type BoardCommentsResult` |
| `@shared/trello/service` | `./src/services/TrelloService.ts` | `TrelloService` |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script         | Command                                                                   |
| -------------- | ------------------------------------------------------------------------- |
| `build`        | `tsdown`                                                                  |
| `clean`        | `node -e "require('node:fs').rmSync('dist',{recursive:true,force:true})"` |
| `format`       | `biome format --write .`                                                  |
| `format:check` | `biome format .`                                                          |
| `lint`         | `biome lint .`                                                            |
| `lint:check`   | `biome lint .`                                                            |
| `lint:fix`     | `biome lint --write .`                                                    |
| `typecheck`    | `tsc --noEmit`                                                            |
| `types:check`  | `pnpm typecheck`                                                          |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/config`            | `workspace:*`    | dependencies    |
| `@shared/env`               | `workspace:*`    | dependencies    |
| `@shared/runtime`           | `workspace:*`    | dependencies    |
| `@shared/ui`                | `workspace:*`    | dependencies    |
| `@shared/utils`             | `workspace:*`    | dependencies    |
| `cn`                        | `^0.5.2`         | dependencies    |
| `react`                     | `19.3.1`         | dependencies    |
| `uuid`                      | `14.0.3`         | dependencies    |
| `zustand`                   | `5.1.0`          | dependencies    |
| `@shared/cli`               | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.6`         | devDependencies |
| `@types/react`              | `19.3.0`         | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
