<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# Config catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "theme" --package @shared/config --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/config`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

projectPublicProfile builds independent website/CV data projections; contactFields and OutputFields define structured contact exclusions. The public storage boundary is still under construction in PR84.

portfolioTemplates and applyPortfolioTemplate configure profession compositions without copying sample facts or altering privacy/PDF settings. cvLayouts includes ATS-friendly and ATS-friendly compact.

Profile shape, themes, copy, and section metadata for `@shared/config`. This package does not read a database or authorize a request.

| Export | Path | Use |
| --- | --- | --- |
| `@shared/config` | `src/index.ts` | Profile, themes, languages, copy, and sections |
| `@shared/config/variables` | `src/variables` | Shared variables |
| `@shared/config/urls` | `src/urls` | App API paths, Trello proxy/API paths, external fetch URLs |
| `@shared/config/sections` | `src/sections` | Section metadata without the rest of the package |

| Area                                     | Use                                             |
| ---------------------------------------- | ----------------------------------------------- |
| `profile`, `PortfolioProfile`            | Default profile and the persisted profile shape |
| Companion feature copy                   | Feature catalog and local fallback for tips     |
| `copy`                                   | Site, chat, CV, and error copy                  |
| `languages`, `getPortfolioCopy`          | Portfolio and CV labels                         |
| `portfolioTypes`, `cvLayouts`            | Layout and PDF format choices                   |
| `portfolioThemes`, `portfolioAccents`    | Theme palettes and preview accents              |
| `authorableSections`                     | Section families an owner can add               |
| `sectionRegistry`, `sectionCompositions` | Built-in section order and compositions         |
| `section-templates` types                | Saved and exported section template shapes      |

`PortfolioProfile.publicationVisibility` stores the draft/publication discovery choice (`public` or `unlisted`); omitted values preserve public discovery. Unlisted is public by link and does not provide password protection.

## Generated package reference

