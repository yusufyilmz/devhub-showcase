<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Runtime catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "themeStorage" --package @internal/runtime --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

MyStudio browser state for `@internal/runtime` that several apps or packages share and no single feature owns. Nothing here authorizes a user.

| Export | Path | Use |
| --- | --- | --- |
| `@internal/runtime/storage` | `src/storage` | MyStudio storage key names, version and account preference session |
| `@internal/runtime/studio` | `src/studio` | CV library, portfolio action and request contexts |
| `@internal/runtime/theme` | `src/theme` | Server-safe theme storage |
| `@internal/runtime/theme/provider` | `src/theme/provider.ts` | Thin theme provider and store |

## What lives elsewhere

| State | Owner |
| --- | --- |
| Safe browser storage and versioned persistence | `@mystudio/services/storage` |
| Signed-in user display cache | `@mystudio/services/user`, bound in Studio's `src/features/account/user-store.ts` |
| Notifications | `@mystudio/ui/toast` |
| Theme preference names and cleanup | `@mystudio/ui/theme/appearance` |
| Applying a theme to the page and the bootstrap script | `@mystudio/ui/theme/document` |
| Mobile breakpoint | `@mystudio/ui/is-mobile` |
| Portfolio chat state and history | `packages/assistant/src/chat/state` |
| Companion layout, tips and activity | `@internal/assistant/companion` |
| Assistant actions | `@internal/assistant/studio/ui` |
| Draft recovery | `@internal/pageforge/drafts` |
| Hero upload and section library contexts | `@internal/pageforge/portfolio/host` |

## Browser storage

`local-storage.ts` defines the shared namespace and version. `themeStorage` stores mode and appearance in local storage and gives the bootstrap script its key and version. `useThemeStore` holds them in React, and `ThemeProvider` passes them to `@mystudio/ui/theme/document` and connects the store to `ThemeContext` from `@mystudio/ui/theme/context`.
