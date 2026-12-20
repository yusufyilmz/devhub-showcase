# Browser hooks and client state

Trace the consuming screen to `packages/runtime/src`. PageForge editor-specific behavior stays with the editor. Trello board state has its [own workflow](trello.md).

Use `useIsMobile` from `@internal/runtime/browser` for viewport changes. The `isMobile` helper in `@internal/utils` checks the browser user agent and cannot track resizing. For chat, distinguish `@internal/runtime/chat` message state from [Assistant](assistant.md) model replies.

1. Look in `http` for `useFetch`, `api` for typed and debounced requests, `clipboard` for copy feedback, `notifications` for the provider, `storage` for drafts and `user` for preferences. Keep URLs, actions and navigation caller-supplied. Keep client entry points free of server imports and follow [browser logging rules](utils.md).
2. Hydrate from the confirmed server snapshot. `useUserStorageSync` from `@internal/runtime/user` caches display fields only. Preserve edits and surface rejected revisions and access failures. Retry without dropping identity, origin or revision checks.
3. Test relevant timing, out-of-order responses, user changes, stale drafts and errors. Verify failed saves in the real editor when affected. Check narrow widths for viewport changes. Export through the domain barrel and update public catalogs only when needed.
