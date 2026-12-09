# Engineering conventions

## When to read

Read this before adding a file, a dependency, a TypeScript module, a React component, or a validation boundary. It covers where Mezatonline code lives, Node and pnpm versions, Biome, package exports, kebab-case filenames, and how untrusted input is checked. Use [AGENTS.md](../AGENTS.md) for agent workflow, [architecture](architecture.md) for package trust boundaries, and [testing](testing.md) for verification.

## Current workspace layout

Use the [app instructions](../AGENTS.md) for marketplace ownership and the [workspace conventions](../../../docs/conventions.md) for shared packages.

## Where code goes

| Change | Location |
| --- | --- |
| Localized routes, layouts, metadata, or actions | `apps/mezatonline/app/[locale]` or the matching App Router entry |
| Marketplace views and layouts | `apps/mezatonline/app/views` and `app/layout` |
| Marketplace component, theme or CSS | `apps/mezatonline/app/components`, `app/theme`, or `app/styles` |
| Reusable UI | `packages/ui` via `@shared/ui` |
| Auction, offer, catalog, or storefront orchestration | `packages/mezatonline-lib/src/services/<domain>` |
| Supabase table or RPC access | `packages/mezatonline-lib/src/repositories` |
| Supabase session clients and cookie refresh | `packages/mezatonline-lib/src/db` and the app's `proxy.ts` |
| English or Turkish marketplace copy | `packages/mezatonline-i18n` via `@mezatonline/i18n` |
| Schema and RPC migrations | `apps/mezatonline/supabase/migrations` |

### Routes and views

Keep route entries thin. Read params, enforce locale and access, call the domain service or repository, and render the view. Pass route actions to form or view components where the route owns that wiring. The route layout provides `PageLayout` and the main landmark. Feature views use `ShellLayout` for their own headings and actions. See the [marketplace layout](marketplace-layout.md).

For example, the public catalog loads data in `app/[locale]/(marketplace)/catalog/page.tsx` and renders `app/views/catalog/catalog-page.tsx`. Use the app's configured `@/` alias for deep app imports.

### Marketplace appearance

Keep marketplace CSS in `app/styles`, including `tokens/palettes.css`, `primitives.css` and the appearance presets. Reuse shared controls through their `@shared/ui` exports. Check the [UI catalog](../../../packages/ui/CATALOG.md) before adding a duplicate.

Apply appearance attributes to the document root or to a component wrapper. Light and dark modes use the existing theme classes, with `data-theme` available for CSS previews.

| Attribute | Example | Utilities |
| --- | --- | --- |
| `data-brand` | `copper` | `bg-card`, `text-brand-accent`, `bg-brand-highlight` |
| `data-spacing` | `compact` | `gap-md`, `px-lg`, `mt-sm` |
| `data-radius`, `data-border`, `data-shadow` | `soft`, `thick`, `minimal` | `rounded-lg`, `border-theme`, `shadow-md` |
| `data-scale`, `data-font`, `data-weight`, `data-tracking` | `110`, `serif`, `medium`, `wide` | `text-lg`, `font-body`, `font-theme`, `tracking-theme` |
| `data-container-size`, `data-surface` | `large`, `translucent` | `max-w-theme`, `bg-card` |
| `data-transition`, `data-ease` | `smooth`, `emphasized` | `transition duration-theme ease-theme` |
| `data-gradient`, `data-opacity`, `data-blur`, `data-perspective` | `vivid`, `soft`, `medium`, `dramatic` | `bg-theme`, `opacity-theme`, `backdrop-blur-theme`, `perspective-theme` |

### Services, repositories and exports

Keep domain orchestration in `src/services/<domain>` and data access in repositories. Bids and Buy Now use the existing offer RPC. Import from explicit `@shared/mezatonline-lib` subpaths in the app, for example `@shared/mezatonline-lib/services/offers`. Shared packages must keep app dependencies out of their import graph.

Use kebab-case for source filenames such as `parse-offer.ts` and `auction-panel.tsx`. Export functions and types with their usual camelCase or PascalCase names. Colocate unit tests with the modules and routes they cover.

## Tooling and dependencies

