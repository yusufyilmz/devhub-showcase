---
name: repo-architecture
description: Use when deciding where new MyStudio code belongs, moving code between apps and packages, or tracing which package, route, service or export owns a behavior.
disable-model-invocation: true
---

# MyStudio architecture

Find the owner of a behavior, or choose one for new code. Answer from source. Edit only if the request asks for a change.

1. **Find what exists.** Run `pnpm --silent lookup <ExportName> --limit 1 --max-tokens 1000`. It covers declared exports, docs and skills. For internal names or a `no_match`, use `rg -n "<name>" apps packages tools -g '!**/CATALOG.md'`. Extend an existing owner before adding another.
2. **Trace one real caller** to the stored data or rendered output. Inspect its nearest test before changing the contract. In Studio the usual path is `src/app` → `src/components/<domain>` and `src/lib/<domain>` → `@internal/lib/services/*` → a private repository. SQL functions are redefined across migrations, so read the newest definition.
3. **Choose the owner** from the first match in [where code goes](../../../docs/conventions.md#where-code-goes). Use its [PageForge table](../../../docs/conventions.md#pageforge) for site editing and rendering, and the [workspace map](references/workspace.md) for other packages.
4. **Settle close calls:**
   - If one piece fits two owners, split it. The part that needs the request, session or Studio URLs stays in Studio and passes verified data and callbacks to the shared part.
   - Keep code beside its only caller until another workspace needs it.
   - A new public entry needs an export in the owner's `package.json`, not a deep alias or forwarding file.
   - Move code, tests, exports, dependencies and callers together.
5. **Check** a change against the [enforced boundaries](../../../docs/architecture.md#enforced-workspace-boundaries) with `pnpm check:boundaries`, `pnpm check:imports`, `pnpm check:circular` and `pnpm check:exports`. If exports changed, also run `pnpm generate:catalogs` and `pnpm check:catalogs`.

Answer with the owner's path and a one-sentence reason, the import to use, the affected callers and tests, and the checks to run. If two owners are defensible, recommend one and say what would change the choice. To implement it, continue with the [development decision map](../repo-development/references/host.md#decision-map).
