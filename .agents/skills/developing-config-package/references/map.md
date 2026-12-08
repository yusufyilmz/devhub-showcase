# Config package map

Package `@shared/config` in `packages/config`. No database client and no authorization.

## Source

| Path | Owns |
| --- | --- |
| `packages/types/src/profile/profile/contract.ts` | `PortfolioProfile` and the default `profile` |
| `src/profile/branding.ts` | `getNameInitials` |
| `packages/types/src/profile/profile/demo-profile.json` | Fictional demo document |
| `packages/types/src/portfolio/themes.ts` | Theme ids, palettes, preview accents |
| `packages/types/src/portfolio/languages.ts` | Languages, portfolio copy, period formatting |
| `packages/types/src/portfolio/portfolio-types.ts` | `PortfolioType`, `CvLayout` |
| `packages/types/src/portfolio/portfolio-sections.ts` | Built-in section ids, labels, and order |
| `packages/types/src/section/authorable-sections.ts` | Authorable families and `MAX_CUSTOM_SECTIONS` |
| `packages/types/src/section/section-registry.ts` | Registry and built-in order |
| `packages/types/src/section/section-compositions.ts` | Compositions |
| `packages/types/src/section/custom-sections.ts` | Custom section ids and views |
| `packages/types/src/section/section-source.ts` | Source extraction from a profile |
| `packages/types/src/section/section-content.ts` | Content shapes |
| `packages/types/src/section/section-templates.ts` | Template type shapes |
| `src/copy/site-copy` | Navbar, footer, CV, chat, errors, metadata, structured data |
| `src/copy/chat-messages` | Chat copy bundled into `copy.chatMessages` |
| `src/variables` | Shared variables, `sites-config.json`, variable schema |
| `src/urls` | Shared URL helpers for config |
| `src/constants.ts` | `CHATSIZE`, `dataStyle`, `effects`, `style` |
| `src/index.ts` | Public root |
| `CATALOG.md` | Public inventory |

## Field change checklist

- [ ] Type and default in `packages/types/src/profile/profile/contract.ts`
- [ ] Optional in the Zod schema so old documents parse
- [ ] Import and template mapping if the field can arrive from CV, Google, or PageForge
- [ ] Renderer and editor
- [ ] CV template only if the PDF shows it
- [ ] Catalog row if the public export list changes
- [ ] Test with the field absent

## Values that stay independent

| Portfolio choice | PDF choice |
| --- | --- |
| Portfolio language via `getPortfolioCopy` and the profile language field | `cvLanguage` |
| `portfolioThemes` and accent | `cvLayout`, `cvSettings`, CV accent derived at render time |
| Section visibility on the page | Whether that block is included in the PDF |

Read `packages/assistant/src/cv/pdf/data.ts` `createCvData` before assuming a profile flag hides a PDF block. Flags such as `showEmail` and `includeLanguages` are applied there.

## Checks

```sh
pnpm --filter @shared/config typecheck
pnpm exec vitest run --project unit packages/lib/src/domain
```
