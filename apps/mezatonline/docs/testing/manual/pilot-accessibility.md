# Pilot accessibility and layout

From the workspace root, start the seeded Mezatonline stack and follow [local development](../../development.md) to configure `apps/mezatonline/.env.local`.

```sh
pnpm mezatonline:db:start
pnpm turbo build --filter=mezatonline
pnpm --filter mezatonline exec playwright install chromium
```

Set `MEZATONLINE_TEST_SUPABASE_ADMIN_KEY` in your shell using the local credentials shown by `pnpm mezatonline:db:status`. Keep the key out of shared logs and public environment variables.

```sh
pnpm --filter mezatonline test:e2e
pnpm --filter mezatonline test:visual
```

Playwright starts the production build on port 3100 and uses the local Supabase API on port 55321. Both suites check English and Turkish pages. The visual projects run at 320 px, 768 px and 1280 px in both light and dark mode. Every captured route checks horizontal overflow and the active color scheme. The home carousel and auction and sign-in screens also check keyboard access. The [cross-page sign-off](visual-sign-off.md) adds contrast, CLS, console and homepage hero checks on top of these captures.

| Pages | Journey coverage | Screenshots |
| --- | --- | --- |
| Marketplace home | Keyboard and touch carousel navigation, slide focus, and links to parent categories | Both locales |
| Auction and sign-in | Seeded clock and synthetic auction IDs, keyboard dialogs, bidding, Buy Now, closing and retry | Both locales |
| Catalog and listing policy | Public route smoke checks, search and filters | Both locales |
| Profile and seller application | Signed-in route smoke checks and anonymous profile redirect | Both locales |
| Seller drafts | Verified seller smoke checks, draft editing, private photos and denial for unverified sellers | Both locales |
| Staff seller and item review | Moderator route smoke checks, item review and denial for buyers | Both locales |

Screenshots use the seeded pilot lot and deterministic seller fixture. Time and countdown values are masked in the route captures. The palette test uses the theme chooser to exercise all six palettes in each viewport and color scheme and checks that the choice survives reload.

The auth callback is exercised by the invite fixture. The item image endpoint is exercised by the seller photo journey. The local browser checks save diagnostics under `apps/mezatonline/test-results/`. From the app directory, open a trace with `pnpm exec playwright show-trace path/to/trace.zip`.

For manual review, use Tab on the auction and sign-in pages and confirm the first focused control is the localized skip link. Press Enter and confirm focus moves to the main content. Check both languages and review the screenshots for clipped text or controls. The automated checks cover these specific criteria. A full accessibility audit also needs contrast, assistive technology, and interaction testing across the pilot flows.