- Follow the Node engine and exact pnpm version in root [package.json](../../../package.json).
- Install with `pnpm install --frozen-lockfile`; keep one pnpm lockfile.
- Reference external dependencies through the matching catalog in `pnpm-workspace.yaml`.
- Reference internal packages with `workspace:*` and maintain explicit export maps.
- Change the catalog, affected manifests and generated lockfile together.
- Use Biome for formatting, lint and import assistance. Do not add ESLint or weaken complexity limits.
- Never commit credentials, `.env.local`, or private keys. Service-role keys belong only in server or test configuration.

## TypeScript and Biome

- Workspace packages extend `@shared/typescript-config` (`library.json` or `react-library.json`).
- Use the owning package's Biome configuration and the root lint rules.
- The app's Biome configuration extends the workspace Next.js preset.
- Prefer explicit domain types and validated boundaries over assertions and `any`. Accept untrusted external data as unknown and validate it before use.

Export through package entry points; avoid reaching into another package's private implementation. Preserve server and browser boundaries and avoid circular dependencies.

## React and presentation

Keep server-side data access and RPC calls in route entries, server actions, route handlers, or server-side package exports. A view can receive an already-authenticated client for a documented secondary load, such as signed catalog images on item review. Add client boundaries only for browser interaction, hooks and state. Shared UI must not depend on private repositories or session secrets.

Reuse `@shared/ui` primitives and theme tokens. Handle loading, empty, error and mobile states deliberately. Locale switching uses `@mezatonline/i18n` and the `mezatonline_locale` cookie (see `proxy.ts`).

### Interface icons

Use named imports from `lucide-react`, the icon library configured in shadcn. Use `DecorativeIcon` from `app/components/decorative-icon.tsx` when an adjacent label or a control already conveys the meaning. It accepts a typed Lucide component and defaults to 16px and a 2px stroke. Use 20px in primary navigation where space allows and 24px in empty states. Compact shadcn primitives can keep their smaller sizes.

Use the same icon for the same action across views. Use `LogIn` and `LogOut` for account entry and exit, `Search` for search, `Save` for form saves, `Heart` for auction favorites, `UserPlus` and `UserMinus` for following, `Gavel` for bidding, and `ShoppingBag` for Buy Now. Reserve `ArrowUpRight` for opening a lot from a card or hero. Use `CircleAlert` for errors, `CircleCheck` for success, `TriangleAlert` for warnings, and `Inbox` for an empty collection.

Keep icon imports static and use the Lucide export names. Avoid icon registries, wildcard imports and icon fonts. Brand artwork, including Google's sign-in mark, can keep its original SVG. Product photography and decorative graphics remain assets. Native input indicators and small status dots may keep their platform or CSS treatment since adjacent text identifies the state.

Use visible localized labels for consequential or ambiguous actions. Give each icon-only control a localized accessible name and expose its state through the appropriate ARIA attribute or action label. Keep decorative SVGs hidden from assistive technology and outside the focus order. Inherit `currentColor` from the control or a semantic theme token so icons follow the theme and forced colors. Keep status text visible.

Mirror arrows that mean previous, next, or reading direction under RTL. Leave vertical, bid, time and status symbols independent of direction. EN and TR are both LTR. Gate optional icon motion with `motion-safe:` and keep loading text or the existing status announcement when animation is disabled.

## Domain changes and persistence

Auction rules live in PostgreSQL (RPCs, locks, RLS). The app must not bypass them with direct table writes for bids or buy-now.

Pilot membership is enforced server-side (`mezatonline_pilot` in user app metadata). Never trust client-supplied user IDs to grant access.

Database migrations are reviewed changes. Run `pnpm mezatonline:db:migrate` against the local project before `pnpm --filter mezatonline test:db`. Hosted migrations are a separate operator action.

## Errors and observability

Return actionable but non-sensitive failures. Expected validation errors and authorization denials are different from unexpected service failures.

Use the logging conventions in [observability](observability.md). Do not log request bodies, tokens, or raw provider errors. A monitoring outage must not break a user operation.

## Tests, commits and documentation

Test behavior, especially denied access and auction edge cases. Keep test accounts synthetic. Run the checks appropriate to the change and disclose anything blocked.

Prefer small commits with descriptive titles. PRs explain the problem, resulting behavior, compatibility, verification and remaining setup. Product docs live on [Notion](https://app.notion.com/p/Mezatonline-41f31f7bdb5680088a79de7c044be391); engineering hubs are listed in [docs/README.md](README.md).

## Agent skills

Canonical skills: `.agents/skills/`. Start with `using-superpowers`. See [AGENTS.md](../AGENTS.md).
