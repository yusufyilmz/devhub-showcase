---
"@mystudio/ui": minor
---

Add `PageProviders` and `PageLayout` to `@mystudio/ui/page-shell`.

`PageLayout` frames every page from the root layout: the document, a skip link, your header and footer around the page's one `main`, the page effects (`background`, `surface`, `scroll`, `pointer`, `navigator`, `celebration`) and notifications. `PageProviders` sets up the theme, appearance words, the companion's saved place and notifications around it, so an app only adds its own providers, such as its locale. Its `icons` prop sets the default size and stroke of every icon.

An embedded `PageShell` or `PageLayout` given no `mode` now follows the host page instead of forcing light. `PageLayout` takes `theme`, `brand` and `appearance`, and writes their `data-*` selectors on the document or the embedded frame.
