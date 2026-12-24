# Simple editor handoff

**Read this file first. It replaces reading the full [builder plan](2026-12-24-easy-builder-and-ai.md), the board and the wider Figma file.** Facts were checked on 24 December 2026. Search for a name if a line number has moved.

**Goal:** An owner changes a page by clicking what they see, on one screen, without learning the builder.

**Status:** Not started. The separate Storybook prototype was skipped. Build in small pieces and try it with two or three people after piece 3.

## Decisions already made

- Base design: the [simple editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19844). Page in the middle, section list on the left, short panel on the right. Detailed settings go under More options.
- The [detailed editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3103-48918) is what the product resembles today. Many cards still link to it. Do not extend it.
- Focus on `apps/devstudio`. App screens such as Calendar and Fitness are phase 2.
- AI proposes, the owner applies. It never publishes.
- Keep current features reachable, older pages working and new behavior behind a flag that is off by default.

## Pieces, in order

| # | Piece | Card |
| --- | --- | --- |
| 1 | Click text and type | [PFG-169](https://app.notion.com/p/44031f7bdb56816e83b3df60162bafce) |
| 2 | Click a photo to replace it | PFG-169 |
| 3 | Edit sections on the same screen, without Cancel and Done | [PFG-170](https://app.notion.com/p/44031f7bdb56811fa286e18642002f31) |
| 4 | Section list and short panel instead of the 12-button dock | [PFG-171](https://app.notion.com/p/44031f7bdb5681faad27ce229808529c) |
| 5 | Save drafts automatically | [PFG-172](https://app.notion.com/p/44031f7bdb5681859804f34c28a5f196) |

## Where the code is

Paths start at `packages/pageforge/src`.

| File | What matters |
| --- | --- |
| `editor/page-builder/PageBuilder.tsx` | `PageSession` holds all state. `history` is the page undo stack. `session` is a second undo stack that exists only while a section is open |
| Same file, `change()` | Clones the page, applies an update, validates it with `pageForgePageDraftSchema` and records one undo step. Use it for page-level edits |
| Same file, `preview()` and `textGesture` | Record edits inside an open section. A gesture joins fast typing into one undo step |
| Same file, `canvasTools()` | Passes on-page controls to the renderer. Returns nothing while busy or in full preview |
| Same file, `onClickCapture` near the canvas | A click on a section opens it. Clicks on buttons and inputs are ignored, so a text control built as a button will not open the section |
| Same file, `persist()` | Save with a revision check and conflict result. Only the Save design button calls it |
| `renderer/canvas-layout.ts` | `CanvasTools` and `BlockTools` types: functions the editor passes in |
| `renderer/PageDocument.tsx`, `renderer/ComposedSection.tsx` | Draw the page for the editor and for visitors. Block tools reach a section only while it is open |
| `document/sections/commands.ts`, `command-schema.ts` | `applySectionCommands(draft, commands)` and the 17 commands |
| `editor/section-builder/SectionBuilder.tsx`, `BlockFields.tsx` | The side form. `!node.binding` hides fields that come from a collection |
| `apps/devstudio/src/features/pageforge/page-builder/DesignBuilder.tsx` | Studio adapter that supplies data and `save` |

## Piece 1: click text and type

**Reuse.** [`copy-fields.ts`](../../apps/storybook-app/src/stories/pageforge-mockups/builder/copy-fields.ts) in the mockup already lists every text field with its label, length limit, required flag and command. It covers headers, footers, buttons, services, cards, text, FAQ and more. Move it into `document/sections`, add tests and let the mockup import it. [`InlineText.tsx`](../../apps/storybook-app/src/stories/pageforge-mockups/builder/InlineText.tsx) shows the interaction. It opens a small popover. Its Ask AI, Format and grammar buttons are fake, so leave them out.

**Suggested approach.** Checked by reading only, not built:

1. Add an optional text function to `CanvasTools` that receives a field and its rendered text. The renderer calls it when present, otherwise it draws plain text. The renderer never imports the editor.
2. The editor supplies the editing control through that function, behind the flag.
3. On apply, with no section open, run the field's command with `applySectionCommands` inside `change()`. That gives validation and one undo step. With a section open, use `preview()`.

**Watch out for**

- Header text is drawn outside the block tools, so it needs its own call.
- `resolveBoundText` replaces text that comes from a collection entry. Mark it and do not edit it here.
- `ComposedSection` also uses titles as accessible names. Keep those as strings and wrap only the visible text.
- Some layouts pass titles into shared UI components, such as tabs, FAQ and collections. Start with headers, text blocks, cards and services. List what is left.
- Button text sits inside a link or button. Never nest one interactive element in another.
- Older pages use `renderer/PageComposition.tsx` and the editor in `page-builder/original`. Leave them unchanged.

**Accept when**

- Text can be changed by mouse, touch and keyboard. Escape cancels and focus returns.
- One undo reverses one edit. Pasted formatting is removed. Length limits show a clear message.
- With the flag off nothing changes, and the public page contains no editor code.

## Rules that are easy to miss

- `pnpm check:imports` fails if `renderer` imports `editor`, or if `document` imports `catalog`.
- PageForge imports itself with relative paths. Apps use the exports in its `package.json`, such as `@internal/pageforge/renderer`.
- Never edit `AGENTS.md` directly. Edit `.agents/rules.yaml` and run `pnpm generate:agents-md`.
- UI text needs English and Turkish.
- Do not stage, commit, publish or change Notion unless asked. Other sessions may work in this checkout, so format only your own files.

## Checks

| Check | Command |
| --- | --- |
| Types | `pnpm exec tsc --noEmit -p .` inside `packages/pageforge` and `apps/devstudio` |
| Unit tests | `pnpm exec vitest run --project @internal/pageforge <file>`, and `--project devstudio` |
| Stories | `pnpm test:storybook packages/pageforge/src/editor/page-builder` |
| Boundaries and docs | `pnpm check:imports`, `pnpm check:docs`, `pnpm check:links` |
| Build | `pnpm build:devstudio` |

Node 26 is required. See the real editor in Storybook under **PageForge / Live builders**. After today's folder move, 529 PageForge tests passed. The full browser journeys were not run.

## Execution checklist

- [ ] **P1.1** Move the field list into `document/sections` with tests.
- [ ] **P1.2** Add the text function to the renderer.
- [ ] **P1.3** Edit headers, text blocks, cards and services on the page behind the flag.
- [ ] **P1.4** Check keyboard, touch, phone, undo, paste and bound text. Update the manual guide.
- [ ] **P2.1** Replace a photo on the page.
- [ ] **P3.1** Edit sections on the same screen.
- [ ] **P3.2** Try it with two or three people and record where they stop.
- [ ] **P4.1** Replace the dock with the section list and short panel.
- [ ] **P5.1** Save drafts automatically.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
