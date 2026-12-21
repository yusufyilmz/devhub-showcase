# CV rendering and downloads

The renderer is `@internal/assistant/cv`. For extraction or import, use [Assistant](assistant.md). For access-only changes, start at the calling [Studio route](studio.md).

1. Inspect `packages/assistant/src/cv/pdf`. Follow `createCvData` in `data.ts`, `createCvDefinition` in `definition.ts` and `renderCv` in `render.ts`. Check the selected layout, including ATS content and section ordering. Keep the website and generator aligned on `@internal/assistant/cv.hbs` and JSON escaping. Treat profile strings as data.
2. Respect `cvLanguage`, `cvLayout`, `cvSettings`, field visibility and accent independently of the website. Retain the classic, 9pt and A4 fallbacks for older documents. Use virtual fonts and disallow loading local or remote assets from profile values.
3. Keep eligibility in the route. Inspect `apps/my-dev-studio/src/features/cv/services/get-response.ts` and its `@internal/assistant/cv-response` binding. Never log definitions or bytes.
   - In `apps/my-dev-studio/src/app/[username]/cv.pdf/route.ts`, serve only the [published CV snapshot](../../../../docs/dev-studio/publication.md#drafts-and-published-snapshots). Protected downloads require a valid visitor session via `readProtectedProfile` with `"cv"`. Missing, private and locked CVs return 404 without rendering.
   - An eligible previous username redirects directly to the current CV with 308, no caching and `?view=1` preserved for inline previews. Cover both redirect and denied access in `route.test.ts`.
   - Keep saved downloads separate. `/api/cv` requires `requireWorkspace` and `/studio/portfolios/[id]/cv.pdf` uses `managedPortfolioWorkspace`.
4. Run `pnpm exec vitest run --project @internal/assistant packages/assistant/src/cv/pdf/render.test.ts`. For layout changes inspect fictional output for overflow, labels and hidden fields. For changes to PDF bytes, access or headers, run the affected download route tests as well. Inspect the generator before running it and keep generated PDFs out of commits unless requested.
