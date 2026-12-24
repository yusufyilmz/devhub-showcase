# Easy builder: later steps and background

**Read this only when you start Step 6 or later, or need the reason behind a choice.** The [builder plan](2026-12-24-easy-builder-and-ai.md) holds the current work, all task IDs and the evidence. This text moved here from that plan on 24 December 2026. The first tables describe the product before the simple editor was built.

## What a new customer meets today

Tried in Storybook on 24 December 2026.

| What happens | What should happen |
| --- | --- |
| The sample page is small text and one button. The agency starter is plain boxes. | The first page is finished and attractive, with the customer's name, words and photos. |
| Clicking a heading opens a side form. Text cannot be typed on the page. | Click text and type. Click a photo to replace it. |
| Selecting a section switches from Page design to Section design, with Cancel and Done. | One editor. Selecting a section shows its options in place. |
| The page dock has 12 buttons, such as Surface, Effects and Spacing. | The section list and short panel from Figma's simple editor. The rest sits under More options. |
| Section previews are too small to read. | Large previews in the site's own colors and fonts. |
| Templates, page, AI draft, import and blank all compete on the first screen. | The Create site screen from Figma. |
| On a phone, round buttons cover the text. | Tap a section to see its few actions. |
| Changes need Save design. | Drafts save automatically. Publish stays a separate choice. |

The [Storybook mockup](../../apps/storybook-app/src/stories/pageforge-mockups/PageForge.stories.tsx) already has text editing on the page with Ask AI beside it, and it looks better than the product. Bring those ideas over rather than starting again.

## What Figma already answers

Checked on 24 December 2026. The frame lists of all 13 pages were read and the main screens viewed. The Studio app screens were only listed.

**Figma holds two different editors.** Neither is marked ready for development. The repository guides and most cards point to the detailed one, and the product resembles it.

| | [Simple editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19844) | [Detailed editor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=3103-48918) |
| --- | --- | --- |
| Text | "Click to edit this text" on the page | Fields in a side panel |
| Sections | List on the left, short panel on the right, same screen | A separate section editor with Back to page |
| Saving | Automatic, with failed and conflict states | Save draft button |
| AI | Ask AI about this section | Ask AI about a section, grid, header or card, with a review |
| Phone | Preview, Sections and Edit tabs | Preview, Outline and Edit tabs, with Apply changes |

**Recommendation:** use the simple editor as the default. Keep the detailed controls under More options. The AI review from the detailed editor fits both.

| Topic | Figma | Effect on this plan |
| --- | --- | --- |
| [Create a site](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19837) | Describe it, start blank or pick a design. Then [Make it yours](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19840) sets name, look and pages | Build this instead of a new three-design flow |
| [Template library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=679-6152) | 24 illustrated designs, such as Olive & Ember | The code has 23 starters. The restaurant starter already uses the Olive & Ember name. Fieldnotes and Late Ferry appear only as section examples. The other names checked are not used as starters. Compare each design with its starter before building a new one |
| [Site themes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=4435-47238) | Four looks, light and dark | Already in the code, in review as PFG-166 |
| [AI changes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=676-19854) | Now and Suggested side by side | Reuse for Ask AI |
| Three AI versions, full-page progress, visual review | Not found | Needs design before Steps 5 and 6 |

## Are the board's cards still valid?

| Cards | Verdict |
| --- | --- |
| PFG-010, 117, 119, 167, 008, 066 | Valid. Built and waiting for manual or hosted checks |
| PFG-069, 070, 115, 166 | Built. Their older "current implementation" notes are out of date |
| PFG-116 | Partly out of date. Canvas zoom now exists |
| PFG-113, 122 | Valid, but they extend the detailed editor. Finish what is started and add no scope before the simple editor |
| PFG-075, STU-PG-05.03 | Still useful for checking the current editor. Both now point to the simple editor for new work |
| PFG-074 | Goal valid. Its file paths and V12 mockup are old. Use the Figma library |
| STU-PG-05.02 | Valid. It overlaps PFG-174, so build them together |
| PFG-168 to 172, 174, 175, 176 | Valid. Updated on 24 December to follow the Figma designs |

