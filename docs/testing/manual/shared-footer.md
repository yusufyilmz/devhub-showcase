# Shared public footer

The homepage, published portfolios, and PageForge sites use the same footer. The platform homepage supplies its own link groups and localized text. Portfolio footer changes follow the draft and publish workflow. PageForge uses the footer text and navigation from Site settings.

| Step | Page | Action | Expected result |
| --- | --- | --- | --- |
| 1 | [Homepage](http://localhost:3001/) and [Turkish homepage](http://localhost:3001/tr) | Scroll to the footer at 1440, 768 and 375 px in light, dark and an alternate accent. Tab through the links. | Link groups, brand and copyright fit the width. The keyboard focus is visible. Turkish section links stay on the Turkish homepage. |
| 2 | [Portfolio](http://localhost:3001/yusufyilmz) | Inspect the footer at the same widths. Test the brand link and external links. | The footer displays the portfolio owner’s name, footer text and links. The MyDevStudio attribution sits in its own area. |
| 3 | Disposable portfolio owner’s editor | Open **Layout**, edit **Footer text**, add a link, and save the draft. Reload the editor and use Preview. Publish to the test portfolio when ready. | The draft retains the text and link. The public portfolio displays them after publishing. The CV is unaffected. |
| 4 | Disposable PageForge site | Open **Site settings**, enter footer text, and save. Preview a page and publish the site. | Preview and published pages share the saved text and site links. |

Return to the [manual testing index](index.md).
