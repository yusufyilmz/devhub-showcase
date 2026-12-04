# Homepage, composer and section browser

**Scope/status:** Implemented.

**Prerequisites:** Use the matching PR preview; sign out first.

Use the [shared setup and result rules](index.md#before-you-start). Replace `test-owner`, `old-owner`, `other-owner` and `PROFILE_ID` with your disposable records. For app links replace `mydevstudio.vercel.app` with the matching preview; keep GitHub and local Storybook URLs as written. Editor tabs share the editor URL; they are not separate routes.

**Local browser verification:** The updated feature grid passed in desktop and mobile Chrome with local fixtures. The preview steps below are pending. Record the preview/commit, tester/date, actual results and evidence when executing this guide. Automated checks are separate evidence.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open](https://mydevstudio.vercel.app/) | `/` | Reload the homepage and inspect the hero, examples, section library and images at desktop and phone widths. | Readable heading/description hierarchy, visible artwork and no horizontal overflow. | Not run |
| 2 | [Open](https://mydevstudio.vercel.app/) | `/` | Enter a fictional request in the homepage composer and activate its send icon. | Opens the Studio chat flow; signed-out users follow the login flow rather than accessing private data. | Not run |
| 3 | [Open](https://mydevstudio.vercel.app/#section-library) | `/#section-library` | Inspect the initial section-library rows, then activate its reveal control. | The initial list stays collapsed until explicit activation; more items appear only when requested. | Not run |
| 4 | [Open](https://mydevstudio.vercel.app/) | `/` | Use the example/layout filters and previous/next controls. | Filtering and navigation work without automatic carousel advancement. | Not run |
| 5 | [Homepage preview](https://mydevstudio.vercel.app/#preview) | `/#preview` | Inspect Portfolio/CV tabs and Preview your CV in light and dark mode. Change the global accent to emerald and try every preview accent. Hover/focus each control, then select CV and return with Home. | Both labels remain readable. Inactive tabs are neutral, selected tabs use the soft surface, and the filled preview button uses contrasting text. Clicking and keyboard navigation still switch views. | Not run |
| 6 | [Theme options story](http://127.0.0.1:6006/?path=/story/home-homeoptionssection--default) | `/?path=/story/home-homeoptionssection--default` | Open **More appearance options** at 390px. | The palette list shows the registered brands, and the details show accent, spacing, radius, and color mode values. | Chromium verified all 17 brands and the expanded options. |
| 7 | [Section catalog story](http://127.0.0.1:6006/?path=/story/home-sectioncatalog--default) | `/?path=/story/home-sectioncatalog--default` | Search for **Dashboard** in **Find a section**. | The matching card shows the registry description. | Chromium verified the single result and its description. |
| 8 | [Local homepage](http://localhost:3100/) | `/` | Click **Help organize my portfolio** in the chat section. | The prompt fills **Your message** and enables **Send message**. | Chromium verified both at 390px with local fixtures. |
| 9 | [How it works](https://mydevstudio.vercel.app/#how-it-works) | `/#how-it-works` | Activate **How it works** in the footer on desktop and mobile. Open each card with its details button. | The link lands on **Open your studio** in the homepage feature grid. Each card reveals details with consistent text styling. The cards stack on mobile. | Not run |
| 10 | [Homepage features](https://mydevstudio.vercel.app/#features) | `/#features` | At phone and desktop widths, open **Find and track jobs** and **Make the studio work for you**, then read the setup and job-tracking questions in the FAQ. | The cards explain guided setup, private applications, configured LinkedIn forwarding and synced Studio preferences. All cards remain readable and can be opened by keyboard. | Not run |

## Related evidence and detail

- [UI component registry](../../../packages/ui/src/registry/components.json) and [generated UI catalog](../../../packages/ui/CATALOG.md). Run `pnpm generate:catalogs` after editing registry metadata.
- [e2e/home/home.spec.ts](../../../apps/my-dev-studio/uitests/e2e/home/home.spec.ts)
- [e2e/examples/examples.spec.ts](../../../apps/my-dev-studio/uitests/e2e/examples/examples.spec.ts)

Return to the [manual testing index](index.md).
