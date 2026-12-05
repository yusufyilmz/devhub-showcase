# Studio routing and public site checks

Use the local PageForge fixture with a disposable signed-in owner, a second owner and a signed-out browser. Apply the PageForge migrations to the fixture database and enable PageForge for the test process.

| Journey | Steps | Expected result |
| --- | --- | --- |
| Studio | Open [Studio](http://localhost:3001/studio) as an owner with zero sites, then with two sites. Open each site and switch back through Sites. | Studio shows only owned sites, account and billing actions, and the portfolio and CV link when available. Site links use stable IDs. |
| First draft | Open [Create a site](http://localhost:3001/studio/sites/new) signed out, complete sign-in, and enter a page title. Double-submit or retry with the same request ID. Open the saved preview in the second account. | The one submission creates one private site and homepage. The original owner can edit and preview before choosing a public handle. The second account is denied. |
| Additional page | Open a site's **Create page** link, enter About, and submit. Retry with the same request ID, then create another page titled About. | The same request returns the same editor. The first page uses the available default slug. A second independent submission uses a different slug. |
| Claim and rename | Open **Public address** in the site settings. Try a reserved handle, then claim an available one. Publish and rename the handle. | The editor URL stays stable. The old public address redirects to the same released content at the new address. |
| Translation | Create About and Hakkında. In **Languages**, link About to Hakkında and publish. Remove the link from the draft and visit the released site again. | The default URL remains unprefixed. The published Turkish URL uses `/tr/about`, exposes the Turkish document language and reciprocal alternate links, and remains live until a new release. |
| Collections | Bind fixture listings to a Flow page, a Split Scroll page and a Gallery page. Publish and open each list and a released entry at desktop and phone widths. | Each list uses its intended layout and the same released detail URL. Article details use editorial presentation. Product and property details retain their projected summary and availability. |

The fixture-backed production build and Studio typecheck passed. A built-app HTTP run exercised the sign-in return destination, Studio home, first draft submission and replay, private editor, Turkish release route and language metadata, and the old handle redirect. Focused Vitest runs passed 64 unit tests and 27 PGlite tests.

Playwright was blocked at Chromium startup before desktop and mobile assertions. Hosted OAuth and migration deployment are **Not run**.