The board's Roadmap order now follows this plan: the whole number is the step, from 0 to 7. App cards are P2 and grouped by Project under MyWorkStudio or MyFitnessStudio. The built Calendar and app page cards stay under MyDevStudio until they move.

Many cards still link to the old repository and `apps/my-dev-studio`. The code now lives in `apps/devstudio`.

## What the examples show

**The site** is one product story. A pinned 3D object turns, opens and zooms while short captions change with the scroll. The object was rendered in Blender. The page has few sections, one strong idea and one button at the end.

**The article** says a model without references falls back to the same few looks. The author gives it a hand-made library, a written design method and a tool to fetch examples. That is the useful lesson: quality comes from references, a method and review, not only from the model.

Treat both as inspiration, not proof. The author sells the library, the site's prompt is not public, and no editing or loading speed is shown.

## Where MyStudio stands

| Needed for pages like this | Today | Gap |
| --- | --- | --- |
| Editable documents, undo, releases | Built | Much of it is still in review |
| Section editing commands | 17 typed commands with a generated AI schema (`sectionToolSchema`) | The AI does not use them |
| Site AI | Writes copy for three block types: hero, text and button | No design, media, theme or motion |
| Page AI | Picks from 8 starter sections; changes pin, gap, width, padding and visibility | Cannot compose something new |
| Section AI | Changes a heading, or drafts a heading, intro and up to 6 services | Cannot touch layout, cards, background or media |
| Model | OpenAI `gpt-6-luna` by default, reasoning off, text only | Never sees the page it made |
| Scroll stories | `ScrollProcess` exists in UI | Not available as a PageForge scene |
| Motion media | One muted clip up to 10 seconds, 2 MB | No scroll-controlled frames; needs FFmpeg on the server |
| Usage limit | 100 AI requests a day shared by all accounts | Counts requests, not cost |

**The engine is ahead of the AI.** The work is to give the AI better building blocks, references and eyes. It is not another builder rewrite.

The board has 296 cards: 40 done, 113 in review, 24 in progress, 118 not started and 1 blocked. Unverified work is the main bottleneck, so this plan starts by closing the path it depends on.

## Main decision: how the AI builds

| Option | Result | Problem |
| --- | --- | --- |
| A. Only today's blocks | Safe and editable | Pages keep looking like templates |
| B. AI writes free code for each site | Most freedom | Your builders cannot edit it, it needs heavy security, and it competes directly with Lovable and v0 |
| **C. AI composes a richer set of scenes** | Striking and still editable | Someone must make excellent scenes |

**Choose C.** Use Opus 5.6 in two places:

1. **At build time**, with you as art director, to make a small library of excellent scenes. They ship as tested components.
2. **At run time**, to choose, combine, write and restyle those scenes for each customer.

This keeps the board's rule in PFG-021 that AI returns typed proposals, not code. The promise to customers is simple: **it looks custom, and you can still edit it.**

## The experience to build

1. **Start.** Ask "What is your website for?" and offer a few common answers and a text field.
2. **Choose.** Suggest one start, or let them pick from the design gallery. Then set the name, look and pages with a live preview.
3. **Change.** Click text to type, click a photo to replace it, drag a section to move it.
4. **Ask.** With anything selected, ask AI for a change or for three versions. The preview appears on the page, with Use this and Undo.
5. **Publish.** Check the phone view, choose an address and publish.

Keep every current feature. Experts still reach detailed settings, import and blank pages from quieter places.

## Later: scroll pages

A scroll page tells one project, product or service as a story. The screen stays in place while the picture and text change. It is one more page type, not a replacement for normal websites, and it starts after the simple editor works for real customers.

### Scenes

A scene is a new PageForge section kind: a pinned stage, media and up to eight steps. Each step has a scroll range, a short heading, text and an optional button. All values come from closed lists, so the editor, AI and renderer share one schema.

| Scene | What happens | Media |
| --- | --- | --- |
| `sequence` | An object turns or opens as you scroll | Frames from a video or 3D render |
| `zoom` | A framed image grows to fill the screen | One image |
| `reveal` | Light or a shape uncovers a second image | Two images |
| `stack` | Large cards slide over each other | Images or color |
| `pan` | A gallery moves sideways | 3 to 8 images |
| `orbit` | Steps move around a circle | Existing `ScrollProcess` |

