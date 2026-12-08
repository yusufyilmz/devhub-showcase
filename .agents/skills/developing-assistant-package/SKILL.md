---
name: developing-assistant-package
description: "Change @shared/assistant models, portfolio chat, owner edit
  proposals, CV extraction, prompts or reply processing."
---

# Assistant workflows

Use the [workflow map](references/map.md) for the owning model and prompt. Fixed replies live in `src/chat/replies/messages.ts`. For changes to what visitors or owners can ask, read [portfolio AI boundaries](../../../docs/dev-studio/portfolio-ai-foundation.md).

- Visitor chat receives only that profile's published projection. Owner edit proposals must pass the `@shared/types/profile` validator. CV extraction produces a draft for review. Only the authenticated app save path persists changes with a valid revision.
- App bindings verify identity and origin and supply configuration. Check visitor, Studio or CV quotas through `@shared/lib/services/rate-limits`. CV imports use `@shared/lib/services/cv-file` for file validation, `@shared/types/cv` for extraction and `@shared/lib/services/cv-import` for reviewed transforms.
- Preserve the unavailable response on provider or quota failure. Keep tool access scoped and private prompts, CVs, provider bodies and tokens out of logs. Use fictional data and stubbed providers.

Typecheck `@shared/assistant` and run the changed model's colocated tests. For app behavior, run the matching `my-dev-studio` service test under `services/assistant` or `services/cv-import`, or the visitor chat stream route test. Exercise the affected browser journey when its public contract changes.
