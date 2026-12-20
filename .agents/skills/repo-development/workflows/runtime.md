# Browser hooks and client state

Trace the consuming screen to `packages/runtime/src`. PageForge editor-specific behavior stays with the editor. Trello board state has its [own workflow](trello.md).

1. Look in `http` or `debounced` for typed requests, `browser` for viewport hooks, `notifications` for the provider, `chat` for conversation state, `storage` for drafts and `user` for preferences. Reuse `useFetch` where applicable. Keep URLs, actions and navigation caller-supplied. Keep client entry points free of server imports.
2. Hydrate from the confirmed server snapshot. `useUserStorageSync` from `@shared/runtime/user` caches display fields only. Preserve edits and surface rejected revisions and access failures. Retry without dropping identity, origin or revision checks.
3. Test relevant timing, out-of-order responses, user changes, stale drafts and errors. Verify failed saves in the real editor when affected. Check narrow widths for viewport changes. Export through the domain barrel and update public catalogs only when needed.
