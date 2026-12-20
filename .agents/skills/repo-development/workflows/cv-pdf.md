# CV rendering and downloads

The renderer is `@shared/assistant/cv`. For extraction or import, use [Assistant](assistant.md). For access-only changes, start at the calling [Studio route](studio.md).

1. Inspect `packages/assistant/src/cv/pdf`. Follow `createCvData` in `data.ts`, `createCvDefinition` in `definition.ts` and `renderCv` in `render.ts`. Check the selected layout, including ATS content and section ordering. Keep the website and generator aligned on `@shared/assistant/cv.hbs` and JSON escaping. Treat profile strings as data.
2. Respect `cvLanguage`, `cvLayout`, `cvSettings`, field visibility and accent independently of the website. Retain the classic, 9pt and A4 fallbacks for older documents. Use virtual fonts and disallow loading local or remote assets from profile values.
3. Keep eligibility in the route. Public downloads require published data. Private or managed downloads need the appropriate guard. Missing or private named profiles return 404. Inspect `apps/my-dev-studio/src/features/cv/get-response.ts` for response integration. Never log definitions or bytes.
4. Run `pnpm exec vitest run --project @shared/assistant packages/assistant/src/cv/pdf/render.test.ts`. For layout changes inspect fictional output for overflow, labels and hidden fields. For changed downloads test access and headers. Inspect the generator before running it and keep generated PDFs out of commits unless requested.
