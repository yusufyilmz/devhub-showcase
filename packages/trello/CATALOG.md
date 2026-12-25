<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# @internal/trello catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "TrelloBoardService" --package @internal/trello --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Trello board UI and client services for `@internal/trello`. The package root exports services, hooks, stores, constants, and types. Board screens live under `src/components` and are not all re-exported from the root.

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

<!-- BEGIN:catalog-exports -->

## Exports

| Name                    | Description | Import                            | Also exports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Source                         |
| ----------------------- | ----------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| BOARD_DESCRIPTION_LIMIT |             | `@internal/trello/board-creation` | `BOARD_NAME_LIMIT`, `parseBoardCreation`, `trelloBoardHref`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | [Entry](src/board-creation.ts) |
| TrelloApiService        |             | `@internal/trello`                | `TrelloBoardService`, `TrelloCardService`, `TrelloClient`, `TrelloListService`, `TrelloMemberService`, `TrelloService`, `CLIENT_TRELLO_CONFIG`, `DEFAULT_BOARD_LISTS`, `DEFAULT_TRELLO_CONFIG`, `MEMBER_ID`, `ORGANIZATION_ID`, `TRELLO_BACKGROUNDS`, `TRELLO_CARD_AGING`, `TRELLO_CARD_POSITIONS`, `TRELLO_COLORS`, `TRELLO_COMMENT_PERMISSIONS`, `TRELLO_CONFIG`, `TRELLO_ERRORS`, `TRELLO_INVITATION_PERMISSIONS`, `TRELLO_LABEL_COLORS`, `TRELLO_MEMBER_TYPES`, `TRELLO_PERMISSIONS`, `TRELLO_RATE_LIMITS`, `TRELLO_SUCCESS_MESSAGES`, `TRELLO_VOTING_PERMISSIONS`, `TRELLO_WEBHOOK_EVENTS`, `isDev`, `trelloActions`, `trelloSelectors`, `useTrelloBoardView`, `useTrelloBoards`, `useTrelloStore` | [Entry](src/index.ts)          |

### Components

| Name                  | Description | Import                   | Also exports                                                         | Source                                 |
| --------------------- | ----------- | ------------------------ | -------------------------------------------------------------------- | -------------------------------------- |
| TrelloBoardCreateForm |             | `@internal/trello/pages` | `TrelloBoardDirectory`, `TrelloBoardPageSSR`, `TrelloBoardWorkspace` | [Entry](src/components/pages/index.ts) |

### Services

| Name          | Description | Import                     | Also exports | Source                         |
| ------------- | ----------- | -------------------------- | ------------ | ------------------------------ |
| TrelloService |             | `@internal/trello/service` |              | [Entry](src/services/index.ts) |

<!-- END:catalog-exports -->
