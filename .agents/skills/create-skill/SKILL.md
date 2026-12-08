---
name: create-skill
description: "Create or refine reusable repository skills, trigger descriptions,
  references and workflow helpers."
---

# Author a repository skill

Check [repository conventions](../../README.md) and the closest existing skill. Choose one recurring task and test its trigger against a matching request, a nearby non-match and a difficult case.

For a new skill, follow the [authoring standards](references/authoring-standards.md) and [creation workflow](workflows/create-and-evaluate.md). Scaffold with `pnpm cli:skills scaffold <name> --description "<trigger>"`. Update existing folders in place. Edit canonical files in `.agents/skills`.

Keep the main instructions sufficient for the common case. Link detailed references or workflows where the reader needs them. Bundle scripts only for repeatable operations and document inputs, permissions and failure modes.

Verify paths, commands and public exports. Run `pnpm check:skills`, `pnpm check:docs`, `pnpm check:links` and any helper tests. Inspect editor discovery with `pnpm cli:skills symlink --dry-run`. Report trigger cases as executed or reviewed, and identify any unverified runtime integration.
