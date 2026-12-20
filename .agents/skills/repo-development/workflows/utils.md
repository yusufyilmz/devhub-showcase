# Utilities and logging

Check `packages/utils/package.json` and existing helpers in `packages/utils/src` before adding a generic helper. Verify both the public export and affected callers.

- Use `helpers/url.ts` for URL manipulation. Configured destinations belong in [Config](config.md). Keep utils independent of config to avoid a dependency cycle. Domain formatting and usernames belong in the owning contracts. Translated labels belong in [i18n](i18n.md).
- Select `@internal/utils/logger` for servers, `@internal/utils/client-logger` for browsers or `@internal/utils/cli-logger` for scripts. Check `SECURITY.md` and `docs/observability.md` before adding fields. Log stable events and safe metadata. Preserve the user operation when monitoring fails.
- Treat rendered Markdown as untrusted at HTML sinks. Keep raw errors, request bodies, tokens, private properties and provider responses out of diagnostics.

Test changed helpers and consumers. For URLs, use `packages/utils/src/helpers/url.test.ts` and cover joins, trailing slashes and absolute inputs. Follow public export and catalog checks for changed subpaths.
