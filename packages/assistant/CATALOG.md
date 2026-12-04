<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# Assistant catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "portfolio" --package @shared/assistant --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/assistant`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

Focused writing and section feedback run through PortfolioEditModel. The focused-assistant helper sends selected source text only and reconstructs validated proposals. See docs/features/assistant-guidance.md for review, configuration and publication snapshot behavior.

Provider configuration and optional text streaming live in src/chat/services/provider.ts (AssistantService). Workflows own task context and validation; use the service for provider access, not a second business workflow. See docs/features/assistant-configuration.md for saved agents and external prompts. Text budgets are checked in src/chat/services/token-budget.ts before generation. See docs/features/assistant-rollout.md for the rollout and copy-ready prompts.

Portfolio and editing assistants for `@shared/assistant`. Workflows call a provider. They do not authorize a user or write a profile.

HomeChatLauncher in src/chat/components/chat-launcher/chat-launcher.tsx composes the shared ChatComposer and opens the authenticated Studio assistant below the capabilities strip. ChatComposer also accepts optional controls and a message length limit for Fitness. ChatComposer and StudioChatScreen from @shared/ui/display provide the compact icon composer and centered assistant thread with starter prompts. Visitor mode accepts the portfolio name and back link, with public questions as suggestions. They receive callbacks and do not fetch or save data. Styles use shared semantic, spacing, elevation and radius tokens.

| Export | Path | Use |
| --- | --- | --- |
| `@shared/assistant` | `src/index.ts` | Chat, edit, and CV import workflows, plus formatters |
| `@shared/assistant/fitness` | `src/fitness/services/fitness-assistant.ts` | Private Fitness plan and reminder proposals |
| `@shared/assistant/fitness-contract` | `src/fitness/schemas/fitness-assistant-contract.ts` | Shared Fitness proposal schemas |

| Symbol | Use |
| --- | --- |
| `PortfolioChatModel` | Visitor chat over published knowledge |
| `PortfolioEditModel` | Owner draft proposals |
| `proposeInterviewPrep` | Private interview brief using selected CV evidence |
| `CvImportModel` | Reviewed extraction from an uploaded CV |
| `createCVModel`, `formatAllCV`, `formatters` | CV text prepared for a model |
| `MessageProcessor` | Chat reply classification |
| `greetingMessage`, `failureMessage`, and the other message helpers | Fixed assistant copy |

Chat presentation lives in `packages/assistant/src/chat/components`. Use `@shared/assistant/chat-ui`, `@shared/assistant/chat-section`, `@shared/assistant/chat/assistant`, `@shared/assistant/chat/portfolio`, or `@shared/assistant/chat/premium`. Shared portfolio chat workflows live in `src/chat/services`; app features bind configuration and browser/server transport.

## Shared backend entry points

| Export | Implementation | Responsibility |
| --- | --- | --- |
| `@shared/assistant/chat` | `src/chat/services/main-portfolio-chat.ts` | Main portfolio context/publication checks and rate limits |
| `@shared/assistant/premium-chat` | `src/chat/services/premium-portfolio-chat.ts` | Pro eligibility, usage reservations, answers and publication rechecks |
| `@shared/assistant/fitness-context` | `src/fitness/services/fitness-context.ts` | Bounded task, workout and reminder context |
| `@shared/assistant/workout-draft` | `src/fitness/services/workout-draft.ts` | Validated exercise/set draft additions without persistence |

Chat factories receive a configuration callback. No shared backend imports app environment modules. Chat tests are colocated under `src/chat/services`. Workout draft tests are colocated under `src/fitness/services`.

## Client surfaces and portfolio composition

