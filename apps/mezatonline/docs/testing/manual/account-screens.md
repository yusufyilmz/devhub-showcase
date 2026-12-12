# Account screens

Use the local pilot setup in [development](../../development.md). Verify English and Turkish at 320 px and desktop widths.

1. Open the sign-in page from a lot. Tab through the email, password, visibility toggle, and submit controls. Confirm empty fields and rejected credentials show usable feedback, and the back link returns to the same lot and language.
2. With Google configured, start sign-in from the same lot. Confirm successful sign-in returns there and an interrupted callback shows a localized alert.
3. Sign in with a pilot account. Update the profile and activity visibility settings, save, and reload. Confirm the saved values appear.
4. Submit a seller application. Confirm the summary shows the status, seller name, type, city, and registered name for a business. Check that the seller listings link appears for a verified application.

## Shared controls

Open [English auctions](http://127.0.0.1:3100/en/auctions) and [Turkish auctions](http://127.0.0.1:3100/tr/auctions) at mobile and desktop widths with local pilot data.

1. Choose a category with the keyboard, apply the filter and reload. Check the selection persists. Clear the category and confirm that all categories return.
2. Open the header menus and mobile search panel. Check that Escape returns focus to the trigger and the panel stays inside the viewport.
3. Filter to an empty result and check that the localized title and description fit. With a pilot account, open the account menu and verify that sign-out submits once.

Chromium passed category selection and clearing, language switching, mobile search and Escape focus return on December 12, 2026. Manual pilot sign-out and authenticated review were not run.
