# MyDevStudio Figma · all commands

## Install plans without overwriting checkboxes

```bash
cd /Users/yusufyilmaz/code/freelance/projects/devhub-showcase
unzip -n ~/Downloads/mydevstudio-figma-complete-toolkit-2026-12-05.zip -d .
bash scripts/figma-plans/sync-followup-plan.sh
git status --short .agents/plans
```

## Inspect what changed

```bash
git status --short
git diff -- .agents/plans
find .agents/plans -maxdepth 1 -name '2026-12-05-figma*' -print | sort
```

## If you need a snapshot before manually refreshing any existing plan

```bash
cd /Users/yusufyilmaz/code/freelance/projects/devhub-showcase
backup="/tmp/mydevstudio-figma-plans-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup"
cp -a .agents/plans "$backup/"
echo "Backup: $backup"
# Unzip with -o only after reviewing the diff: it can reset checked tasks.
```

## Inspect the V12 mockup

```bash
open "references/figma-v12/MyDevStudio-Mockups-V12.html"
# Then append ?screen=site-calendar-draft, or use the gallery UI.
```

## Start agents

Paste contents of `prompts/sonnet-sections.txt` into Sonnet for section design work, `prompts/opus-sections.txt` into Opus for section review, `prompts/sonnet-v12-pages.txt` into Sonnet for pages, `prompts/opus-v12-pages.txt` into Opus for pages, `prompts/effects-foundations.txt` into the code / design review agent.

Use separate Git branches for code changes. Do not let two agents edit the same Figma family, page or Markdown progress file simultaneously.

## Verification after code changes

```bash
pnpm check
pnpm test
pnpm --filter my-dev-studio build
```

Use affected focused tests and Storybook screenshot comparisons as well. If a command is skipped, record why in the relevant plan.

## Current Figma library pages (already reorganized)

- Sections: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464
- MyDevStudio UI: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794

Check `FIGMA-UI-LIBRARY-STATUS.md` before asking agents to perform any further relocation.
