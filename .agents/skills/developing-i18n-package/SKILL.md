---
name: developing-i18n-package
description: "Localize MyDevStudio interface copy or change interface locale
  resolution in @shared/i18n."
---

# Localize MyDevStudio interface copy

For a platform or Studio label, find its consumer and the matching domain under [English messages](../../../packages/i18n/src/messages/en) and [Turkish messages](../../../packages/i18n/src/messages/tr). For example, both homepage FAQs live in the respective `home.ts` modules. Keep keys, placeholders and array structure aligned. Use the existing formatting helpers for numbers, dates and interpolated values.

Server code can read `getMessages(locale)` from `@shared/i18n`. Client components use `useMessages()` under the existing `LocaleProvider` from `@shared/i18n/react`. Shared controls can also receive translated labels as props.

For locale selection, trace [the Studio request adapter](../../../apps/my-dev-studio/services/i18n/get-interface-locale.ts) into [resolveLocale](../../../packages/i18n/src/locales.ts). The homepage route takes precedence, then account preference, cookie, browser language and the English fallback. Published portfolios use their document language and CV labels use `cvLanguage`. Preserve the owner's authored text.

Run `pnpm --filter @shared/i18n test` for message key and placeholder parity, formatting and fallback tests. For request-level changes, also run `pnpm exec vitest run --project my-dev-studio apps/my-dev-studio/services/i18n`. Check the affected page in both languages when copy length or locale selection changes its layout.
