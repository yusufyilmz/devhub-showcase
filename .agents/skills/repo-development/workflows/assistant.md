# Assistant and CV extraction

Use `packages/assistant/README.md` and the owning export. Paths below are relative to `packages/assistant/src`. Keep provider code separate from browser UI.

- **Visitor chat.** Follow `chat/visitor` and `chat/replies`. Fixed responses live in `chat/replies/messages.ts`. Use only the requested profile’s published projection. For changes to permitted questions, read `docs/dev-studio/portfolio-ai-foundation.md` from the repository root.
- **Owner edits.** Check `studio/portfolio-edit` or `studio/pageforge-proposal.ts`. Validate proposals against their shared contracts. Require review and an authenticated, revision-checked save. Scope tools to the caller.
- **CV import.** Trace file checks through `@shared/lib/services/cv-file`, extraction through `cv/import` and `@shared/types/cv`, and reviewed transforms through `@shared/lib/services/cv-import`. For partial dates, compare the accepted input in `packages/types/src/cv/extraction.ts` with `cvDate` in `packages/lib/src/services/profile/cv-import.ts` from the repository root. Preserve the review draft. Use [PDF rendering](cv-pdf.md) only for output changes.
- **Provider calls.** Inspect `generation` for model contracts and budgets. Preserve applicable `@shared/lib/services/rate-limits` checks and unavailable responses. Keep prompts, CVs, provider bodies and tokens private.

Run the affected `@shared/assistant` tests with stubbed providers. For imports, include `cv/import/cv-import-workflow.test.ts` and the app’s `src/features/cv/cv-import.test.ts` when wiring changes. For chat, exercise the affected stream or Studio binding and the changed user journey.