| Import | Source / condition | Declared symbols |
| --- | --- | --- |
| `@shared/config` | `./src/index.ts` | `BASE_URLS`, `CHATSIZE`, `MAX_CUSTOM_SECTIONS`, `applyPortfolioTemplate`, `authorableSectionTypes`, `authorableSections`, `builderSnapshotIsPublic`, `contactFields`, `copy`, `createSiteFromLegacy`, `customSectionViews`, `cvLayouts`, `dataStyle`, `effects`, `environment`, `fitnessCompanionFeatures`, `formatPortfolioPeriod`, `getNameInitials`, `getPortfolioCopy`, `getPortfolioEntries`, `getPortfolioSectionOrder`, `getPortfolioSections`, `getPortfolioThemeAppearance`, `getPortfolioThemeVariables`, `getPreviewAccent`, `getSectionItems`, `getSectionLayouts`, `getSectionRenderers`, `getSocialWork`, `getThemePalette`, `languages`, `layoutSupportsRegion`, `loginSites`, `myDevStudioLogin`, `myFitnessAppLogin`, `pageKinds`, `pageLayoutChoices`, `pageLayoutIds`, `pageLayoutRegions`, `pageLimits`, `pageRegionIds`, `placementSurfaces`, `placementWidths`, `portfolioAccentIds`, `portfolioAccents`, `portfolioSectionIds`, `portfolioSectionLabels`, `portfolioTemplates`, `portfolioThemes`, `portfolioTypes`, `portfolioVisitorFeatures`, `profile`, `projectBuilderProfile`, `projectPublicProfile`, `resolveSectionSource`, `sectionCompositionIds`, `sectionCompositions`, `sectionLayoutIds`, `sectionRegistry`, `sectionRendererViews`, `selectPortfolioContent`, `site`, `storage`, `studioCompanionFeatures`, `style`, `type AuthorableSectionType`, `type ColorMode`, `type ContactField`, `type CustomSection`, `type CustomSectionId`, `type CvLayout`, `type Language`, `type LoginSiteId`, `type OutputFields`, `type PageDocument`, `type PageKind`, `type PageLayoutId`, `type PageRegionId`, `type PlacementPresentation`, `type PlacementReference`, `type PlacementSurface`, `type PlacementWidth`, `type PortfolioAccentId`, `type PortfolioEntryId`, `type PortfolioProfile`, `type PortfolioSection`, `type PortfolioSectionId`, `type PortfolioSectionSettings`, `type PortfolioSiteDocument`, `type PortfolioTheme`, `type PortfolioType`, `type SavedSectionTemplate`, `type SectionComposition`, `type SectionOptions`, `type SectionPlacement`, `type SectionRendererId`, `type SectionSource`, `type SectionSourceField`, `type SectionTemplateFile`, `type Storage`, `type Urls`, `urls` |
| `@shared/config/copy` | `./src/copy/index.ts` | `copy`, `fitnessCompanionFeatures`, `loginSites`, `myDevStudioLogin`, `myFitnessAppLogin`, `portfolioVisitorFeatures`, `studioCompanionFeatures`, `type LoginSiteId` |
| `@shared/config/portfolios` | `./src/portfolio/index.ts` | `applyPortfolioTemplate`, `contactFields`, `cvLayouts`, `formatPortfolioPeriod`, `getPortfolioCopy`, `getPortfolioSectionOrder`, `getPortfolioSections`, `getPortfolioThemeAppearance`, `getPortfolioThemeVariables`, `getPreviewAccent`, `getThemePalette`, `languages`, `portfolioAccentIds`, `portfolioAccents`, `portfolioSectionIds`, `portfolioSectionLabels`, `portfolioTemplates`, `portfolioThemes`, `portfolioTypes`, `projectPublicProfile`, `type ColorMode`, `type ContactField`, `type CvLayout`, `type Language`, `type OutputFields`, `type PortfolioAccentId`, `type PortfolioSectionId`, `type PortfolioTheme`, `type PortfolioType` |
| `@shared/config/profile` | `./src/profile/index.ts` | `getNameInitials`, `profile`, `type PortfolioProfile` |
| `@shared/config/sections` | `./src/sections/index.ts` | `MAX_CUSTOM_SECTIONS`, `authorableSectionTypes`, `authorableSections`, `customSectionViews`, `getPortfolioEntries`, `getSectionItems`, `getSectionLayouts`, `getSectionRenderers`, `getSocialWork`, `resolveSectionSource`, `sectionCompositionIds`, `sectionCompositions`, `sectionLayoutIds`, `sectionRegistry`, `sectionRendererViews`, `selectPortfolioContent`, `type AuthorableSectionType`, `type CustomSection`, `type CustomSectionId`, `type PortfolioEntryId`, `type PortfolioSection`, `type PortfolioSectionSettings`, `type SavedSectionTemplate`, `type SectionComposition`, `type SectionOptions`, `type SectionRendererId`, `type SectionSource`, `type SectionSourceField`, `type SectionTemplateFile` |
| `@shared/config/storage` | `./src/storage/index.ts` | `storage`, `type Storage` |
| `@shared/config/theme` | `./src/theme/index.ts` | `themeOptions` |
| `@shared/config/urls` | `./src/urls/index.ts` | `BASE_URLS`, `type Urls`, `urls` |
| `@shared/config/variables` | `./src/variables/index.ts` | `environment`, `site` |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script         | Command                                                                   |
| -------------- | ------------------------------------------------------------------------- |
| `build`        | `tsdown`                                                                  |
| `clean`        | `node -e "require('node:fs').rmSync('dist',{recursive:true,force:true})"` |
| `format`       | `biome format --write .`                                                  |
| `format:check` | `biome format .`                                                          |
| `lint`         | `biome lint .`                                                            |
| `lint:check`   | `biome lint .`                                                            |
| `lint:fix`     | `biome lint --write .`                                                    |
| `typecheck`    | `tsc --noEmit`                                                            |
| `types:check`  | `pnpm typecheck`                                                          |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/cli`               | `workspace:*`    | devDependencies |
| `@shared/env`               | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@shared/utils`             | `workspace:*`    | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
