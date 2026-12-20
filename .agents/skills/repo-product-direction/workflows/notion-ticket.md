# From a Notion ticket to verified work

1. **Read the ticket fully**, including "Implementation review" notes, dependencies and linked feature tickets. For a V12 screen ticket, also read its feature ticket; for a feature ticket, list its V12 screen tickets.
2. **Read the references it names**: the PRD section, the V12 handoff "Visual implementation direction", and the files under "Start in the repo" and "Existing visual anchors".
3. **Compare the same screen** in the [live site](https://mydevstudio.vercel.app/), local app (`pnpm dev:studio`, port 3001) and V12 mockup (`MyDevStudio-Mockups-V12.html?preview=<locator>` from the Design Gallery). Use V12 for content and flow, the [approved Figma master](../../../../DESIGN.md#figma-library) for appearance and running screens for evidence of current behavior. Record any unresolved mismatch.
4. **Check the working tree.** Other agents may be editing the same checkout. Run `git status`, preserve staged and unstaged work, and never restore files you did not change.
5. **Plan the gap** between existing behavior and the acceptance criteria. Name the existing composition you will extend for each region. Ask the user before removing a visible section or feature.
6. **Implement** with the repository skills for each touched package. Keep copy in `@internal/config/i18n` for both English and Turkish.
7. **Verify**: affected unit tests, typecheck, catalogs, and the browser screenshots described in [visual direction](../references/visual-direction.md#evidence). Run the relevant Playwright specs under `apps/my-dev-studio/uitests/e2e`.
8. **Report** what changed, what was removed, the commands run and any gaps. For roadmap features follow the [manual guide](../../manual-feature-guide/SKILL.md) for **How to test**. Change Verification or ticket status only when requested.
