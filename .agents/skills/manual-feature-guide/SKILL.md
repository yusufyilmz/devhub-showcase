---
name: manual-feature-guide
description: "Use when a feature or behavior change needs its manual testing
  guide, the manual testing index entry and the Notion How to test section. Run
  with /manual-feature-guide."
disable-model-invocation: true
---

# Write the manual feature guide

Every new or changed feature must ship a dedicated manual guide in the same PR. Follow [the manual review contract](../mydevstudio-development/references/manual-feature-review.md); this skill only sequences it.

## Steps

1. Identify the feature and the routes, APIs and permissions it changes. Read the diff, not memory.
2. Copy [the guide template](../../../docs/testing/manual/template.md) to a new file under `docs/testing/manual/`, or update the feature's existing guide.
3. Fill scope and status, prerequisites (disposable accounts, fixtures, env settings), then numbered steps. Each step needs a clickable full URL, the route path, the exact action, the expected result and the actual result or evidence.
4. Add the owner, other-user, signed-out and public/private checks, plus persistence, failure, retry and conflict checks, where they apply.
5. Add or update the entry in [the manual testing index](../../../docs/testing/manual/index.md).
6. For a Notion roadmap task, update its **How to test** section from the guide. If Notion access is blocked, list the pending task links and do not retry.
7. Check relative links with `pnpm check:docs`.

## Rules

- Steps that were not executed stay **Not run**. Never write actual results you did not observe.
- Do not claim hosted Supabase, provider or deployed behavior from local tests or fixtures.
- Use fictional content only; no real credentials or private data.
