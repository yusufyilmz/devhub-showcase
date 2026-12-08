# Assistant package map

Read the [source layout](../../../../packages/assistant/README.md) for workflow ownership and the [package catalog](../../../../packages/assistant/CATALOG.md) for exact exports.

- Visitor chat uses published portfolio context and lives in `src/chat/visitor`. Reply classification and fixed chat messages live in `src/chat/replies`.
- CV extraction lives in `src/cv/import`, model preparation in `src/cv/model`, and PDF generation in `src/cv/pdf`.
- Studio portfolio edits live in `src/studio/portfolio-edit`. The PageForge proposal workflow lives in `src/studio/pageforge-proposal.ts`.
- Cross-feature provider calls, structured output, and token budgets live in `src/generation`.

Keep tests beside their workflows. The apps provide verified identity, configuration, and transport to shared assistant workflows. Rate limits such as `allowPortfolioChat`, `allowStudioAssistant`, and `allowCvImport` live in `@shared/lib/services/rate-limits`.
