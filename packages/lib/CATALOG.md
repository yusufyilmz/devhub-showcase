<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# Lib catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "profile" --package @shared/lib --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/lib`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

`@shared/lib` owns shared backend services, repositories, validation, domain models, database clients, and Redis caching. It uses one shared database layer. Source files are grouped by layer; services and repositories are organized into domain folders within each layer.

## Source layout

| Directory | Responsibility |
| --- | --- |
| `src/cache/` | Redis cache access and atomic attempt limits, exported through `@shared/lib/cache` |
| `src/db/` | Shared Postgres connection, anonymous Supabase discovery client, Drizzle tables, seeds and v1 data conversion |
| `src/repositories/` | Profile, workspace, task, planning and portfolio resource persistence |
| `src/services/` | Profile, portfolio, scheduling, meal planning, companion progress and rate limiting |
| `src/types/` | Task, workspace and nutrition models and model defaults |
| `src/schemas/` | Zod schemas and workspace validation |

Repositories receive the database client or transaction they need. Services receive repositories where applicable. The shared database layer does not replace caller-scoped authenticated clients with a global session.

## Public entry points

Public imports use at most **two** path segments after the package name (see AGENTS.md). Existing domain entry points remain available and resolve directly into the new layers.

| Export | Path | Use |
| --- | --- | --- |
| `@shared/lib` | `src/index.ts` | Existing fitness and studio aggregate |
| `@shared/lib/cache` | `src/cache/index.ts` | Redis client and CV, visitor chat, Studio and Fitness attempt limits |
| `@shared/lib/db/*` | `src/db/*` | Shared clients, tables, seeds and v1 conversion |
| `@shared/lib/repositories/profile` | `src/repositories/profile/index.ts` | Supabase profile persistence |
| `@shared/lib/repositories/workspace` | `src/repositories/workspace/index.ts` | Owner-scoped workspace transactions |
| `@shared/lib/repositories/task` | `src/repositories/workspace/task.ts` | Task storage |
| `@shared/lib/repositories/planning` | `src/repositories/workspace/planning.ts` | Planning storage |
| `@shared/lib/services/profile` | `src/services/profile/index.ts` | Profile saves and profile aggregate |
| `@shared/lib/services/task` | `src/services/task/index.ts` | Task operations |
| `@shared/lib/services/rate-limiter` | `src/services/rate-limiter/index.ts` | Rate limiting |
| `@shared/lib/types` | `src/types/index.ts` | Models, defaults, date helpers and existing validation exports |
| `@shared/lib/schemas` | `src/schemas/index.ts` | Validation schemas and workspace validation |
| `@shared/lib/profile` | `src/services/profile/index.ts` | Profile repository contracts, errors and services |
| `@shared/lib/published-profile` | `src/services/profile/published-profile.ts` | Public snapshot reads and username resolution |
| `@shared/lib/user-profile` | `src/services/profile/user-profile.ts` | Verified-account profile bootstrap |
| `@shared/lib/portfolio` | `src/services/portfolio/index.ts` | Published portfolio resources |
| `@shared/lib/studio` | `src/services/studio/index.ts` | Portfolio persistence and resource services |
| `@shared/lib/fitness` | `src/services/fitness/index.ts` | Existing fitness aggregate |
| `@shared/lib/workspace` | `src/services/workspace/index.ts` | Workspace repositories, access and saves |
| `@shared/lib/schedule` | `src/services/schedule/index.ts` | Schedule, agenda and task operations |
| `@shared/lib/meal` | `src/services/meal/index.ts` | Meal, shopping and weekly planning |
| `@shared/lib/companion-progress` | `src/services/companion/index.ts` | Private feature completion |
| `@shared/lib/rate-limiter` | `src/services/rate-limiter/index.ts` | Rate limiting |

Portfolio resource persistence classes retain their existing `*Service` names for callers; their implementations now live under `repositories/`.

Public profile reads use separate explicit website/CV snapshots. Canonical repository saves remain private; the existing publication argument does not publish. Username alias resolution returns no private document or account identity.

Task validation preserves earlier basic details, standalone exercise prescriptions/set history and postponed-workout details without rewriting stored JSON. Workspace writes retain owner filters, atomic transactions and revision conflict guards.

Billing remains owned by `@shared/billing`; this package does not duplicate its implementation.

## Shared app backends

App adapters supply verified identity, cookies and configuration. Shared implementations never import either app.

| Export | Implementation | Responsibility |
| --- | --- | --- |
| `@shared/lib/fitness-notifications` | `src/repositories/notifications/index.ts` | Owner-scoped devices, queues and delivery leases |
| `@shared/lib/fitness-notification-handlers` | `src/services/notifications/index.ts` | Subscriptions, test delivery and reminder dispatch |
| `@shared/lib/fitness-reminders` | `src/services/notifications/reminders.ts` | Timezone/DST-aware reminder calculations |
| `@shared/lib/workspace-defaults` | `src/services/workspace/defaults.ts` | Empty and fictional demo workspaces |
| `@shared/lib/managed-portfolios` | `src/services/management/index.ts` | Managed workspace access composition and saves |
| `@shared/lib/repositories/managed-portfolios` | `src/repositories/management/index.ts` | Membership checks, manager-filtered reads and inserts |
| `@shared/lib/portfolio-publication` | `src/services/portfolio/publication.ts` | Publication status and guarded changes |
| `@shared/lib/publication-schedule` | `src/services/portfolio/schedule.ts` | Schedule, cancel and status operations |
| `@shared/lib/profile-history` | `src/services/profile/history.ts` | Owner-scoped saved revision reads |
| `@shared/lib/portfolio-password` | `src/services/portfolio/password.ts` | Password hashing and signed browser grants |
| `@shared/lib/portfolio-access` | `src/services/portfolio/access.ts` | Cookie-bound protected snapshot reads |
| `@shared/lib/db/portfolio-access` | `src/db/portfolio-access.ts` | Client creation from supplied URL/key |
| `@shared/lib/portfolio-unlock` | `src/services/portfolio/unlock.ts` | Bounded password verification and attempt limits |
| `@shared/lib/portfolio-resources` | `src/services/portfolio/resources.ts` | Published resources and optional testimonials |
| `@shared/lib/portfolio-reviews` | `src/services/portfolio/reviews.ts` | Review queue, moderation and referral intake |
| `@shared/lib/google-profile` | `src/services/profile/google-profile.ts` | Selected Google People fields and bounded IO |

