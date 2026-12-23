<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Runtime catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "chatStorage" --package @internal/runtime --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Browser helpers for `@internal/runtime`. These hooks do not choose an API URL or authorize a user.

| Export | Path | Use |
| --- | --- | --- |
| `@internal/runtime` | `src/index.ts` | Fetch, debounce, clipboard, and browser hooks |
| `@internal/runtime/api` | `src/api` | `useApiRequest`, `useDebouncedApiRequest` |
| `@internal/runtime/http` | `src/http` | `useFetch` and method hooks |
| `@internal/runtime/debounced` | `src/debounced` | Debounced fetch hooks |
| `@internal/runtime/clipboard` | `src/clipboard` | `useCopyClipboard` |
| `@internal/runtime/browser` | `src/browser` | Outside click, window size, mobile |
| `@internal/runtime/notifications` | `src/notifications` | Notification context |
| `@internal/runtime/user` | `src/user` | Chat, profile, and user config stores |
| `@internal/runtime/chat` | `src/chat` | Portfolio chat state |
| `@internal/runtime/storage` | `src/storage` | Browser storage keys and feature adapters |

## Browser storage

`local-storage.ts` defines the shared namespace and version. `browserStorage.ts` provides safe access to local and session storage. Import the feature adapter from `@internal/runtime/storage`.

- `themeStorage` stores mode and appearance in local storage. `themeBootstrapScript` applies them before paint, `useThemeStore` exposes them in React, and `ThemeProvider` connects the store to `ThemeContext` from `@mystudio/ui/theme/context`.
- `userStorage` persists the display cache for `useUserConfigStore` in local storage. Authorization remains on the server.
- `companionStorage` stores dock position and feature-tip preferences in local storage.
- `chatStorage` stores chat by portfolio and revision and carries pending assistant prompts in session storage.
- `draftStorage` stores draft recovery per user and portfolio in session storage.
