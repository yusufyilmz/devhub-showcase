# CV package map

Package `@shared/assistant/cv` in `packages/assistant`.

| Symbol | Role |
| --- | --- |
| `createCvData` | Profile fields, labels, layout numbers, and visibility flags for the template |
| `createCvDefinition` | pdfmake document definition |
| `renderCv` | PDF bytes |
| `cvHelpers` | Handlebars helpers shared with the CLI generator |
| `cvFormats` | CV layout metrics inside `src/cv/pdf/data.ts` |

| Export | File |
| --- | --- |
| `@shared/assistant/cv` | `src/cv/index.ts` |
| `@shared/assistant/cv.hbs` | `templates/cv.json.hbs` with types from `src/cv/pdf/cv-template.d.ts` |

## App routes that call the renderer

| Route | Who it serves |
| --- | --- |
| `src/app/[username]/cv.pdf/route.ts` | Published profile for that username |
| `src/app/cv.pdf/route.ts` | Original main portfolio PDF |
| `src/app/(platform)/portfolios/[id]/cv.pdf/route.ts` | Compatibility id route |
| `src/app/(platform)/portfolios/examples/[slug]/cv.pdf/route.ts` | Public example |
| `src/app/studio/portfolios/[id]/cv.pdf/route.ts` | Guarded managed download |
| `src/app/api/cv/route.ts` | Authenticated personal download |

The feature helper is `apps/my-dev-studio/src/features/cv/get-response.ts`. Change authorization in the route that calls it, not in this package.

## Renderer invariants

- Fonts load from pdfmake's virtual filesystem.
- Remote and local URL access policies stay closed.
- Missing `cvLayout` selects `classic`.
- Labels follow `cvLanguage`.
- Email and language blocks follow `cvSettings` flags. Read `createCvData` for the full list before editing one flag.
- Profile strings stay data.

## Checks

```sh
pnpm --filter @shared/assistant typecheck
pnpm exec vitest run --project @shared/assistant packages/assistant/src/cv/pdf/render.test.ts
```

## Source folders

- `src/cv/pdf/data.ts` prepares projected profile data and layout metrics.
- `src/cv/pdf/definition.ts` owns document definitions and shared Handlebars helpers.
- `src/cv/pdf/render.ts` configures safe in-memory fonts and produces PDF bytes.
- ATS content and section ordering live alongside those modules, with colocated tests.
- `src/cv/pdf/cv-template.d.ts` types the `@shared/assistant/cv.hbs` export.