Existing app API tests exercise configured adapters. Persistence, password, reminder and Google IO tests are colocated with shared implementations.

## Domain folders

Services: `profile/`, `portfolio/`, `management/`, `workspace/`, `task/`, `schedule/`, `meal/`, `notifications/`, `companion/`, `rate-limiter/`, `fitness/`, and `studio/`.

Repositories: `profile/`, `portfolio/`, `management/`, `workspace/`, and `notifications/`.

Each domain contains its implementation files and colocated tests. `index.ts` is the domain entry point or the implementation itself. Database code, schemas and common models remain shared under `db/`, `schemas/`, and `types/`. Package exports map existing shallow module imports directly to their owning files; there are no files at the roots of `services/` or `repositories/`.

## Validation, models and database clients

| Export | Source | Use |
| --- | --- | --- |
| `@shared/lib/profiles` | `src/schemas/profile/index.ts` | Profile, CV variant, username, proposal and context validation |
| `@shared/lib/section` | `src/schemas/section/index.ts` | Section schemas |
| `@shared/lib/section-templates` | `src/schemas/section/templates.ts` | Versioned template import/export validation |
| `@shared/lib/project-schemas` | `src/schemas/project/index.ts` | Project request validation |
| `@shared/lib/pageforge-import` | `src/services/portfolio/pageforge-import.ts` | PageForge conversion |
| `@shared/lib/cv-import` | `src/services/profile/cv-import.ts` | Reviewed CV drafts |
| `@shared/lib/cv-file` | `src/services/profile/cv-file.ts` | Bounded CV upload validation |
| `@shared/lib/referral-category` | `src/services/portfolio/referral-category.ts` | Referral category guard |
| `@shared/lib/types` | `src/types/index.ts` | Shared domain, chat, database and resource models |
| `@shared/lib/supabase` | `src/db/clients/index.ts` | Typed browser/server clients and auth middleware |

Generated Supabase schema types live in `src/db/generated/database.types.ts`. Import them through `@shared/lib/types`. Database ownership/publication fixture tests are under `src/db/rls`. Typed auth clients reuse `@shared/auth` without importing an app.

## Redis cache and attempt limits

Import these helpers from `@shared/lib/cache`, a subpath of `@shared/lib`, not a standalone workspace package. They are not re-exported by the package root.

| Symbol | Source | Behavior |
| --- | --- | --- |
| `allowCvImport(userId)` | `src/cache/cv-import-limit.ts` | 3 attempts per user/hour plus a global daily cap; `CV_IMPORT_DAILY_LIMIT` defaults to 100 for missing, non-positive or non-integer values |
| `allowJobResearchImport(userId)` | `src/cache/job-research-import-limit.ts` | 20 ChatGPT report imports per account each hour and 500 per day; hosted deployments without Redis refuse the import |
| `allowPortfolioChat(profileId, sessionId)` | `src/cache/portfolio-chat-limit.ts` | 10 per visitor/minute, 100 per portfolio/hour, 500 global/day |
| `allowStudioAssistant(account)` | `src/cache/studio-assistant-limit.ts` | 10 per account/hour, 100 global/day under `studio-assistant` keys |
| `allowFitnessAssistant(account)` | `src/cache/studio-assistant-limit.ts` | Separate 10 per account/hour and 100 global/day under `fitness-assistant` keys |
| `RedisCacheClient` | `src/cache/redis-cache.ts` | Prefixed `get`, `set`, `expire`, and `incr`; default prefix is `devhub-showcase` |

The attempt helpers use atomic Redis Lua scripts and return booleans. They do not authorize callers. Routes bind verified identities and handle Redis failures without granting access. Server configuration is `REDIS_URL`, `REDIS_TOKEN`, and optional `CV_IMPORT_DAILY_LIMIT`.

`src/cache/cache.ts` and `src/cache/types.ts` are internal cache adapters and contracts, not public exports. The separate `@shared/lib/rate-limiter` (`src/services/rate-limiter/index.ts`) uses `RedisCacheClient` and exposes a throwing `RateLimiter`; it is not the boolean attempt-helper API. The browser service-worker cache belongs to `@shared/utils/cache`.

## Updating this catalog

Check `package.json` exports and the owning barrel before adding an import. Keep paths shallow and update this catalog with public API changes. Use relative imports within lib; app modules and app env files must never become dependencies of this package. Test with fictional fixtures and stub Redis rather than using a live provider.

## Generated package reference

