# Button consolidation design

Status: approved by the user on 2026-12-04.

## Intent

`packages/ui/src/buttons/button` holds a base `Button` plus `StudioButton`, `ActionButton` and five preset buttons (`AddProjectButton`, `GoBackButton`, `HomeButton`, `DownloadCVButton`, `ProjectButton`). Each one is a separate component for what is really a variant. The user wants exactly two buttons:

- `Button`: stock shadcn, so it can be refreshed from upstream later without merging local additions.
- `StudioButton`: the project button, holding every MyDevStudio-specific variant and convenience prop.

## Goals

- `Button` matches the shadcn button API: `variant`, `size` and `asChild`, styled with `cva`.
- `StudioButton` is built on `Button` and owns:
  - `variant`: every shadcn variant unchanged (`default`, `outline`, `secondary`, `ghost`, `link`, `destructive`), plus the studio looks `primary` (the default) and `subtle` (today's `tone="secondary"`), plus the moved `text` and `unstyled` variants
  - `size`: shadcn sizes unchanged
  - `kind`: `"download" | "back" | "home" | "project" | "add"` (default icon and label only)
  - `loading`, `startIcon`, `endIcon`, `href`, `fullWidth`
- Styling is Tailwind utility classes in the component's `cva`/`cn` calls. Keep CSS to a minimum: add no new CSS files or global selectors and no separate class maps unless they are shared.

## Non-goals and anti-goals

- No behaviour inside `@shared/ui`. `StudioButton` must not import `next/navigation`. The app passes `onClick` or `href` (for example, `ErrorPage` passes `onClick={router.back}`).
- No personal data in shared UI. The CV download receives `href` and the `download` file name as props.
- No compatibility shims or re-export files for the removed buttons.

## Approaches considered

1. **One `Button` only**, with the studio look as extra variants. Rejected: the user wants `Button` kept as pristine shadcn.
2. **`StudioButton` with a `type` that also carries behaviour** (router calls, file names). Rejected: it puts routing and personal data in `@shared/ui` and grows a switch for every new case.
3. **Chosen: shadcn `Button` plus a `StudioButton`** that owns the project variants. Each `kind` only picks an icon and a default label.

## Decided details

- Folders: `packages/ui/src/buttons/button` (shadcn) and `packages/ui/src/buttons/studio-button`, each with colocated stories and tests.
- Delete `ActionButton` and migrate its 2 users (assistant chat input and list) to `StudioButton`.
- Delete `presets.ts`, `navigation-presets.tsx`, `portfolio-presets.tsx` and their stories. `AddProjectButton` and `ProjectButton` have no users. `GoBackButton` and `HomeButton` users (`views/error/ErrorPage.tsx` and `views/not-found/NotFoundPage.tsx`) and the `DownloadCVButton` user (`CVSection.tsx`) switch to `StudioButton` with `kind`.
- Rename `tone="secondary"` to `variant="subtle"` at the `StudioButton` call sites (17 files). Drop `tone="primary"`.
- Scope correction (2026-12-04, confirmed by the user): `Button` call sites that use `loading`, `fullWidth`, `href`, `startIcon`/`endIcon` or the `unstyled`/`text` variants number about 60 files, not about 10. They switch from `Button` to `StudioButton` with their props unchanged, so nothing changes visually.
- `colorScheme` has no callers and is dropped. `Button` keeps `asChild` (22 files use it).
- Keep `studioButtonClass` as a class helper for section styles that style plain links.
- Keep the `data-slot="button"` and `data-studio-button` attributes: `sections.css`, `settings.css` and `styles/portfolio/presets.css` select on them.
- Update the package exports (`@shared/ui/button`, plus a new `@shared/ui/studio-button` entry if exports are per folder), then regenerate catalogs.

## Left to the builder

- Exact `kind` labels: use `copy.cta.*` from `@shared/config` where an entry exists.

## Verification

Affected unit tests, `pnpm typecheck`, Storybook stories for both buttons, `pnpm check:exports`, `pnpm check:architecture`, `pnpm generate:catalogs` and then `pnpm check:catalogs`.
