---
name: repo-review
description: Use when asked to review code, a diff, a branch or a pull request
  in this repository. Finds real bugs and broken repository rules; changes
  nothing.
---

# Code review

Repository: https://github.com/yusufyilmz/devhub-showcase

Open the linked files from GitHub before reviewing. If the change under review edits one of them, use the version in that change. Paths mentioned in those files are relative to https://github.com/yusufyilmz/devhub-showcase/blob/main/. If you cannot run commands, review the PR or diff you can read, and write "Checks run: none". If you cannot open a file, say so instead of guessing its rules.

Report problems the change introduces. Do not edit, stage, commit or push, and do not post to GitHub unless the request asks for comments.

## 1. Pick the diff

Use the first that applies:

| Request | Diff |
| --- | --- |
| A PR number or URL | `gh pr view <pr>` and `gh pr diff <pr>` |
| A branch or base ref | `git diff <base>...HEAD` |
| Paths | `git diff HEAD -- <paths>` |
| Nothing | `git diff HEAD` plus untracked files from `git status --short`. If clean, `git diff main...HEAD` |

State which diff you reviewed. For a PR, stop if it is closed or a draft, unless the request names it anyway.

## 2. Load only the rules that apply

- [AGENTS.md](https://github.com/yusufyilmz/devhub-showcase/blob/main/AGENTS.md), always. Read "Hard constraints" and "Verification gates".
- Any `AGENTS.md` in or above a changed folder: [MyDevStudio](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/AGENTS.md), [Mezatonline](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/mezatonline/AGENTS.md).
- The matching skill from the AGENTS.md skill map for each changed app or package.
- [SECURITY.md](https://github.com/yusufyilmz/devhub-showcase/blob/main/SECURITY.md) for auth, API routes, server actions, billing, database or publication changes.
- [DESIGN.md](https://github.com/yusufyilmz/devhub-showcase/blob/main/DESIGN.md) for visual changes (relevant sections only).

## 3. Review in passes

Read the whole diff, then the callers and tests of what changed.

1. **Bugs:** wrong logic, missing `await`, unhandled empty or error states, broken types or imports, stale closures, race conditions.
2. **Security and data:**
   - Authorization, ownership and RLS checks stay on the server, with owner filters, origin checks, attempt limits and revision guards kept.
   - A private or missing profile never falls back to another owner.
   - No secrets, CV content, prompts or request bodies in logs or commits.
   - Persisted field changes cover types, validation, import, save and rendering of older documents.
   - Migrations sit under the owning app's `supabase/migrations`.
3. **Boundaries:** shared packages do not import apps; imports use declared subpaths; no forwarding modules or deep aliases; external dependencies use `catalog:`; generated files are changed through their sources.
4. **PageForge and sections:** a schema change also updates the SQL document check, `save_site_page` and the renderer. New site image fields go through `private.pageforge_section_asset_ids`.
5. **UI:** existing shared components and semantic theme tokens, no raw colours; keyboard access, accessible names, light and dark, phone width, reduced motion.
6. **Tests and docs:** behaviour changes have a colocated test; changed features update the manual testing guide; interface copy exists in `en` and `tr`.

## 4. Check every finding before reporting

Open the code and try to prove yourself wrong: look for a guard elsewhere, a test that covers it, or a rule that does not apply to this path. Run the narrowest check that settles it (see AGENTS.md "Quick commands"). Say if you could not run one.

Do not report:

- problems that existed before this diff, unless the diff makes them worse;
- style, naming or formatting that Biome or TypeScript handles;
- "could be cleaner" suggestions with no concrete failure;
- guesses. Put an important unconfirmed risk under **Questions**.

## 5. Report

Most severe first. Keep it short.

```markdown
Reviewed: <diff>. Checks run: <commands and results, or none>.

### Findings

1. **[P1] <one-line claim>** `path/to/file.ts:42` Fails when: <input or state> → <wrong result>. Fix: <smallest change>. Rule: <quoted rule, if one applies>.

### Questions

- <unconfirmed risk, or omit this section>
```

- **P0:** security hole, data loss or broken build.
- **P1:** wrong behaviour users will hit.
- **P2:** edge case or broken repository rule.

If nothing survives step 4, say "No issues found" and list what you checked.

With `--comment`, post one inline comment per finding on the PR after showing the report. Never approve, merge or push.