| Import | Source / condition | Declared symbols |
| --- | --- | --- |
| `@shared/lib` | `./src/index.ts` | `AgendaService`, `EducationService`, `ExperienceService`, `InvalidWorkspaceError`, `MealPlanningService`, `OwnerAccessRequiredError`, `ProjectService`, `ReferralService`, `ResourceManager`, `ResourceService`, `ReviewService`, `RevisionConflictError`, `ScheduleService`, `ShoppingListService`, `SkillService`, `TaskService`, `WeeklyPlanningService`, `WorkspaceAccessService`, `WorkspaceNotPublishedError`, `WorkspaceRepository`, `WorkspaceService`, `choiceSchema`, `createTask`, `dateKey`, `dateLabel`, `dateSchema`, `defaultDetails`, `educationFormatter`, `experienceFormatter`, `ingredientSchema`, `loadV1Workspace`, `monday`, `overrideSchema`, `projectFormatter`, `quantityLabel`, `scheduleSchema`, `settingsSchema`, `shiftDate`, `taskDetailTypes`, `taskDetailsSchema`, `taskKindSchema`, `taskKinds`, `taskSchema`, `timeSchema`, `type Achievement`, `type Achievements`, `type AgendaEvent`, `type BaseWorkspaceRepository`, `type CVCategoryType`, `type CVChatMessage`, `type Certification`, `type Challenge`, `type Characteristic`, `type ChatCategoryType`, `type ChatMessage`, `type ChatMessageCommonFields`, `type ChatRole`, `type ChatType`, `type Company`, `type CompanyRow`, `type Database`, `type Education`, `type EducationRow`, `type Experience`, `type ExperienceForGpt`, `type ExperienceRow`, `type ExperienceWithCompanyProjectAndSkills`, `type Json`, `type Language`, `type MealChoice`, `type MealIngredient`, `type PageResources`, `type PlannedMeal`, `type Project`, `type ProjectForGpt`, `type ProjectRow`, `type ProjectWithCompanyAndSkills`, `type ProjectWithSkills`, `type Referral`, `type ReferralMessage`, `type ReferralQuestionCategory`, `type ReferralRow`, `type ResolvedIngredient`, `type Review`, `type ReviewState`, `type ReviewWithReferrals`, `type ServerResponse`, `type Skill`, `type SkillRow`, `type SupabaseDbClient`, `type Task`, `type TaskDetails`, `type TaskKind`, `type TaskSchedule`, `type Workspace`, `type WorkspaceSnapshot`, `updateWorkspaceSchema`, `validReferralCategories`, `validateSite`, `validateSitePublication`, `validateWorkspace`, `workspaceSchema` |
| `@shared/lib/cache` | `./src/cache/index.ts` | `RedisCacheClient`, `allowCvImport`, `allowFitnessAssistant`, `allowJobResearchImport`, `allowPortfolioChat`, `allowStudioAssistant` |
| `@shared/lib/companion-progress` | `./src/services/companion/index.ts` | `companionProgressHandlers`, `type FeatureProgressDatabase` |
| `@shared/lib/cv-file` | `./src/services/profile/cv-file.ts` | `CV_PROCESS_TIMEOUT_MS`, `CvImportError`, `MAX_CV_BYTES`, `type CvFile`, `validateCvFile` |
| `@shared/lib/cv-import` | `./src/services/profile/cv-import.ts` | `applyCvDraft`, `createCvDraft`, `cvDate`, `cvExtractionJsonSchema`, `cvExtractionSchema`, `cvImportGroups`, `cvReviewNotes`, `type CvExtraction`, `type CvImportGroup` |
| `@shared/lib/db/*` | `./src/db/*.ts` | — |
| `@shared/lib/fitness` | `./src/services/fitness/index.ts` | `AgendaService`, `InvalidWorkspaceError`, `MealPlanningService`, `OwnerAccessRequiredError`, `RevisionConflictError`, `ScheduleService`, `ShoppingListService`, `TaskService`, `WeeklyPlanningService`, `WorkspaceAccessService`, `WorkspaceNotPublishedError`, `WorkspaceRepository`, `WorkspaceService`, `loadV1Workspace`, `quantityLabel`, `type AgendaEvent`, `type BaseWorkspaceRepository`, `type WorkspaceSnapshot` |
| `@shared/lib/fitness-notification-handlers` | `./src/services/notifications/index.ts` | `createFitnessNotificationHandlers` |
| `@shared/lib/fitness-notifications` | `./src/repositories/notifications/index.ts` | `cleanNotifications`, `disableDevice`, `enqueueReminder`, `fitnessDeliveryQueue`, `notificationAccountIds`, `saveDevice` |
| `@shared/lib/fitness-reminders` | `./src/services/notifications/reminders.ts` | `dueFitnessReminders`, `reminderInstant` |
| `@shared/lib/google-profile` | `./src/services/profile/google-profile.ts` | `boundedText`, `readGoogleProfile` |
| `@shared/lib/managed-portfolios` | `./src/services/management/index.ts` | `createManagedPortfolioService`, `isPortfolioAdmin`, `managedId`, `type ManagedPortfolioAdmin` |
| `@shared/lib/meal` | `./src/services/meal/index.ts` | `MealPlanningService`, `ShoppingListService`, `WeeklyPlanningService`, `quantityLabel` |
| `@shared/lib/migrations/*` | `./src/db/migrations/*.ts` | — |
| `@shared/lib/pageforge-import` | `./src/services/portfolio/pageforge-import.ts` | `importPageForge`, `parseSectionFile` |
| `@shared/lib/portfolio` | `./src/services/portfolio/index.ts` | `getPortfolioResources` |
| `@shared/lib/portfolio-access` | `./src/services/portfolio/access.ts` | `createProtectedProfileReader`, `passwordRecordSchema` |
| `@shared/lib/portfolio-password` | `./src/services/portfolio/password.ts` | `accessAttemptBucket`, `hashPortfolioPassword`, `issuePortfolioGrant`, `portfolioGrantCookie`, `verifyPortfolioGrant`, `verifyPortfolioPassword` |
| `@shared/lib/portfolio-publication` | `./src/services/portfolio/publication.ts` | `createPublicationHandlers`, `type PublicationChangeResult`, `type PublicationStatusResult` |
| `@shared/lib/portfolio-resources` | `./src/services/portfolio/resources.ts` | `createPortfolioResourceLoader` |
| `@shared/lib/portfolio-reviews` | `./src/services/portfolio/reviews.ts` | `createPortfolioReviewService` |
| `@shared/lib/portfolio-unlock` | `./src/services/portfolio/unlock.ts` | `createPortfolioUnlock` |
| `@shared/lib/profile` | `./src/services/profile/index.ts` | `ProfileAccessError`, `ProfileConflictError`, `ProfileNotFoundError`, `ProfileService`, `ProfileSetupError`, `ProfileUsernameError`, `SupabaseProfileRepository`, `ensureUserProfile`, `listPublishedPortfolioLinks`, `readPortfolioAccessStatus`, `readPublicProfile`, `readPublicProfileByUsername`, `readPublishedProfile`, `resolvePublishedUsername`, `type ProfileRepository`, `type ProfileSnapshot` |
| `@shared/lib/profile-history` | `./src/services/profile/history.ts` | `createProfileHistory`, `type ProfileHistoryListResult`, `type ProfileHistoryReadResult` |
| `@shared/lib/profile-model/ai-edit` | `./src/schemas/profile/ai-edit.ts` | `aiEditFields`, `aiEditJsonSchema`, `aiEditProfileContract`, `aiEditProposalSchema`, `aiEditRequestSchema`, `applyAiEdit`, `serializeAiEditContext`, `type AiEditProposal`, `validateAiEdit` |
| `@shared/lib/profile-model/assistant-task` | `./src/schemas/profile/assistant-task.ts` | `assistantTaskSchema`, `type AssistantTaskOptions`, `writingProposal`, `writingSource` |
| `@shared/lib/profile-model/chat-sources` | `./src/schemas/profile/chat-sources.ts` | `publicChatSources` |
| `@shared/lib/profile-model/cv-variants` | `./src/schemas/profile/cv-variants.ts` | `createCvVariant`, `cvLibrarySchema`, `cvLibraryWriteSchema`, `cvSectionOrder`, `cvVariantSchema`, `normalizeCvProfile`, `suggestCvEvidence`, `tailorCvVariant`, `type CvVariant` |
| `@shared/lib/profile-model/empty-profiles` | `./src/schemas/profile/empty-profiles.ts` | `createEmptyProfile` |
| `@shared/lib/profile-model/google-profile` | `./src/schemas/profile/google-profile.ts` | `applyGoogleProfile`, `googleImportFields`, `googleProfileReviewSchema`, `reviewGooglePerson`, `type GoogleImportField`, `type GoogleProfileReview` |
| `@shared/lib/profile-model/portfolio-knowledge` | `./src/schemas/profile/portfolio-knowledge.ts` | `buildOwnerPortfolioKnowledge`, `buildPublicPortfolioKnowledge`, `serializePublicKnowledge`, `type KnowledgeItem`, `type KnowledgeSection`, `type KnowledgeSource`, `type OwnerPortfolioKnowledge`, `type PublicPortfolioKnowledge` |
| `@shared/lib/profile-model/profile` | `./src/schemas/profile/profile.ts` | `profileSchema`, `publicProfileSchema`, `saveProfileSchema`, `type EditableProfile`, `validateProfile`, `validatePublicProfile` |
| `@shared/lib/profile-model/profile-snapshot` | `./src/schemas/profile/profile-snapshot.ts` | `type ProfileSnapshot` |
| `@shared/lib/profile-model/username` | `./src/schemas/profile/username.ts` | `cvPath`, `editCvPath`, `reservedUsernames`, `usernameSchema` |
| `@shared/lib/profiles` | `./src/schemas/profile/index.ts` | `aiEditFields`, `aiEditJsonSchema`, `aiEditProfileContract`, `aiEditProposalSchema`, `aiEditRequestSchema`, `applyAiEdit`, `applyGoogleProfile`, `assistantTaskSchema`, `buildOwnerPortfolioKnowledge`, `buildPublicPortfolioKnowledge`, `createCvVariant`, `createEmptyProfile`, `cvLibrarySchema`, `cvLibraryWriteSchema`, `cvPath`, `cvSectionOrder`, `cvVariantSchema`, `editCvPath`, `googleImportFields`, `googleProfileReviewSchema`, `normalizeCvProfile`, `profileSchema`, `publicChatSources`, `publicProfileSchema`, `reservedUsernames`, `reviewGooglePerson`, `saveProfileSchema`, `serializeAiEditContext`, `serializePublicKnowledge`, `suggestCvEvidence`, `tailorCvVariant`, `type AiEditProposal`, `type AssistantTaskOptions`, `type CvVariant`, `type EditableProfile`, `type GoogleImportField`, `type GoogleProfileReview`, `type KnowledgeItem`, `type KnowledgeSection`, `type OwnerPortfolioKnowledge`, `type PortfolioProfile`, `type PortfolioSection`, `type PortfolioSectionId`, `type PortfolioType`, `type ProfileSnapshot`, `type PublicPortfolioKnowledge`, `usernameSchema`, `validateAiEdit`, `validateProfile`, `validatePublicProfile`, `writingProposal`, `writingSource` |
| `@shared/lib/project-schemas` | `./src/schemas/project/index.ts` | `addProjectSchema`, `updateProjectSchema` |
| `@shared/lib/publication-schedule` | `./src/services/portfolio/schedule.ts` | `createPublicationSchedule` |
| `@shared/lib/published-profile` | `./src/services/profile/published-profile.ts` | `listPublishedPortfolioLinks`, `readPortfolioAccessStatus`, `readPublicProfile`, `readPublicProfileByUsername`, `readPublishedProfile`, `resolvePublishedUsername` |
| `@shared/lib/rate-limiter` | `./src/services/rate-limiter/index.ts` | `RateLimiter` |
| `@shared/lib/referral-category` | `./src/services/portfolio/referral-category.ts` | `isCategoryReferralCategory` |
| `@shared/lib/repositories/company` | `./src/repositories/portfolio/company.ts` | `CompanyService`, `companyFormatter` |
| `@shared/lib/repositories/education` | `./src/repositories/portfolio/education.ts` | `EducationService`, `educationFormatter` |
| `@shared/lib/repositories/experience` | `./src/repositories/portfolio/experience.ts` | `ExperienceService`, `experienceFormatter` |
| `@shared/lib/repositories/fitness-notifications` | `./src/repositories/notifications/index.ts` | `cleanNotifications`, `disableDevice`, `enqueueReminder`, `fitnessDeliveryQueue`, `notificationAccountIds`, `saveDevice` |
| `@shared/lib/repositories/managed-portfolios` | `./src/repositories/management/index.ts` | `createManaged`, `findManagedPortfolio`, `isPortfolioAdmin` |
| `@shared/lib/repositories/management` | `./src/repositories/management/index.ts` | `createManaged`, `findManagedPortfolio`, `isPortfolioAdmin` |
| `@shared/lib/repositories/notifications` | `./src/repositories/notifications/index.ts` | `cleanNotifications`, `disableDevice`, `enqueueReminder`, `fitnessDeliveryQueue`, `notificationAccountIds`, `saveDevice` |
| `@shared/lib/repositories/pageforge` | `./src/repositories/pageforge/drafts.ts` | `PageForgeDraftRepository`, `PageForgePersistenceError`, `type PageForgeDraft`, `type PageForgePageScope`, `type PageForgeUsage` |
| `@shared/lib/repositories/pageforge-collections` | `./src/repositories/pageforge/collections.ts` | `PageForgeCollectionRepository`, `pageForgeCollectionInputSchema`, `pageForgeCollectionKindSchema`, `pageForgeCollectionProjectionSchema`, `pageForgeEntryInputSchema`, `readPageForgeCollection`, `type PageForgeCollectionDraft`, `type PageForgeCollectionProjection` |
| `@shared/lib/repositories/pageforge-domains` | `./src/repositories/pageforge/domains.ts` | `PageForgeDomainRepository`, `finishPageForgeDomain`, `readPageForgeDomainRoute`, `type PageForgeDomainClaim` |
| `@shared/lib/repositories/pageforge-releases` | `./src/repositories/pageforge/releases.ts` | `PageForgeReleaseRepository`, `listPageForgePublicPaths`, `readPageForgePublicAsset`, `readPageForgeRelease`, `reportPageForgeRelease`, `type PageForgeAsset`, `type PageForgeReview` |
| `@shared/lib/repositories/planning` | `./src/repositories/workspace/planning.ts` | `PlanningRepository`, `type BasePlanningRepository`, `type PlanningRecords` |
| `@shared/lib/repositories/portfolio` | `./src/repositories/portfolio/index.ts` | `EducationService`, `ExperienceService`, `ProjectService`, `ReferralService`, `SkillService` |
| `@shared/lib/repositories/profile` | `./src/repositories/profile/index.ts` | `SupabaseProfileRepository`, `readOwnedProfileUsername`, `readProfileOwnership` |
| `@shared/lib/repositories/profile-contract` | `./src/repositories/profile/contract.ts` | `ProfileAccessError`, `ProfileConflictError`, `ProfileNotFoundError`, `ProfileSetupError`, `ProfileUsernameError`, `type ProfileRepository`, `type ProfileSnapshot` |
| `@shared/lib/repositories/project` | `./src/repositories/portfolio/project.ts` | `ProjectService`, `projectFormatter` |
| `@shared/lib/repositories/referral` | `./src/repositories/portfolio/referral.ts` | `ReferralService` |
| `@shared/lib/repositories/review` | `./src/repositories/portfolio/review.ts` | `ReviewService` |
| `@shared/lib/repositories/skill` | `./src/repositories/portfolio/skill.ts` | `SkillService` |
| `@shared/lib/repositories/task` | `./src/repositories/workspace/task.ts` | `TaskRepository`, `type BaseTaskRepository` |
| `@shared/lib/repositories/workspace` | `./src/repositories/workspace/index.ts` | `RevisionConflictError`, `WorkspaceRepository`, `type BaseWorkspaceRepository`, `type WorkspaceSnapshot` |
| `@shared/lib/schedule` | `./src/services/schedule/index.ts` | `AgendaService`, `ScheduleService`, `TaskService`, `type AgendaEvent` |
| `@shared/lib/schemas` | `./src/schemas/index.ts` | `choiceSchema`, `dateSchema`, `ingredientSchema`, `overrideSchema`, `scheduleSchema`, `settingsSchema`, `taskDetailTypes`, `taskDetailsSchema`, `taskKindSchema`, `taskKinds`, `taskSchema`, `timeSchema`, `updateWorkspaceSchema`, `validateSite`, `validateSitePublication`, `validateWorkspace`, `workspaceSchema` |
| `@shared/lib/schemas/pageforge` | `./src/schemas/page/pageforge.ts` | `movePageForgeLayout`, `pageForgeHandleSchema`, `pageForgeIdSchema`, `pageForgeLayoutMoves`, `pageForgeLayouts`, `pageForgePageContentSchema`, `pageForgePageSchema`, `pageForgePlacementSchema`, `pageForgeSectionRegistry`, `pageForgeSectionSchema`, `pageForgeSettingsSchema`, `pageForgeSiteSchema`, `pageForgeSlugSchema`, `type PageForgePage`, `type PageForgePageContent`, `type PageForgePlacement`, `type PageForgeSection`, `type PageForgeSettings` |
| `@shared/lib/section` | `./src/schemas/section/index.ts` | `customSectionSchema`, `portfolioEntryIdSchema`, `portfolioSectionSchema`, `sectionSettingsSchema` |
| `@shared/lib/section-templates` | `./src/schemas/section/templates.ts` | `applySectionTemplate`, `createSectionTemplate`, `emptySection`, `savedSectionTemplateSchema`, `sectionTemplateFileSchema`, `sectionTypeFromPageForge`, `type SectionLibraryResult` |
| `@shared/lib/services/agenda` | `./src/services/schedule/agenda.ts` | `AgendaService`, `type AgendaEvent` |
| `@shared/lib/services/companion` | `./src/services/companion/index.ts` | `companionProgressHandlers`, `type FeatureProgressDatabase` |
| `@shared/lib/services/companion-progress` | `./src/services/companion/index.ts` | `companionProgressHandlers`, `type FeatureProgressDatabase` |
| `@shared/lib/services/fitness` | `./src/services/fitness/index.ts` | `AgendaService`, `InvalidWorkspaceError`, `MealPlanningService`, `OwnerAccessRequiredError`, `RevisionConflictError`, `ScheduleService`, `ShoppingListService`, `TaskService`, `WeeklyPlanningService`, `WorkspaceAccessService`, `WorkspaceNotPublishedError`, `WorkspaceRepository`, `WorkspaceService`, `loadV1Workspace`, `quantityLabel`, `type AgendaEvent`, `type BaseWorkspaceRepository`, `type WorkspaceSnapshot` |
| `@shared/lib/services/fitness-notifications` | `./src/services/notifications/index.ts` | `createFitnessNotificationHandlers` |
| `@shared/lib/services/fitness-reminders` | `./src/services/notifications/reminders.ts` | `dueFitnessReminders`, `reminderInstant` |
| `@shared/lib/services/google-profile` | `./src/services/profile/google-profile.ts` | `boundedText`, `readGoogleProfile` |
| `@shared/lib/services/jobs` | `./src/services/jobs/index.ts` | `adzunaSearchKey`, `applicationStatuses`, `chatgptImportIssues`, `chatgptJobImportSchema`, `chatgptJobKey`, `discoverJobs`, `discoveryCandidates`, `extractLinkedInAlert`, `isProviderConfigured`, `jobFilters`, `listingSchema`, `normalizeChatgptJobUrl`, `parseChatgptJobImport`, `savedJobSearch`, `type JobFilters`, `type JobListing` |
| `@shared/lib/services/managed-portfolios` | `./src/services/management/index.ts` | `createManagedPortfolioService`, `isPortfolioAdmin`, `managedId`, `type ManagedPortfolioAdmin` |
| `@shared/lib/services/management` | `./src/services/management/index.ts` | `createManagedPortfolioService`, `isPortfolioAdmin`, `managedId`, `type ManagedPortfolioAdmin` |
| `@shared/lib/services/meal` | `./src/services/meal/index.ts` | `MealPlanningService`, `ShoppingListService`, `WeeklyPlanningService`, `quantityLabel` |
| `@shared/lib/services/meal-planning` | `./src/services/meal/planning.ts` | `MealPlanningService` |
| `@shared/lib/services/notifications` | `./src/services/notifications/index.ts` | `createFitnessNotificationHandlers` |
| `@shared/lib/services/pageforge` | `./src/services/pageforge/save-page.ts` | `PageForgeEditError`, `pageForgeEditRequestSchema`, `savePageForgeEdits` |
| `@shared/lib/services/pageforge-edits` | `./src/services/pageforge/page-edits.ts` | `PageForgeEditError`, `applyPageForgeEdits`, `pageForgeEditRequestSchema`, `type PageForgeEditRequest` |
| `@shared/lib/services/pageforge-templates` | `./src/services/pageforge/templates.ts` | `instantiatePageForgeTemplate`, `pageForgePilotStarters`, `pageForgeSectionPresets`, `pageForgeStarter`, `pageForgeStarters`, `pageForgeTemplateKey` |
| `@shared/lib/services/pageforge-transfer` | `./src/services/pageforge/transfer.ts` | `clonePageForgeDraft`, `createPageForgeTransfer`, `importPortfolioDraft`, `pageForgeTransferByteLimit`, `portfolioTransferFields`, `readPageForgeTransfer` |
| `@shared/lib/services/portfolio` | `./src/services/portfolio/index.ts` | `getPortfolioResources` |
| `@shared/lib/services/portfolio-access` | `./src/services/portfolio/access.ts` | `createProtectedProfileReader`, `passwordRecordSchema` |
| `@shared/lib/services/portfolio-formatter` | `./src/services/portfolio/formatter.ts` | `companyFormatter`, `educationFormatter`, `experienceFormatter`, `projectFormatter`, `referralFormatter` |
| `@shared/lib/services/portfolio-password` | `./src/services/portfolio/password.ts` | `accessAttemptBucket`, `hashPortfolioPassword`, `issuePortfolioGrant`, `portfolioGrantCookie`, `verifyPortfolioGrant`, `verifyPortfolioPassword` |
| `@shared/lib/services/portfolio-publication` | `./src/services/portfolio/publication.ts` | `createPublicationHandlers`, `type PublicationChangeResult`, `type PublicationStatusResult` |
| `@shared/lib/services/portfolio-resources` | `./src/services/portfolio/resources.ts` | `createPortfolioResourceLoader` |
| `@shared/lib/services/portfolio-reviews` | `./src/services/portfolio/reviews.ts` | `createPortfolioReviewService` |
| `@shared/lib/services/portfolio-unlock` | `./src/services/portfolio/unlock.ts` | `createPortfolioUnlock` |
| `@shared/lib/services/profile` | `./src/services/profile/index.ts` | `ProfileAccessError`, `ProfileConflictError`, `ProfileNotFoundError`, `ProfileService`, `ProfileSetupError`, `ProfileUsernameError`, `SupabaseProfileRepository`, `ensureUserProfile`, `listPublishedPortfolioLinks`, `readPortfolioAccessStatus`, `readPublicProfile`, `readPublicProfileByUsername`, `readPublishedProfile`, `resolvePublishedUsername`, `type ProfileRepository`, `type ProfileSnapshot` |
| `@shared/lib/services/profile-history` | `./src/services/profile/history.ts` | `createProfileHistory`, `type ProfileHistoryListResult`, `type ProfileHistoryReadResult` |
| `@shared/lib/services/publication-schedule` | `./src/services/portfolio/schedule.ts` | `createPublicationSchedule` |
| `@shared/lib/services/published-profile` | `./src/services/profile/published-profile.ts` | `listPublishedPortfolioLinks`, `readPortfolioAccessStatus`, `readPublicProfile`, `readPublicProfileByUsername`, `readPublishedProfile`, `resolvePublishedUsername` |
| `@shared/lib/services/rate-limiter` | `./src/services/rate-limiter/index.ts` | `RateLimiter` |
| `@shared/lib/services/resource-manager` | `./src/services/portfolio/resource-manager.ts` | `ResourceManager` |
| `@shared/lib/services/schedule` | `./src/services/schedule/index.ts` | `AgendaService`, `ScheduleService`, `TaskService`, `type AgendaEvent` |
| `@shared/lib/services/scheduling` | `./src/services/schedule/scheduling.ts` | `ScheduleService` |
| `@shared/lib/services/shopping-list` | `./src/services/meal/shopping-list.ts` | `ShoppingListService`, `type ShoppingItem` |
| `@shared/lib/services/studio` | `./src/services/studio/index.ts` | `EducationService`, `ExperienceService`, `ProjectService`, `ReferralService`, `ResourceManager`, `ResourceService`, `ReviewService`, `SkillService`, `choiceSchema`, `createTask`, `dateKey`, `dateLabel`, `dateSchema`, `defaultDetails`, `educationFormatter`, `experienceFormatter`, `ingredientSchema`, `monday`, `overrideSchema`, `projectFormatter`, `scheduleSchema`, `settingsSchema`, `shiftDate`, `taskDetailTypes`, `taskDetailsSchema`, `taskKindSchema`, `taskKinds`, `taskSchema`, `timeSchema`, `type Achievement`, `type Achievements`, `type CVCategoryType`, `type CVChatMessage`, `type Certification`, `type Challenge`, `type Characteristic`, `type ChatCategoryType`, `type ChatMessage`, `type ChatMessageCommonFields`, `type ChatRole`, `type ChatType`, `type Company`, `type CompanyRow`, `type Database`, `type Education`, `type EducationRow`, `type Experience`, `type ExperienceForGpt`, `type ExperienceRow`, `type ExperienceWithCompanyProjectAndSkills`, `type Json`, `type Language`, `type MealChoice`, `type MealIngredient`, `type PageResources`, `type PlannedMeal`, `type Project`, `type ProjectForGpt`, `type ProjectRow`, `type ProjectWithCompanyAndSkills`, `type ProjectWithSkills`, `type Referral`, `type ReferralMessage`, `type ReferralQuestionCategory`, `type ReferralRow`, `type ResolvedIngredient`, `type Review`, `type ReviewState`, `type ReviewWithReferrals`, `type ServerResponse`, `type Skill`, `type SkillRow`, `type SupabaseDbClient`, `type Task`, `type TaskDetails`, `type TaskKind`, `type TaskSchedule`, `type Workspace`, `updateWorkspaceSchema`, `validReferralCategories`, `validateSite`, `validateSitePublication`, `validateWorkspace`, `workspaceSchema` |
| `@shared/lib/services/task` | `./src/services/task/index.ts` | `TaskService` |
| `@shared/lib/services/user-profile` | `./src/services/profile/user-profile.ts` | `ensureUserProfile` |
| `@shared/lib/services/weekly-planning` | `./src/services/meal/weekly-planning.ts` | `WeeklyPlanningService`, `quantityLabel` |
| `@shared/lib/services/workspace` | `./src/services/workspace/index.ts` | `InvalidWorkspaceError`, `OwnerAccessRequiredError`, `RevisionConflictError`, `WorkspaceAccessService`, `WorkspaceNotPublishedError`, `WorkspaceRepository`, `WorkspaceService`, `type BaseWorkspaceRepository`, `type SharedWorkspaceReader`, `type WorkspaceSnapshot` |
| `@shared/lib/services/workspace-access` | `./src/services/workspace/access.ts` | `OwnerAccessRequiredError`, `WorkspaceAccessService`, `WorkspaceNotPublishedError`, `type SharedWorkspaceReader` |
| `@shared/lib/services/workspace-defaults` | `./src/services/workspace/defaults.ts` | `demoWorkspace`, `starterWorkspace` |
| `@shared/lib/studio` | `./src/services/studio/index.ts` | `EducationService`, `ExperienceService`, `ProjectService`, `ReferralService`, `ResourceManager`, `ResourceService`, `ReviewService`, `SkillService`, `choiceSchema`, `createTask`, `dateKey`, `dateLabel`, `dateSchema`, `defaultDetails`, `educationFormatter`, `experienceFormatter`, `ingredientSchema`, `monday`, `overrideSchema`, `projectFormatter`, `scheduleSchema`, `settingsSchema`, `shiftDate`, `taskDetailTypes`, `taskDetailsSchema`, `taskKindSchema`, `taskKinds`, `taskSchema`, `timeSchema`, `type Achievement`, `type Achievements`, `type CVCategoryType`, `type CVChatMessage`, `type Certification`, `type Challenge`, `type Characteristic`, `type ChatCategoryType`, `type ChatMessage`, `type ChatMessageCommonFields`, `type ChatRole`, `type ChatType`, `type Company`, `type CompanyRow`, `type Database`, `type Education`, `type EducationRow`, `type Experience`, `type ExperienceForGpt`, `type ExperienceRow`, `type ExperienceWithCompanyProjectAndSkills`, `type Json`, `type Language`, `type MealChoice`, `type MealIngredient`, `type PageResources`, `type PlannedMeal`, `type Project`, `type ProjectForGpt`, `type ProjectRow`, `type ProjectWithCompanyAndSkills`, `type ProjectWithSkills`, `type Referral`, `type ReferralMessage`, `type ReferralQuestionCategory`, `type ReferralRow`, `type ResolvedIngredient`, `type Review`, `type ReviewState`, `type ReviewWithReferrals`, `type ServerResponse`, `type Skill`, `type SkillRow`, `type SupabaseDbClient`, `type Task`, `type TaskDetails`, `type TaskKind`, `type TaskSchedule`, `type Workspace`, `updateWorkspaceSchema`, `validReferralCategories`, `validateSite`, `validateSitePublication`, `validateWorkspace`, `workspaceSchema` |
| `@shared/lib/supabase` | `./src/db/clients/index.ts` | `createClient`, `createServerClient`, `updateSession` |
| `@shared/lib/supabase/browser` | `./src/db/clients/browser.ts` | `createClient` |
| `@shared/lib/supabase/server` | `./src/db/clients/server.ts` | `createClient` |
| `@shared/lib/types` | `./src/types/index.ts` | `ResourceService`, `choiceSchema`, `createTask`, `dateKey`, `dateLabel`, `dateSchema`, `defaultDetails`, `ingredientSchema`, `monday`, `overrideSchema`, `scheduleSchema`, `settingsSchema`, `shiftDate`, `taskDetailTypes`, `taskDetailsSchema`, `taskKindSchema`, `taskKinds`, `taskSchema`, `timeSchema`, `type Achievement`, `type Achievements`, `type CVCategoryType`, `type CVChatMessage`, `type Certification`, `type Challenge`, `type Characteristic`, `type ChatCategoryType`, `type ChatMessage`, `type ChatMessageCommonFields`, `type ChatRole`, `type ChatType`, `type Company`, `type CompanyRow`, `type Database`, `type Education`, `type EducationRow`, `type Experience`, `type ExperienceForGpt`, `type ExperienceRow`, `type ExperienceWithCompanyProjectAndSkills`, `type Json`, `type Language`, `type MealChoice`, `type MealIngredient`, `type PageResources`, `type PlannedMeal`, `type Project`, `type ProjectForGpt`, `type ProjectRow`, `type ProjectWithCompanyAndSkills`, `type ProjectWithSkills`, `type Referral`, `type ReferralMessage`, `type ReferralQuestionCategory`, `type ReferralRow`, `type ResolvedIngredient`, `type Review`, `type ReviewState`, `type ReviewWithReferrals`, `type ServerResponse`, `type Skill`, `type SkillRow`, `type SupabaseDbClient`, `type Task`, `type TaskDetails`, `type TaskKind`, `type TaskSchedule`, `type Workspace`, `updateWorkspaceSchema`, `validReferralCategories`, `validateSite`, `validateSitePublication`, `validateWorkspace`, `workspaceSchema` |
| `@shared/lib/user-profile` | `./src/services/profile/user-profile.ts` | `ensureUserProfile` |
| `@shared/lib/workspace` | `./src/services/workspace/index.ts` | `InvalidWorkspaceError`, `OwnerAccessRequiredError`, `RevisionConflictError`, `WorkspaceAccessService`, `WorkspaceNotPublishedError`, `WorkspaceRepository`, `WorkspaceService`, `type BaseWorkspaceRepository`, `type SharedWorkspaceReader`, `type WorkspaceSnapshot` |
| `@shared/lib/workspace-defaults` | `./src/services/workspace/defaults.ts` | `demoWorkspace`, `starterWorkspace` |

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
| `@shared/auth`              | `workspace:*`    | dependencies    |
| `@shared/config`            | `workspace:*`    | dependencies    |
| `@shared/env`               | `workspace:*`    | dependencies    |
| `@shared/notifications`     | `workspace:*`    | dependencies    |
| `@shared/utils`             | `workspace:*`    | dependencies    |
| `@supabase/supabase-js`     | `2.119.2`        | dependencies    |
| `@upstash/redis`            | `1.41.0`         | dependencies    |
| `drizzle-orm`               | `0.45.4`         | dependencies    |
| `postgres`                  | `4.2.0`          | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/cli`               | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.6`         | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
