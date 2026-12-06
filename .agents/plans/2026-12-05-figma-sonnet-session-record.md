# Claude Sonnet design session record (2026-12-05)

Written after GPT Work took over ownership (see [lead handoff](2026-12-05-figma-lead-handoff.md), which stays authoritative). This file only records what this session built. It changes no ownership, checklist or approval state.

**File:** `KAr3jKpPrQdfRX4tJ2lR1O`. IDs are listed as 1440 / 375. GPT Work may have refined some of these boards since.

## Templates page (`527:314`)

Original vector artwork: `538:1823`.

| Template | Home |
| --- | --- |
| Portfolio | `539:525` / `539:717` |
| Olive & Ember | `539:904` / `539:1135` |
| Fieldnotes | `539:1367` / `539:1587` |
| Wild Grove | `540:525` / `540:717` |
| Mellow | `540:898` / `540:987` |
| Tallyboard | `540:1073` / `540:1223` |
| Résumé | `541:525` / `541:617` |
| Agency | `541:710` / `541:857` |
| Local services | `541:1001` / `541:1097` |
| Mobile app | `541:1188` / `541:1295` |
| Coming soon | `542:525` / `542:549` |
| Photography, Photo gallery | `542:574` / `542:872`, `542:1164` / `542:1473` |
| Link in bio: creator, business, music | `542:1779` / `542:1830`, `542:1881` / `542:2019`, `542:2157` / `542:2328` |
| Personal trainer | `542:2500` / `542:2588` |
| Course | `542:25315` / `542:25442` |
| Showroom | `542:25564` / `542:25702` |
| Property | `542:25837` / `542:25989` |
| Conference | `542:26136` / `542:26246` |
| Event services | `542:26351` / `542:27043` |
| SaaS minimal, Product launch | `553:36668` / `553:36708`, `553:36745` / `553:36787` |
| Community | `553:36825` / `553:37109` |
| Simple starter | `553:37390` / `553:37424` |
| Research, Open source, Nonprofit | `553:37459` / `553:37543`, `553:37623` / `553:37747`, `553:37842` / `553:37999` |

Flagship inner pages: Portfolio case study `556:818` / `556:930`, about and contact `556:1038` / `556:1089`; Olive menu `556:1136` / `556:1267`; Fieldnotes article `556:1398` / `556:1531`; Wild Grove product `556:1663` / `556:1776`; Mellow case study `556:1883` / `556:1947`, inquiry `556:2007` / `556:2062`; Tallyboard pricing `556:2113` / `556:2176`.

Browsing surfaces: library `553:38609` / `553:42790`; details `553:43974` / `553:44785`; full preview `554:682` / `554:964`, theme changed `554:1230` / `554:1506`; add a page `554:1772` / `554:2903`; saved `554:3726` / `554:4590`.

## Pages page (`103:314`), new variants beside the originals

| Screen                           | IDs                                   |
| -------------------------------- | ------------------------------------- |
| Create start                     | `545:16994` / `546:17049`             |
| Create apps                      | `548:17094` / `548:17410`             |
| Template picker                  | `549:19743` / `549:21651`             |
| Make it yours                    | `549:22645` / `549:23004`             |
| Layout and sections              | `552:17253` / `552:17670`             |
| Publish address                  | `552:18081` / `552:18369`             |
| AI, recovery, address states     | `553:17492`, `553:17724`, `553:17858` |
| Editor arrival                   | `555:17571` / `555:17975`             |
| Site is live                     | `555:18371` / `555:18642`             |
| Editor states, publishing states | `555:19801`, `555:19936`              |
| Settings                         | `555:18909` / `555:19273`             |
| Domains                          | `555:19603` / `555:19703`             |
| Portfolio editor                 | `555:20009` / `555:20339`             |
| CV versions                      | `555:20669` / `555:20803`             |
| Homepage choice                  | `555:20937` / `555:21409`             |
| Translations                     | `555:21879` / `555:21983`             |
| Collections                      | `555:22087` / `555:22242`             |
| Import                           | `555:22397` / `555:22663`             |
| PageForge assistant              | `555:22929` / `555:22988`             |
| Shared app states                | `555:23047`                           |

## Known limits

- Only the six flagships received inner pages in this session. Other families had a Home page only, while library cards list more pages.
- Custom template layers use bound theme colours but hand-set fonts, sizes and radii; many template controls are frames, not library instances.
- No prototype links, tablet widths, keyboard flow, contrast audit or full dark/Turkish pass. No code, runtime or user approval claim.

## Open shadow issue

The user asked for `shadow/lg` as the maximum. Boards from this session follow it. Not changed: the `Card` master `117:474` (hand-set 24px shadow on `elevated`, 15px on `glass`), section masters using `shadow/2xl`, and code `packages/ui/src/cards/card/styles.ts:79` (`elevated` is `shadow-xl`). A bulk Figma master edit was blocked by the Claude Code permission check.
