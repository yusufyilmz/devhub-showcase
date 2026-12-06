---
name: manual-feature-guide
description: "Use when a feature or behavior change needs its manual testing
  section, contents entry and the Notion How to test section. Run with
  /manual-feature-guide."
disable-model-invocation: true
---

# Write the manual feature section

Every new or changed feature must update the single manual testing document in the same PR. Follow [the manual review contract](../mydevstudio-development/references/manual-feature-review.md); this skill only sequences it.

## Steps

1. Identify the feature and the routes, APIs and permissions it changes. Read the diff, not memory.
2. Use the [guide template section](../../../docs/testing/manual-testing.md#template) to add or update the feature section in `docs/testing/manual-testing.md`.
3. Fill scope and status, prerequisites (disposable accounts, fixtures, env settings), then numbered steps. Each step needs a clickable full URL, the route path, the exact action, the expected result and the actual result or evidence.
4. Add the owner, other-user, signed-out and public/private checks, plus persistence, failure, retry and conflict checks, where they apply.
5. Add or update the feature entry in the document's contents and manual testing index sections.
6. For a Notion roadmap task, update its **How to test** section from the feature section. If Notion access is blocked, list the pending task links and do not retry.
7. Check relative links with `pnpm check:docs`.

## Rules

- Steps that were not executed stay **Not run**. Never write actual results you did not observe.
- Do not claim hosted Supabase, provider or deployed behavior from local tests or fixtures.
- Use fictional content only; no real credentials or private data.
