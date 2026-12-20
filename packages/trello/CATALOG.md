<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Trello catalog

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
