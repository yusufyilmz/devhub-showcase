# Auction guide

The marketplace shell mounts the guide above the footer. Its corner control expands in the document flow, clear of bids and checkout. Open it using the keyboard and confirm focus stays on the trigger. Dismiss a tip and confirm focus returns to the trigger. Repeat at 320 px, with reduced motion, and in Turkish.

As a guest, open the auction list and an individual lot. Confirm that the guide suggests browsing or checking bid increments and keeps member guidance private. Sign in, open a lot, and check that the guide links to saved auctions. From My Account and Seller Listings, verify that the suggestions link to profile settings and listing policy.

Dismiss a tip, reopen the guide, and reload to confirm the tip is absent for the rest of that UTC day. The guide shows up to three tips per day. Snoozing pauses tips for one hour. Mute and re-enable the guide across routes. The device stores only the preference, daily tip IDs, and snooze expiry.

The selection code derives the upcoming watch tip from a verified event supplied by a future notification integration. The current guide runs on route context. It never requests a notification or modifies an auction.

The disclosure and link pattern comes from DevHub Showcase's `FeatureGuide.tsx`. The selection and daily cap adapt `use-feature-tips.ts`. Both sources are in `packages/assistant/src/chat/components/agent-companion` at revision `b3af8f0f78d1ce22abf97742af53e00e130e7c60`. The shared [MIT notice](../../marketplace-layout.md#devhub-showcase-attribution) applies.