| Export | Source | Responsibility |
| --- | --- | --- |
| `@shared/assistant/chat-ui` | `src/chat/components/index.ts` | Chat controls, screen and panel composition |
| `@shared/assistant/visitor-chat` | `src/chat/components/portfolio-visitor-chat.tsx` | Visitor session/history, streaming and injected premium server action |
| `@shared/assistant/studio-chat` | `src/chat/components/studio-chat.tsx` | Private draft proposal and save screen |
| `@shared/assistant/stream-client` | `src/chat/services/portfolio-stream.ts` | Portfolio answer streaming and cancellation |
| `@shared/assistant/agent-companion` | `src/chat/components/agent-companion/index.ts` | Companion presentation and progress hooks |
| `@shared/assistant/companion-guides` | `src/companion/components/guides.ts` | Studio, portfolio and Fitness guide content and observed progress |
| `@shared/assistant/studio-companion` | `src/companion/components/studio-companion.tsx` | Studio navigation companion |
| `@shared/assistant/fitness-ui` | `src/fitness/components/index.ts` | Plan assistant, companion overlay, proposals and editor target contract |
| `@shared/assistant/studio-workspace` | `src/studio/components/workspace/index.ts` | Profile editor, draft preview, publication, history and private CV versions |
| `@shared/assistant/studio` | `src/studio/components/index.ts` | AI editors, CV import/review and PDF settings |
| `@shared/assistant/portfolio` | `src/portfolio/components/index.ts` | Reusable portfolio/editor surfaces |
| `@shared/assistant/portfolio-preview` | `src/portfolio/components/portfolio-preview/index.ts` | Responsive previews |
| `@shared/assistant/management-ui` | `src/studio/components/management/index.ts` | Managed profile create/edit/transfer composition |
| `@shared/assistant/password-gate` | `src/portfolio/components/access/portfolio-password-gate.tsx` | Public password entry and unlock interaction |

Fitness components receive authenticated `request` and device `notify` callbacks from the app. Visitor chat receives its premium server action from the route. Shared code never imports app source, app env modules or server session helpers. Primitive controls, theme tokens and styles remain in `@shared/ui`; moved component styles use explicit public stylesheet paths.

## Portfolio server helpers and CV rendering

| Export | Source | Responsibility |
| --- | --- | --- |
| pnpm `@shared/assistant/portfolio-branding` | `src/portfolio/services/portfolio-branding.ts` | Escaped SVG initials and accent colors |
| `@shared/assistant/portfolio-metadata` | `src/portfolio/services/portfolio-metadata.ts` | Metadata builder receiving platform defaults |
| `@shared/assistant/structured-data` | `src/portfolio/services/profile-structured-data.ts` | Profile structured data |
| `@shared/assistant/cv-response` | `src/cv/services/cv-response.ts` | No-cache CV download response factory with indexing headers |
| `@shared/assistant/cv` | `src/cv/components/index.ts` | `createCvData`, `createCvDefinition`, `renderCv` and `cvHelpers` |
| `@shared/assistant/cv.hbs` | `templates/cv.json.hbs` | Handlebars source typed by `src/cv/schemas/cv-template.d.ts` |

PDF data, definition, rendering, ATS content and section ordering are separate colocated modules and tests. Fonts are in memory and local/remote asset access is disabled. CV projection, private versions and public snapshots retain separate visibility rules. The former `@shared/templates` package has been removed; import these entry points directly.

App-specific factory bindings are colocated with pages/routes under `apps/my-dev-studio/app`. Private sibling files hold shared request/session bindings. The former studio, home, reviews, portfolio, platform and chat feature directories are removed; reusable logic lives in this package or `@shared/lib`. See [migration verification](../../docs/testing/manual/assistant-package.md).

## Generated package reference

