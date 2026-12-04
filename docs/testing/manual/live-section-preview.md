# Live Section Preview

**Scope and status** — Shared section examples on home, in managed creation, in guided setup, and in the portfolio editor.

**Prerequisites** — Use the local Studio fixture server on port 3100 and disposable fixture accounts. See [shared setup](index.md#before-you-start). Use desktop and mobile widths and switch theme modes with Appearance controls.

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Home](http://localhost:3100/#section-library) | `/` | Switch the picker to **Timeline** and **FAQ**. Scroll the thumbnail list and filter for **Languages**. Search for **Gallery Grid**, open a tile in the preview, then select **YouTube**. | The scrollable selector shows thumbnails and updates one live section. The gallery lightbox opens and the YouTube provider stays disabled. | See the homepage browser checks. |
| 2 | [Managed portfolios](http://localhost:3100/studio/portfolios) | `/studio/portfolios` | As a fixture manager, open **Create a portfolio**, open the **FAQ** catalog card, then press Escape and reopen. Import a fictional JSON profile and click **Create private portfolio**. | Browsing leaves the form alone. Escape closes the dialog and restores focus. Creation preserves imported data and creates a private record. | Desktop and mobile creation, import, and focus return passed. |
| 3 | [Portfolio editor](http://localhost:3100/desktop-library-owner/edit) | `/desktop-library-owner/edit` | Open **Content / Custom sections → Browse section previews**. Open **Pricing**, select **Plan comparison**, and click **Add to portfolio**. Add a plan item, save, and reload. | The draft uses the selected layout and the saved portfolio displays the new plan in its comparison table. | Covered by the desktop and mobile section library browser test. |
| 4 | [Public portfolio](http://localhost:3100/library-designer) | `/library-designer` | Open **Load location map** and expand the FAQ. | The published portfolio allows its existing opt-in provider controls and disclosure behavior. | Engineer and Designer fixtures passed at desktop and mobile widths. |
| 5 | [Guided setup](http://localhost:3100/desktop-workflow-owner/edit) | `/desktop-workflow-owner/edit` | From **Languages**, choose **Browse and add sections**. Open **FAQ**, pick **Questions on the left**, and click **Add to portfolio**. Review and save when ready. | The wizard fits the viewport. The FAQ is opened for editing with the chosen layout. Browsing and adding only change the local draft. | Covered by the desktop and mobile guided setup browser test. |

## Block layouts

| Step | Clickable URL | Route path | Action | Expected result | Actual result |
| --- | --- | --- | --- | --- | --- |
| 1 | [Full-width Hero](http://127.0.0.1:6006/?path=/story/assistant-sections-hero-section--full-width-image) | `/?path=/story/assistant-sections-hero-section--full-width-image` | Inspect the Hero in Sand light on desktop and Sand dark at 320px. | The image fills the hero behind readable text and the CTA. | Passed in local Chrome at 320px dark and 1280px light. |
| 2 | [Centered FAQ](http://127.0.0.1:6006/?path=/story/assistant-sections-faq-section--centered-questions) | `/?path=/story/assistant-sections-faq-section--centered-questions` | Tab to the first question and press Enter. | The question opens below the centered heading. | Passed in local Chrome at 320px dark and 1280px light. |
| 3 | [Features Bento](http://127.0.0.1:6006/?path=/story/assistant-sections-features-section--bento-grid) | `/?path=/story/assistant-sections-features-section--bento-grid` | Inspect the desktop and 320px layouts. | The lead tile spans two columns on wide canvases and the tiles stack on mobile. | Passed in local Chrome at 320px dark and 1280px light. |
| 4 | [Portfolio editor](http://localhost:3100/desktop-library-owner/edit) | `/desktop-library-owner/edit` | In **Custom sections**, add a Hero and set **Block layout** to **Centered introduction**. Preview, save, and export a configuration-only template. | The preview updates and the exported template retains the layout. | Unit tests passed profile and template round trips. Browser save flow for layout changes not run. |

For the follow-up layouts, [About](http://127.0.0.1:6006/?path=/story/assistant-sections-about-section--editorial-profile), [Blog](http://127.0.0.1:6006/?path=/story/assistant-sections-blog-page-section--featured-story), [Careers](http://127.0.0.1:6006/?path=/story/assistant-sections-careers-section--open-roles), [Contact](http://127.0.0.1:6006/?path=/story/assistant-sections-contact-form-section--details-and-form), and [Pricing comparison](http://127.0.0.1:6006/?path=/story/assistant-sections-pricing-section--plan-comparison) were checked at 320px and 1280px in Chrome. The Careers disclosures opened with Enter. The pricing comparison scrolled within its table using the arrow keys. Contact preview fields stayed disabled.

Return to the [manual testing index](index.md).
