# MyDevStudio — review fixes progress

Date: 8 December 2026  
Source: mydevstudio-pages-and-sections-review-2026-12-08.md  
Figma file: KAr3jKpPrQdfRX4tJ2lR1O  
Session: 15821010-9dc1-4d2b-9f33-4dddbd0fb449

## Agreed scope

Fix the actionable findings in the pages-and-sections review and add components or layouts where its evidence warrants them. Tablet-only additions are excluded. The review does not establish a need for a new standalone section family.

## Completed and checked

### LIVE-01 — phone dashboard action priority

Target: [Dashboard phone460:5906](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-5906)

Changed the child order in Columns460:5919. Existing Queue panel508:17624 now precedes Sites460:5920. The release-menu action appears before the three site previews.

Checks actually performed:

- Read the changed order and positions back from Figma.
- Verified that Olive Kitchen, Yusuf Yılmaz, and Olive Pantry remain present.
- Inspected a full composition screenshot. Existing queue, site statuses, previews, and account tools remain visible.

This is a Figma design fix. No running-application behavior was tested.

## Access stopped the next change

The Figma connector rejected the editor update because the Full-seat MCP tool-call allowance was exhausted. The browser fallback then reported that this chat lacks the originating connected-browser context.

The rejected editor call did not produce mutation evidence. Treat all editor changes below as pending. Menu was inspected but not changed.

## Verified preparation and remaining work

| Scope | Current evidence and next action |
| --- | --- |
| LIVE-02 phone editor | Existing general panels564:18334 /564:18497 /564:18660 and portfolio panels583:23110 /583:23394 /583:23672 are the intended current references. Designate/link them and label old stacked references555:17975 /555:20339 historical. Inspect keyboard583:23950. |
| LIVE-03 context/save | Current583:23672 still says Olive Kitchen in its shell annotation. Use Alex Rivera. Save button583:23681 has disabled=false while status says All changes saved. Current source confirms manual save: clean must be disabled; dirty enabled; saving disabled; failures retain draft. Saving is private; publication is separate. Apply and verify states in existing owners. |
| LIVE-04 preview fixture | Compare dashboard460:5726 /460:5906 with editor555:17571 /555:17975 and customization549:22645. Identify draft/published revision accurately and align artwork only for matching revisions. |
| LIVE-05 Library | Make availability explicit on553:38609 /553:42790. Source mapping has18 included family groups,3 concepts,3 proposals. Preserve all24 visual previews and accurate Preview / View details / Use actions. |
| LIVE-06 creation paths | Optional concise access to existing blank/template/app paths on546:17049; no new wizard. |
| G01 Menu | Current435:7403 contains only the compact insert at1440 /768 /375. Add supported Featured menu and Grouped list presentations at1440 /375, with editable text, repeated linked rows, semantic theme inheritance, and stable prices. Reference Featured539:976 /539:1207 and Grouped556:1155 /556:1286. Do not invent a sold-out schema field. |
| Original12 targets | FAQ, How To, Social Links, Curriculum, Chapter, Services editorial, Technical Skills, Timeline, Work Experience, Studies, Property, Event Schedule still need their documented non-tablet fixes and verification. |
| Other P1 owners | Shop Items435:7372; Pricing421:5000 /1022:9650; Dashboard Summary435:7793; Reviews435:6139 owner-moderation label; Careers435:7762 visible title/disclosure. Preserve independently accepted siblings. |
| Dependency scopes | Project Card318:8692 ownership/interactions affect generic Projects and Showcase Gallery. Fitness Dashboard1020:4068 has three Planning-state dependencies. Inspect exact owners before repairs. |
| G02 related content | Use one-item Projects and two-item Posts Grid specimens under existing owners. A new standalone family requires a demonstrated distinct destination/ordering contract. |
| G03 Map | First complete LocationMap950:18569 owner review, then locate or add a thin linked authorable specimen under Contact. Keep explicit visitor-triggered loading. |
| G04/G06 unavailable and conversion | Prefer existing title/description/actions. Add only owner-local states that real fixtures need. Actions must describe actual outcomes. |
| Source/runtime findings | PAGE-S01–08 remain open to implementation and application testing. Static Figma changes cannot verify persistence, routing, private/public separation, starter failure retention, or integration outcomes. |

## Guardrails for resuming

- Reuse canonical IDs and semantic tokens; preserve public text controls, nested components, artwork, and customer themes.
- Do not execute the old prepared polish scripts unchanged. Their broad mode clearing, action-wrapper replacement, incomplete interaction checks, and partial rail fixes require live reconciliation.
- One earlier Curriculum tablet master2183:1025 and preview2183:1121 remain from the misunderstood task. No further tablet additions were made after the user stopped that work.
- No repository code, commit, push, publication, or deployment was performed in this pass.
