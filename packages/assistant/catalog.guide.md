---
query: MessageProcessor
---

# Assistant catalog

Use `@internal/assistant/chat/ui` for visitor chat and the home launcher, `@internal/assistant/studio/ui` for private editing and `@internal/assistant/companion/ui` for guided launchers. The [source map](README.md) lists the model, CV and PDF workflows.

Visitor requests use published portfolio context. Studio proposals are reviewed before saving. Apps supply verified identity and environment settings. The browser stream entry point is `@internal/assistant/stream-client`.
