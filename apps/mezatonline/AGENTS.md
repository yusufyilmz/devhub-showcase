# Mezatonline

Follow the repository-root instructions for package management and checks. This app owns its marketplace routes, views, and Supabase project. Read the [product baseline](docs/project/01-PRD.md) and [acceptance matrix](docs/project/12-MVP-ACCEPTANCE-MATRIX.md) before changing behavior.

- Keep routes, request bindings, and server actions under `app/`. Views live in `app/views`. Import locale catalogs from `@mezatonline/i18n` and marketplace services, repositories and Supabase bindings from `@shared/mezatonline-lib`.
- Preserve bilingual UI, ownership checks, request-bound sessions, bid and order RPCs, and migration history. Use the existing theme tokens and [design guidance](DESIGN.md).
- Keep credentials in the app's local environment. Database and browser suites target a local test Supabase project. See the [app README](README.md) for entry points.