Rules for every scene:

- Show a still poster first and with reduced motion. All text stays readable without animation.
- Phones get a simpler version with fewer frames.
- Text is real HTML, never baked into an image.
- One main scene per page by default. More needs a deliberate choice.

## AI in every part

Extend the single composer planned in PFG-021. Each place gives it a target, the allowed changes and the current revision. Every result is a preview the owner accepts, rejects or undoes.

| Place | AI actions to add | Model to test first |
| --- | --- | --- |
| New site | Brief, three directions, full first draft | Opus 5.6 |
| Site Builder | Suggest pages and menu, restyle the whole site, match a brand color or logo | Opus 5.6 |
| Page Builder | Compose a page, add what is missing, reorder the story, change pace and spacing | Opus 5.6 |
| Row | Balance columns, choose a background, fix the phone layout | Sonnet 5.6 |
| Section Builder | Offer three versions, change layout, cards or surface | Sonnet 5.6 |
| Scroll scene, later | Write steps, set timing, choose crop and focus | Opus 5.6 |
| Block and text | Shorten, rewrite, change tone, turn notes into cards | Haiku 5.5 |
| Media | Alt text, crop, pick the best photo, describe a missing shot | Sonnet 5.6 |
| Theme | Palette, type pairing and surface from a brand | Sonnet 5.6 |
| Languages | English and Turkish versions that keep the layout | Sonnet 5.6 |
| Publish check | Contrast, missing facts, weak headings, search text, slow media | Sonnet 5.6 |

Two rules: AI never invents facts, prices, clients or reviews, and it never publishes.

## Making the result look designed

1. **References.** Tag every scene and example page with its idea, mood, subject and good uses. AI retrieves three to five before it designs.
2. **A written method.** Keep a short design guide in the repository. It covers the common default looks to avoid, one signature move per page, type scale, spacing, color and pacing. Write it from your own taste and finished pages.
3. **A review with eyes.** Render the page, take desktop and phone screenshots, and let the model judge them against the guide. Allow two repair rounds at most.
4. **A fixed test set.** Keep 20 briefs with rendered results. Compare every prompt, model or scene change against the previous version.

Useful checks from the article: does the page share several features with a default look, and would a competitor's logo fit it unchanged? Write original scenes. Do not copy a paid design library into a product you sell.

## Technical notes

- **Provider.** Add a small design-model interface in `packages/assistant/src/generation` with OpenAI and Anthropic adapters. Only PageForge uses it at first. Chat, CV and other features stay as they are.
- **Prove the model.** Compare the current model with reasoning on, Sonnet 5.6 and Opus 5.6 on the same briefs. The posts are not enough reason to switch.
- **Do not send the full command schema.** All 17 commands produce about 44 KB of JSON schema. Claude's structured outputs reject `oneOf` and numeric limits, and cap schema complexity. Ask for a compact recipe instead: scene or catalog key, content and design choices. Code turns it into commands and the existing Zod schemas validate it.
- **Long work.** The current assistant route allows 60 seconds. A full page with reviews needs a background job with progress, cancel and resume.
- **Claude returns text, not images.** It can write Blender scripts or choose media. Photos must come from the owner, a licensed library or a separate image service.
- **Data retention.** Opus 5.6 requires 30-day retention unless the organization qualifies otherwise. Check this and the privacy text before sending customer content.
- **A new section kind touches several places.** Update the [schema](../../packages/types/src/page/pageforge/schema.ts), `site_sections_document_check`, `save_site_page`, the renderer and `private.pageforge_section_asset_ids` together.

## Cost

Estimates from published prices and assumed token counts. Measure them in Step 4.

| Action | Assumption | Estimate |
| --- | --- | --- |
| Full page, Opus 5.6 | 60k tokens in, 30k out | $0.84 |
| Two visual reviews, Opus 5.6 | 25k in, 8k out each | $0.52 |
| Section change, Sonnet 5.6 | 12k in, 3k out | $0.05 |
| Text change, Haiku 5.5 | 3k in, 500 out | under $0.01 |

