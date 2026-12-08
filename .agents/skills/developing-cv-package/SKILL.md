---
name: developing-cv-package
description: "Change @shared/assistant/cv PDF rendering, Handlebars templates,
  layout, accents or field visibility."
---

# CV PDF rendering

Trace `createCvData` → `createCvDefinition` → `renderCv` in the [renderer map](references/map.md). Keep eligibility in the calling route. Public downloads require the published snapshot, private downloads require the app guard, and missing or private named profiles return 404.

Use `cvLanguage`, `cvLayout` and `cvSettings` for labels, periods, layout and field visibility. Preserve existing layout defaults (classic, 9pt, A4), accent selection, and old documents missing optional fields. Update the shared contract and affected save/import paths for persisted changes.

The website and generator share the `json` escaping helper and `@shared/assistant/cv.hbs`. Treat profile strings as data. Use pdfmake's virtual fonts, with local and remote URL access disabled. Keep profiles, definitions and PDF bytes out of logs. Inspect the generator before running `pnpm cv:generate`; only commit generated PDFs when requested.

Run `pnpm --filter @shared/assistant typecheck` and the `@shared/assistant` test `packages/assistant/src/cv/pdf/render.test.ts` with fictional data. For changed bytes or download behavior, run the relevant app route test for authorization and response headers.
