# `@shared/ui` styles

**Canonical overview:** [DESIGN.md — Stylesheet architecture](../../DESIGN.md#02-stylesheet-architecture-and-mandatory-styling-policy) at the repo root.

This folder keeps the shared token and foundation layers:

- **Storybook / tokens only:** `@shared/ui/foundation.css`
- **Full app:** `@shared/ui/app.css` (`@shared/ui/globals.css` is the same file)
- **Tokens:** `tokens/` (aggregator: `tokens/index.css`, export `@shared/ui/shadcn.css`)
- **Foundation:** `foundation/` (theme aliases, platform RGB, product tokens)

Component, portfolio, chat, fitness, and Storybook demo styles live next to the components that load them. The app entry still pulls in `src/styles/portfolio/bundle.css`. Shared control surfaces live in `src/cards/surfaces.css`.
