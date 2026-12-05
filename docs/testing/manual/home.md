# Homepage (V12): PageForge entry, examples, theme preview and section explorer

**Scope/status:** Implemented locally (PFG-025, PFG-043, PFG-044). Preview verification pending.

**Prerequisites:** Use the matching PR preview with `PAGEFORGE_BUILDER=true`; sign out first. For steps marked "PageForge off", use a preview without the flag.

Use the [shared setup and result rules](index.md#before-you-start). For app links replace `mydevstudio.vercel.app` with the matching preview; keep local URLs as written.

**Local browser verification (4 December 2026, local dev server, PageForge off):** desktop 1440×900 in light, dark and a pink palette, and Turkish at 375×812, showed every section, no horizontal overflow and no page errors. Preview steps below are pending. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/) | `/` | Inspect the page top to bottom at 1440, 768 and 375 px. | Order: hero, five website examples, composer, six feature cards, theme preview, section explorer, FAQ, closing CTA, footer. Aurora hero, framed previews and no horizontal overflow. | Local desktop and 375 px Turkish: as expected |
| 2 | [Open](https://mydevstudio.vercel.app/) | `/` | Signed out, activate **Create a page** in the hero. | Sign-in opens with `next=/studio/sites/new`; after sign-in the title form opens. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/) | `/` | Signed in as `test-owner`, inspect the hero actions. | **Create a page** and **Open your studio** are both visible; Open your studio reaches the owner's workspace. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/#examples) | `/#examples` | Open each of the five website examples. | Portfolio opens `/portfolios/examples/maya-chen`; restaurant, shop and services open their starter in Studio templates; blog opens the template list. Each preview shows navigation, content and artwork. | Not run |
| 5 | [Open](https://mydevstudio.vercel.app/#examples) | `/#examples` | Switch light/dark and one palette in the Appearance dialog. | The five miniature sites switch between their light and dark theme variants; captions and platform chrome follow the palette. | Local light, dark and pink: as expected |
| 6 | [Open](https://mydevstudio.vercel.app/#features) | `/#features` | Open each feature card by keyboard and pointer. | Each card has one visual cue, reveals details and shows its link where applicable. | Not run |
| 7 | [Open](https://mydevstudio.vercel.app/#themes) | `/#themes` | Switch Portfolio/CV, choose Paper and an accent, then scroll to the section explorer. | The whole preview changes theme and accent; the section explorer preview uses the same theme and accent. Nothing is saved. | Not run |
| 8 | [Open](https://mydevstudio.vercel.app/#section-library) | `/#section-library` | Choose Timeline and Gallery Grid, then switch layouts. | The preview keeps its content and changes layout; only supported layouts are offered. | Not run |
| 9 | [Open](https://mydevstudio.vercel.app/tr) | `/tr` | Repeat steps 1 and 4 in Turkish at 375 px; use the English link. | Turkish labels wrap without overflow; the English switch opens `/`. | Local 375 px: labels wrap, no overflow |
| 10 | PageForge-off preview | `/` | Inspect the hero, header and examples. | No Create a page or PageForge links; Create your portfolio leads to sign-in; only the portfolio example is linked. | Not run |
| 11 | [Local homepage](http://localhost:3001/) | `/` and `/tr` | Hover, tab to, click or tap each orbit dot. Repeat with reduced motion enabled. | The centered browser shows one preview from Portfolio, Blog, Fitness and Showroom. The selected dot remains marked. Reduced motion stops the orbit and switches previews immediately. | Local Chromium: desktop hover, focus and click, light/dark/pink, and Turkish touch at 768, 375 and 320 px verified. Reduced motion verified. At 320 px the orbit fits and the header still overflows. PR preview: Not run. |

## Related evidence and detail

- [Product direction skill](../../../.agents/skills/mydevstudio-product-direction/SKILL.md) and the [UI catalog](../../../packages/ui/CATALOG.md).
- [uitests/e2e/home/home.spec.ts](../../../apps/my-dev-studio/uitests/e2e/home/home.spec.ts) and [uitests/e2e/home/examples.spec.ts](../../../apps/my-dev-studio/uitests/e2e/home/examples.spec.ts) (updated for V12; not run in this change).

Return to the [manual testing index](index.md).