A new page would cost about $1.40, before retries. Ten a month would use most of the €15 plan price discussed on the board, so limit usage by cost. Offer a few full generations and many small edits.

## Steps

### Step 6: Full pages with visual review

**Card:** PFG-177.

**Work:** Run full generation as a job. Capture screenshots, review and repair up to twice. Show progress and keep the best valid version if a later step fails.

**Accept when:** Closing the tab does not lose the page, cancel stops further cost, and reviewed pages beat unreviewed ones on the test set.

### Step 7: Real sites and payment

**Cards:** PFG-015, 125, 126, 127.

**Work:** Start talking to customers during Steps 1 to 3. Publish three sites you can control first, such as MyStudio and one portfolio. Then offer the product to about ten people with a current need. Switch AI limits from requests to cost.

**Accept when:** Five external sites are live, four of five owners make an edit alone within ten minutes, and at least three people pay.

### Step 8: Scroll pages

**Cards:** PFG-178 to 180, UIV2-043, PFG-120.

**Work:** Build one example page by hand in Storybook with a `sequence` and a `reveal` scene. If it impresses, add the scene schema, renderer, controls and media conversion. Blender is not installed on this Mac. Confirm where FFmpeg runs in production.

**Accept when:** You would put the example on your own homepage. It shows its first image within 2.5 seconds on a mid-range phone, uses under 4 MB of scene media on desktop and 1.5 MB on phones, and reads well with reduced motion. An owner can then build it without code. Stop after the example if it does not impress.

### Step 9: Custom scene experiment

**Work:** Only if customers ask for effects the library lacks, test AI-written scenes in an isolated frame on a separate origin, without account access or network calls.

**Accept when:** A security review passes and the scene still has editable text, media and colors. Otherwise drop it.

## Phase 2: separate apps

The owner decided on 24 December 2026 that app screens are phase 2 and the current focus is `apps/devstudio`, the website builder. Splitting them into their own apps is the proposed direction:

| App | Owns | Today |
| --- | --- | --- |
| `devstudio` | Sites, pages, sections, templates, AI and publishing | Current focus |
| `devportfolio` | Portfolio and CV editing | Already a separate app. Do not rename it now |
| `fitnessstudio` | Workouts, meals and progress | Screens in `devstudio`. The README already plans a standalone app |
| `workstudio` | Tasks, boards, calendar and jobs | Screens in `devstudio` |

Rules:

- Do not move code or create empty apps in phase 1. Leave the existing app screens working and add nothing to them.
- Leave "Add an app page" out of the Create site screen for now.
- Create one app at a time, when its work starts. Fitness is the simplest first candidate.
- Keep one account and one database project per environment. Share code through packages. An app never imports another app.
- Decide the calendar then. Planning belongs in `workstudio`; a booking section on a customer's site belongs in `devstudio`.

## What to pause

Pause these until Step 7 has results: the 14 numbered section category cards (SEC-CC-01 to 14) beyond what the starters need, Studio and Site application pages, the template pages in USR-PG-08, and new Studio apps. Finished work stays. This narrows attention; it does not delete plans.

Scroll pages also wait until Step 8. This matches the 9 December review, which placed motion after a proven customer need.

## Risk and rollback

| Risk | Control |
| --- | --- |
| Pretty demo, no customers | Five people test Step 1 before the product changes, and pilots have a pass mark |
| Simple editor hides what experts need | Keep every setting under More options and check that nothing was lost |
| Autosave overwrites newer work | Keep revision checks and conflict comparison |
| Everything looks alike again | Original scenes, references and blind tests |
| Heavy or broken phones | Media budgets, posters and phone versions |
| Cost grows with usage | Cost-based limits, smaller models for small edits, two repairs at most |
| Dependence on one provider | Provider interface and a saved test set |
| Scope grows again | Finish the simple editor and starts before new page types |

Keep the simple editor, the new composer and scenes behind separate flags. Turning a flag off hides creation while published pages keep rendering. Migrations, hosted AI calls, customer contact, publishing and payment each need the owner's approval.
