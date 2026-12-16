<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# Assistant catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "assistant" --package @shared/assistant --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/assistant`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

Use `@shared/assistant/chat/ui` for visitor chat and the home launcher, `@shared/assistant/studio/ui` for private editing and `@shared/assistant/companion/ui` for guided launchers. The [source map](README.md) lists the model, CV and PDF workflows.

Visitor requests use published portfolio context. Studio proposals are reviewed before saving. Apps supply verified identity and environment settings. The browser stream entry point is `@shared/assistant/stream-client`.

## Generated package reference

| Import                                 | Source / condition                                                         | Declared symbols                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/assistant`                    | `./src/index.ts`                                                           | `CvImportModel`, `MessageProcessor`, `PortfolioChatModel`, `PortfolioEditModel`, `assessJobMatches`, `createCVModel`, `cvWelcomeMessage`, `failureMessage`, `formatAllCV`, `formatters`, `goodbyeMessage`, `greetingMessage`, `notMeaningfulMessage`, `outOfTopicMessage`, `prepareJobApplication`, `processErrorMessage`, `proposeInterviewPrep`, `referralFinishMessage`, `referralWelcomeMessage`, `simpleResponseMessage`, `unknownMessage`                        |
| `@shared/assistant/chat`               | `./src/chat/index.ts`                                                      | `createMainPortfolioChat`, `createPremiumPortfolioChat`, `portfolioChatInput`, `premiumChatInput`                                                                                                                                                                                                                                                                                                                                                                      |
| `@shared/assistant/chat/ui`            | `./src/chat/ui/index.ts`                                                   | `ChatSection`, `HomeChatLauncher`, `PortfolioChat`, `PortfolioVisitorChat`, `PremiumWidget`, `PremiumWidgetView`, `PublicChat`, `type PortfolioChatProps`                                                                                                                                                                                                                                                                                                              |
| `@shared/assistant/companion`          | `./src/companion/index.ts`                                                 | `fitnessCompanionFeatures`, `fitnessGuide`, `portfolioGuide`, `portfolioVisitorFeatures`, `studioCompanionFeatures`, `studioEditorGuide`, `studioHomeGuide`, `studioPublicGuide`, `type AgentCompanionProps`, `type AgentFeature`, `type AgentGuide`, `type AgentNotice`, `type CompanionEvent`, `type CompanionFeed`                                                                                                                                                  |
| `@shared/assistant/companion/ui`       | `./src/companion/ui/index.ts`                                              | `FitnessCompanion`, `GuidedCompanion`, `StudioCompanion`                                                                                                                                                                                                                                                                                                                                                                                                               |
| `@shared/assistant/cv`                 | `./src/cv/index.ts`                                                        | `createCvData`, `createCvDefinition`, `createCvResponse`, `cvHelpers`, `orderCvContent`, `renderCv`, `type Achievement`, `type CVModel`, `type CVModelKey`, `type CVModelValue`, `type Certificate`, `type Character`, `type ChatCategory`, `type ContactInfo`, `type Education`, `type Experience`, `type Language`, `type MessageWithoutModel`, `type PersonalInformation`, `type Project`, `type Reference`, `type Skill`, `type Skills`, `type TechnicalChallenge` |
| `@shared/assistant/cv-response`        | `./src/cv/pdf/cv-response.ts`                                              | `createCvResponse`                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@shared/assistant/cv.hbs`             | `default: ./templates/cv.json.hbs`, `types: ./src/cv/pdf/cv-template.d.ts` | `default`                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@shared/assistant/fitness`            | `./src/fitness/index.ts`                                                   | `assistantContext`, `canSuggestSubtasks`, `planTasks`, `proposeFitnessChange`, `reminderTarget`                                                                                                                                                                                                                                                                                                                                                                        |
| `@shared/assistant/fitness-context`    | `./src/fitness/fitness-context.ts`                                         | `assistantContext`, `canSuggestSubtasks`, `planTasks`, `reminderTarget`                                                                                                                                                                                                                                                                                                                                                                                                |
| `@shared/assistant/jobs`               | `./src/jobs/index.ts`                                                      | `assessJobMatches`, `prepareJobApplication`, `proposeInterviewPrep`                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@shared/assistant/pageforge-proposal` | `./src/studio/pageforge-proposal.ts`                                       | `PageForgeProposalModel`, `buildPageForgeSiteProposal`, `editPageForgeSectionCopy`, `type PageForgeTokenUsage`                                                                                                                                                                                                                                                                                                                                                         |
| `@shared/assistant/stream-client`      | `./src/chat/portfolio-stream.ts`                                           | `streamPortfolioAnswer`                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@shared/assistant/studio`             | `./src/studio/index.ts`                                                    | `PageForgeProposalModel`, `PortfolioEditModel`, `answerStudioQuestion`, `buildPageForgeSiteProposal`, `editPageForgeSectionCopy`, `focusedWriting`, `studioAgentInstructions`, `type PageForgeTokenUsage`                                                                                                                                                                                                                                                              |
| `@shared/assistant/studio/ui`          | `./src/studio/ui/index.ts`                                                 | `AiAssistantEditor`, `AiProfileEditor`, `StudioChat`                                                                                                                                                                                                                                                                                                                                                                                                                   |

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
| `test`         | `vitest run`                                                              |
| `typecheck`    | `tsc --noEmit`                                                            |
| `types:check`  | `pnpm typecheck`                                                          |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/billing`           | `workspace:*`    | dependencies    |
| `@shared/config`            | `workspace:*`    | dependencies    |
| `@shared/env`               | `workspace:*`    | dependencies    |
| `@shared/i18n`              | `workspace:*`    | dependencies    |
| `@shared/lib`               | `workspace:*`    | dependencies    |
| `@shared/pageforge`         | `workspace:*`    | dependencies    |
| `@shared/runtime`           | `workspace:*`    | dependencies    |
| `@shared/types`             | `workspace:*`    | dependencies    |
| `@shared/ui`                | `workspace:*`    | dependencies    |
| `compromise`                | `14.21.0`        | dependencies    |
| `handlebars`                | `4.7.10`         | dependencies    |
| `js-tiktoken`               | `1.0.21`         | dependencies    |
| `lucide-react`              | `^1.91.0`        | dependencies    |
| `openai`                    | `7.74.0`         | dependencies    |
| `pdfmake`                   | `0.3.16`         | dependencies    |
| `pino`                      | `10.4.0`         | dependencies    |
| `react`                     | `19.3.1`         | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/test-fixtures`     | `workspace:*`    | devDependencies |
| `@shared/tsdown-config`     | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@storybook/react-vite`     | `^11.0.5`        | devDependencies |
| `@testing-library/react`    | `16.3.3`         | devDependencies |
| `@types/node`               | `26.6.12`        | devDependencies |
| `@types/pdfmake`            | `0.3.3`          | devDependencies |
| `@types/react`              | `19.3.3`         | devDependencies |
| `@types/react-dom`          | `19.3.0`         | devDependencies |
| `jsdom`                     | `31.2.0`         | devDependencies |
| `react-dom`                 | `19.3.1`         | devDependencies |
| `storybook`                 | `^11.0.5`        | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