| Import | Source / condition | Declared symbols |
| --- | --- | --- |
| `@shared/assistant` | `./src/index.ts` | `CvImportModel`, `MessageProcessor`, `PortfolioChatModel`, `PortfolioEditModel`, `applicationDraft`, `assessJobMatches`, `createCVModel`, `cvWelcomeMessage`, `failureMessage`, `formatAllCV`, `formatters`, `goodbyeMessage`, `greetingMessage`, `notMeaningfulMessage`, `outOfTopicMessage`, `prepareJobApplication`, `processErrorMessage`, `proposeInterviewPrep`, `referralFinishMessage`, `referralWelcomeMessage`, `simpleResponseMessage`, `unknownMessage` |
| `@shared/assistant/agent-companion` | `./src/chat/components/agent-companion/index.ts` | `AgentCompanion`, `type AgentActivity`, `type AgentCompanionProps`, `type AgentFeature`, `type AgentGuide`, `type AgentNotice` |
| `@shared/assistant/chat` | `./src/chat/services/main-portfolio-chat.ts` | `createMainPortfolioChat`, `portfolioChatInput` |
| `@shared/assistant/chat-bubble` | `./src/chat/components/chat-bubble/index.ts` | `ChatBubble`, `type ChatBubbleProps` |
| `@shared/assistant/chat-section` | `./src/chat/components/chat-section/index.ts` | `ChatInput`, `ChatMessageBox`, `ChatMessageItem`, `ChatPopupContainer`, `ChatSection` |
| `@shared/assistant/chat-ui` | `./src/chat/components/index.ts` | `AgentCompanion`, `Chat`, `ChatBubble`, `ChatComposer`, `ChatHeader`, `ChatInput`, `ChatMessageBubble`, `ChatPanel`, `ChatSection`, `ChatSidebar`, `ChatTypingIndicator`, `HomeChatLauncher`, `PortfolioChat`, `PremiumWidget`, `PremiumWidgetView`, `StudioChatScreen`, `type ChatBubbleProps`, `type ChatHeaderProps`, `type ChatInputProps`, `type ChatMessage`, `type ChatMessageBubbleProps`, `type ChatPanelMessage`, `type ChatProps`, `type ChatSidebarItem`, `type ChatSidebarProps`, `type ChatSidebarSection`, `type ChatTypingIndicatorProps`, `type PortfolioChatProps` |
| `@shared/assistant/chat/assistant` | `./src/chat/components/assistant-chat/index.ts` | `ChatAvatar`, `ChatAvatarGroup`, `ChatBubble`, `ChatBubbleGroup`, `ChatBubbleReactions`, `ChatBubbleTimestamp`, `ChatInput`, `ChatInputAction`, `ChatList`, `ChatListEmpty`, `ChatListItem`, `ChatListSeparator`, `ChatMessageActionGroup`, `ChatMessageActions`, `ChatQuickReactions`, `ChatTyping`, `ChatTypingText`, `type ChatAvatarGroupProps`, `type ChatAvatarProps`, `type ChatBubbleGroupProps`, `type ChatBubbleProps`, `type ChatBubbleReactionsProps`, `type ChatBubbleTimestampProps`, `type ChatInputActionProps`, `type ChatInputProps`, `type ChatListEmptyProps`, `type ChatListItemProps`, `type ChatListProps`, `type ChatListSeparatorProps`, `type ChatMessageAction`, `type ChatMessageActionGroupProps`, `type ChatMessageActionsProps`, `type ChatQuickReactionsProps`, `type ChatTypingProps`, `type ChatTypingTextProps` |
| `@shared/assistant/chat/launcher` | `./src/chat/components/chat-launcher/chat-launcher.tsx` | `HomeChatLauncher` |
| `@shared/assistant/chat/portfolio` | `./src/chat/components/portfolio-chat/index.ts` | `PortfolioChat`, `type PortfolioChatProps` |
| `@shared/assistant/chat/premium` | `./src/chat/components/premium-chat/index.ts` | `PremiumWidget`, `PremiumWidgetView` |
| `@shared/assistant/companion-guides` | `./src/companion/components/guides.ts` | `fitnessGuide`, `portfolioGuide`, `studioEditorGuide`, `studioHomeGuide`, `studioPublicGuide` |
| `@shared/assistant/cv` | `./src/cv/components/index.ts` | `createCvData`, `createCvDefinition`, `cvHelpers`, `orderCvContent`, `renderCv` |
| `@shared/assistant/cv-response` | `./src/cv/services/cv-response.ts` | `createCvResponse` |
| `@shared/assistant/cv.hbs` | `default: ./templates/cv.json.hbs`, `types: ./src/cv/schemas/cv-template.d.ts` | `default` |
| `@shared/assistant/fitness` | `./src/fitness/services/fitness-assistant.ts` | `proposeFitnessChange` |
| `@shared/assistant/fitness-context` | `./src/fitness/services/fitness-context.ts` | `assistantContext`, `canSuggestSubtasks`, `planTasks`, `reminderTarget`, `workoutTarget` |
| `@shared/assistant/fitness-contract` | `./src/fitness/schemas/fitness-assistant-contract.ts` | `fitnessAssistantRequest`, `fitnessProposalSchema`, `fitnessSuggestionSchema`, `reminderProposalSchema`, `taskEditProposalSchema`, `type FitnessAssistantRequest`, `type FitnessSuggestion`, `type ReminderProposal`, `type TaskEditProposal`, `type WorkoutProposal`, `workoutProposalSchema` |
| `@shared/assistant/fitness-ui` | `./src/fitness/components/index.ts` | `FitnessCompanion`, `PlanAssistant`, `type TaskEditorTarget` |
| `@shared/assistant/management-ui` | `./src/studio/components/management/index.ts` | `CreatePortfolio`, `ManagedWorkspace`, `TransferPortfolio` |
| `@shared/assistant/pageforge-proposal` | `./src/studio/services/pageforge-proposal.ts` | `PageForgeProposalModel`, `buildPageForgeSiteProposal`, `editPageForgeSectionCopy`, `type PageForgeTokenUsage` |
| `@shared/assistant/password-gate` | `./src/portfolio/components/access/portfolio-password-gate.tsx` | `PortfolioPasswordGate` |
| `@shared/assistant/portfolio` | `./src/portfolio/components/index.ts` | `AssistantFeedback`, `AssistantTools`, `CvVersionsEditor`, `DraftPreviewPane`, `DraftRecovery`, `EditorGuidance`, `EditorWorkspace`, `FieldVisibilityEditor`, `GuidedOnboarding`, `JobsDashboard`, `LanguageSettingsEditor`, `PasswordGate`, `PortfolioTypePicker`, `ProfileFields`, `ProposalComparison`, `PublicationControls`, `PublishedSources`, `RevisionHistory`, `SetupNavigation`, `StudioHeading`, `StudioShell`, `TemplatePicker`, `type SetupStep`, `useDraftRecovery`, `usePortfolioHistory` |
| `@shared/assistant/portfolio-branding` | `./src/portfolio/services/portfolio-branding.ts` | `brandColor`, `portfolioIcon` |
| `@shared/assistant/portfolio-metadata` | `./src/portfolio/services/portfolio-metadata.ts` | `createPortfolioMetadata` |
| `@shared/assistant/portfolio-preview` | `./src/portfolio/components/portfolio-preview/index.ts` | `ResponsivePortfolioPreview`, `type ResponsivePortfolioPreviewProps` |
| `@shared/assistant/premium-chat` | `./src/chat/services/premium-portfolio-chat.ts` | `createPremiumPortfolioChat`, `premiumChatInput` |
| `@shared/assistant/stream-client` | `./src/chat/services/portfolio-stream.ts` | `streamPortfolioAnswer` |
| `@shared/assistant/structured-data` | `./src/portfolio/services/profile-structured-data.ts` | `createProfileStructuredData` |
| `@shared/assistant/studio` | `./src/studio/components/index.ts` | `AiAssistantEditor`, `AiProfileEditor`, `CvImportEditor`, `CvImportReview`, `CvSettingsEditor` |
| `@shared/assistant/studio-chat` | `./src/chat/components/studio-chat.tsx` | `StudioChat` |
| `@shared/assistant/studio-companion` | `./src/companion/components/studio-companion.tsx` | `StudioCompanion` |
| `@shared/assistant/studio-workspace` | `./src/studio/components/workspace/index.ts` | `OwnerRevisionHistory`, `PrivateCvVersions`, `ProfileEditor`, `ProfilePublication`, `type StudioPreviewProps` |
| `@shared/assistant/visitor-chat` | `./src/chat/components/portfolio-visitor-chat.tsx` | `PortfolioVisitorChat` |
| `@shared/assistant/workout-draft` | `./src/fitness/services/workout-draft.ts` | `appendWorkoutDraft` |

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
| `test`         | `vitest`                                                                  |
| `typecheck`    | `tsc --noEmit`                                                            |
| `types:check`  | `pnpm typecheck`                                                          |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/billing`           | `workspace:*`    | dependencies    |
| `@shared/config`            | `workspace:*`    | dependencies    |
| `@shared/env`               | `workspace:*`    | dependencies    |
| `@shared/lib`               | `workspace:*`    | dependencies    |
| `@shared/notifications`     | `workspace:*`    | dependencies    |
| `@shared/runtime`           | `workspace:*`    | dependencies    |
| `@shared/ui`                | `workspace:*`    | dependencies    |
| `@shared/utils`             | `workspace:*`    | dependencies    |
| `class-variance-authority`  | `^0.7.1`         | dependencies    |
| `cn`                        | `^0.5.2`         | dependencies    |
| `compromise`                | `14.20.0`        | dependencies    |
| `handlebars`                | `4.7.10`         | dependencies    |
| `js-tiktoken`               | `1.0.21`         | dependencies    |
| `lucide-react`              | `^1.86.0`        | dependencies    |
| `next`                      | `16.4.6`         | dependencies    |
| `openai`                    | `7.62.0`         | dependencies    |
| `pdfmake`                   | `0.3.15`         | dependencies    |
| `pino`                      | `10.4.0`         | dependencies    |
| `react`                     | `19.3.1`         | dependencies    |
| `react-dom`                 | `19.3.1`         | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/cli`               | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@storybook/react-vite`     | `^11.0.2`        | devDependencies |
| `@types/node`               | `26.6.6`         | devDependencies |
| `@types/pdfmake`            | `0.3.3`          | devDependencies |
| `storybook`                 | `^11.0.2`        | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
