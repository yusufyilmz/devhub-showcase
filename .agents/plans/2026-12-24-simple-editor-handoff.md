# Simple editor handoff

**Status:** Built on 24 December 2026 behind `?editor=simple`, uncommitted. Do not start new work from this file.

- How it works, where the code is and what to keep: [simple editor guide](../../docs/dev-studio/simple-editor.md).
- What to do next: [builder plan](2026-12-24-easy-builder-and-ai.md).

**Still open**

- **P3.2** needs two or three people outside the project. Record where each one stops.
- Pasting text and a real touch phone are not tested. The builder plan tracks this as P2.6.
- P1.2 was replaced. The editor finds the text on the page itself, so the renderer is unchanged. Leave it unticked.

## Execution checklist

- [x] **P1.1** Move the field list into `document/sections` with tests.
- [ ] **P1.2** Add the text function to the renderer.
- [x] **P1.3** Edit headers, text blocks, cards and services on the page behind the flag.
- [x] **P1.4** Check keyboard, touch, phone, undo, paste and bound text. Update the manual guide.
- [x] **P2.1** Replace a photo on the page.
- [x] **P3.1** Edit sections on the same screen.
- [ ] **P3.2** Try it with two or three people and record where they stop.
- [x] **P4.1** Replace the dock with the section list and short panel.
- [x] **P5.1** Save drafts automatically.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | copy-fields moved to document/sections with 2 tests; mockup imports it; PageForge 539 tests passed |
| P1.3 | Header, footer, text, card and service text edit on the canvas behind inlineText; 5 builder tests and 1 browser story passed |
| P2.1 | Cover, block, card, gallery and FAQ photos replace on the canvas behind inlineEditing; PageForge 543 tests and the Replace A Photo browser story passed; manual steps not run |
| P3.1 | Simple editor applies section changes to the page without Cancel or Done; builder tests passed |
| P4.1 | Section list and short panel replace the dock, which More options restores; tests and desktop and phone screenshots checked |
| P5.1 | Autosave with revision check, conflict dialog, no first save, no retry loop; 5 tests passed; hosted save not run |
| P1.4 | Keyboard, Escape focus, undo and bound text tested; phone checked at 390px in Chromium; paste and real touch device not run; guide updated |
