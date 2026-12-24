# PageForge design guide

## When to read

Read this before you write a recipe, add a scene, or judge an AI draft for looks. The AI composer uses it as guidance for mood and order. The reviewer uses it to decide whether a draft is ready. The rules are original to MyStudio and are not copied from a paid design library.

## Start from the brief

1. Name the business in one sentence and the one thing a visitor should do.
2. Write down the facts you have: names, prices, dates, numbers, reviews and contact details. Anything missing stays missing. The composer never fills it in.
3. Pick the references that match the subject and mood. The composer shows three to five of them, found by the [reference search](../../packages/pageforge/src/catalog/references/search.ts).

## Scenes and when to use them

Every scene maps to one existing PageForge section. The list is closed, so the composer cannot invent a section type.

| Scene | Use it for | Keep it to |
| --- | --- | --- |
| Centred introduction | The first screen of a personal or small studio site | One headline and one sentence |
| Left-aligned introduction | Local businesses that want a warm opening | One headline and one short paragraph |
| Written text | About the team, a note on process | Two or three short paragraphs |
| Single button | The step after the offer | One label that names the action |
| Feature list | What the service includes | Three to six items |
| Price table | Plans and passes | Prices exactly as the brief states them |
| Quotes | Reviews the owner has permission to show | Quotes word for word from the brief |
| Key numbers | A track record | Numbers from the brief, with a short label |
| Numbered steps | How working together goes | Three to five steps |
| Questions and answers | Objections and policies | Three to six questions |

## Default looks to avoid

These looks are common in generated sites. A page that shares several of them reads as a template.

- A centred hero, then three identical cards, then a row of identical logos.
- A soft gradient or blurred shape behind every section.
- Headlines that open with a generic phrase such as "Welcome to" or "Your one-stop".
- Every section at the same width, on the same surface, with the same spacing.
- Icons that do not say anything about the service.
- Stock claims such as "trusted by thousands" without a source in the brief.

## One signature move per page

Each page gets one move that the visitor will remember. Choose one and let the rest of the page stay quiet:

- A large headline that takes most of the first screen.
- One wide band of text on a muted surface, where the rest of the page is plain.
- A numbered sequence of steps that reads like a story.
- A price table that is the only card on the page.

Two signature moves on one page compete. Pick one.

## Type

- Use two steps for the page: a display size for the headline and a reading size for text. Do not add a third level just for variety.
- Keep body text at a reading width, about 65 characters per line. Use the `reading` width for long text and `contained` for lists.
- Headlines run to one or two lines. A headline that runs longer should be shortened in the brief, not wrapped in more lines.

## Spacing and rhythm

- Alternate between `plain` and `muted` surfaces for sections that follow each other. Use `card` only for a list whose items are compared, such as prices.
- Let the first section breathe. The first screen should not be crowded with a second block.
- Use `bleed` at most once per page, for the signature band.

## Colour and contrast

- One accent colour per site. Use it for the single button and for small signals such as a price or a number.
- Body text must reach a contrast of 4.5 to 1 against its surface. Check it in the phone and desktop renders.
- Do not put text on an image without a solid or dimmed area behind it.

## Pacing

A page tells one story in this order: the promise, then the proof, then the step to take. Put one call to action at the end of the story and at most one more above the fold.

## Checks before an owner sees a draft

1. **Facts.** Every number, price, date, e-mail address and link appears in the brief. Quotes appear word for word. The recipe check removes anything else and reports it.
2. **Missing facts.** The draft lists what the owner still has to supply.
3. **Two questions.** Does the page share several features with a default look above? Would a competitor's logo fit the page unchanged? If either answer is yes, change the page before showing it.
4. **Renders.** Look at the desktop and phone views. Text must stay readable with motion turned off.
5. **Repair.** Allow two repair rounds at most. If the page still fails, show the owner the draft with its open points rather than trying a third time.

## Keeping the set honest

The fixed test set of twenty briefs lives in [the comparison folder](../../packages/assistant/src/generation/comparison/briefs.ts). Keep it unchanged, so a new prompt, model or scene can be compared with the old one. Record quality notes by hand. A model change is accepted only when reviewers prefer the new result for at least 14 of the 20 briefs.
