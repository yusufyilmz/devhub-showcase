# Shared English and Turkish i18n: design (PFG-031)

Status: awaiting approval. Source: Notion "Add the shared English and Turkish i18n package" (P0).

## Intent

One typed translation contract for MyDevStudio and connected apps, so the whole interface works in English and Turkish. The step-by-step plan must be executable by a small model (Haiku): small batches, exact file lists, one repeated recipe.

## Scope

- All MyDevStudio pages (`app`, `views`, user-visible text in `services`).
- All components in `packages/ui` (requested).
- Proposed: also `assistant`, `billing`, `calendar` and `trello` components, because Studio pages render them.
- Proposed non-goals: Fitness screens (follow-up; the package stays app-neutral), emails, push notification bodies, AI prompts and replies, logs, user-authored content, new legal text.

Rough size from a pattern scan, a lower bound that skips copy held in `.ts` files: UI 94 files / ~690 strings, assistant 63 / ~480, Studio 41 / ~310, Trello 19 / ~180, billing and calendar 9 / ~35.

## Rules

- English at existing URLs; Turkish homepage at `/tr`. No other URL changes. `tr` cannot be a username (minimum 3 characters).
- Interface locale: `/tr` means Turkish and `/` means English. Elsewhere: signed-in account preference, then cookie, then `Accept-Language`, then English. Invalid values fall through.
- The switcher writes the cookie and, when signed in, the existing account preferences. The choice survives sign-in. On `/` and `/tr` it navigates between the two.
- Interface language, portfolio language and CV language are separate. Visitor-facing portfolio and CV text follows the document's language (`en`, `es`, `tr`) as today; editor controls around it follow the interface locale.
- Custom-domain routing and session handling in `proxy.ts` keep their behavior.

## Approaches

1. **Chosen (proposed): own `@shared/i18n` plus an explicit `/tr` route.** Matches the Mezatonline reference; no URL moves. We maintain the helpers.
2. `app/[locale]` with English rewritten to `/`. Better for many localized public URLs; moves routes and complicates the custom-domain proxy.
3. `next-intl`. Ready-made routing and plurals; new dependency, departs from the reference.

## Package

- `packages/i18n` (`@shared/i18n`): `locales`, `isLocale`, `resolveLocale`, `getMessages`, `format`, and `Intl`-based plural, number, date and currency helpers. No Next.js dependency.
- Catalogs split by area (`messages/en/<area>.ts`, `messages/tr/<area>.ts`) so batches do not collide. English is the source type; Turkish must satisfy it. Messages are read as typed properties, so a missing or misspelled name fails typecheck. This replaces the reference's `t("a.b.c")` string lookup.
- A test checks that placeholders match between languages.
- Client components use a provider and `useMessages` hook from `@shared/i18n/react`. Without a provider they render English, so Storybook, Fitness and existing tests keep working. Server components receive the locale explicitly.
- `<html lang>` follows the interface locale on platform and workspace pages, and the document language on portfolios.
- Interface copy now in `@shared/config` moves to the catalogs. Portfolio language copy stays.
- The unused `@shared/utils/i18n` (English and Thai; no imports found in `apps` or `packages`) is removed after re-checking.

## Message names (required)

Messages are typed objects, read by property. The object name is the component name in camelCase, so one case-insensitive search finds both.

```ts
// client component (names are illustrative)
const { billing } = useMessages();
const { billingPanel } = billing;
billingPanel.title;

// server component
const { billing } = getMessages(locale);
```

- Shape: `<area>.<componentName>.<message>`. `BillingPanel` owns `billing.billingPanel`. Do not rename it when destructuring.
- Next.js pages use the route plus `Page`: `/studio/billing` is `studio.studioBillingPage`.
- Each component owns its messages, even when text repeats. No shared `common` group.
- If two components in one area share a name, prefix the folder name.
- Text held in a hook, service or constant belongs to the component that displays it; if several do, use the exporting symbol's name.
- Values inside text use `format(billingPanel.greeting, { name })`; plurals use the package's plural helper.
- The closing check also fails when an object name matches no component, symbol or route.

## Delivery

1. Foundation: package, tests, locale resolution, provider, `/tr`, switcher, persistence.
2. Proof: homepage and signed-in shell, fully converted. Review before continuing.
3. Batches by area: UI folders, Studio pages, assistant, trello, billing, calendar. Each batch is a few files with its own tests.
4. Closing: a repository check that flags remaining hard-coded interface strings, long-label checks on phone and desktop, docs and catalogs.

Haiku does the batches. Review the foundation and proof stages with a stronger model, since mistakes there repeat in every batch.

## Done when

- Catalog keys and placeholders match; the switcher choice persists.
- Precedence, invalid fallback, plurals and formatting have tests.
- Every in-scope page works in both languages; long Turkish labels fit.
- Existing portfolio and CV language choices, including Spanish, still work.
- Repository verification gates in `AGENTS.md` pass.

## Left to the builder

Key names, area file boundaries, switcher placement using existing `@shared/ui` controls, and the form of the hard-coded string check.
