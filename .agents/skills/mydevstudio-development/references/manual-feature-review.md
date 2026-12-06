# Manual feature review and Notion evidence

Use these requirements for UI, API, permissions, provider integration and workflow changes. Consult the [manual testing document](../../../../docs/testing/manual-testing.md#index) and its [guide template section](../../../../docs/testing/manual-testing.md#template).

For every new or changed feature, add or update its section and contents entry in [`docs/testing/manual-testing.md`](../../../../docs/testing/manual-testing.md), in the same PR as the feature. This applies to UI, API, permission, integration and workflow behavior. Do not consider a feature ready for review without this documentation.

Each feature section must identify scope/status, account/fixture/configuration prerequisites and numbered steps. **Every step must contain a clickable full URL, the matching route path, the exact action/control, expected result and actual result/evidence.** Tabs use the real parent page route; never invent routes for tabs. Include persistence, failure/retry/conflict and owner/other-user/signed-out or public/private checks where applicable.

When a roadmap task has a reviewable implementation, add or update its Notion **How to test** section using the feature section: clickable URLs, route paths, prerequisites, actions, expected results, actual evidence and PR/document links. Preserve task requirements and do not mark deployed verification complete from local tests. If Notion access or workspace limits block the update, record the pending task links and do not repeatedly retry an entitlement failure.

Use disposable accounts and fictional content. Distinguish preview/local/manual/provider/deployed verification; leave unexecuted steps **Not run** and mark blocked prerequisites explicitly. Partial features must state what is unfinished. Never claim live integration or production migration verification from fixtures or a green CI run. Link each relevant feature section in the PR's per-feature testing section and maintain older instructions when behavior changes.
