# @mystudio/services

## 1.2.0

### Minor Changes

- 685b7a1: Restructure and formats

## 1.1.1

### Patch Changes

- ccc22b9: Include `CATALOG.md` in the package, so `devtools skills install using-mystudio-services` can add it to your app.

## 1.1.0

### Minor Changes

- 5e89385: Add `classifyPushFailure` and `parseVapidConfig` (with the `VapidConfig` type) to `@mystudio/services/notifications/server`. Queue behaviour is unchanged.
- cf4d5fc: Add `@mystudio/services/storage` (safe local and session storage, versioned Zustand persistence and an account preference session) and `@mystudio/services/user` (`createUserStore`, a per-app display cache of the signed-in user). The host passes the app name, version and event name. `zustand` is a new optional peer dependency.

## 1.0.1

### Patch Changes

- 549bad7: The `./portfolio`, `./portfolio/appearance`, `./portfolio/catalog` and `./portfolio/controls` import paths are removed. Import from the new paths instead: `portfolio-appearance`, `portfolio-chrome`, `portfolio-layouts`, `portfolio-sections`, `portfolio-languages`, `portfolio-preview`, `portfolio-controls`, `section-catalog`, `cv`, `cv-fields`, `jobs`, `editor-workspace`, `publication`, `revision-history` and `draft-recovery`. `./portfolio/styles.css` is unchanged.

## 1.0.0

### Major Changes

- 42a217f: Initial package versions

## 0.3.0

### Minor Changes

- c74c558: Restructure

## 0.2.0

### Minor Changes

- 132cd71: Expose shared section frames, categorized templates and the portfolio layouts and controls used by PageForge. Existing section component imports keep working. Share `MoveButtons` and the immutable `moveItem` helper through the sortable list entry.

  Reuse shared form fields, tabs, carousels, cards and steps in section templates and portfolio editors. Support visible labels on select fields, rich content in read-only steps, links in wizard steps and accessible labels on carousel controls.

## 0.1.2

### Patch Changes

- e9f36df: Update changesets

## 0.1.1

### Patch Changes

- a13d487: Add the Breadcrumb components at `@mystudio/ui/breadcrumb` and ship compiled UI modules, type declarations and styles. Update repository paths for the public UI and services packages.
