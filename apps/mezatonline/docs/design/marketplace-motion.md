# Marketplace motion vocabulary (MT-082)

**Status:** Shared presets introduced; full route and view migration, Playwright visual regression and device profiling remain outstanding. Existing cards, buttons, reveal effects and theme preferences are not replaced wholesale.

## Priorities

- Animations provide _feedback_, never proof of bids, orders, delivery or payment.
- Normal durations are 150–350 ms. Favor opacity and transforms; do not animate layout-critical width/height for primary bidding controls.
- Motion stays subordinate to photography, typography and visible status text. Animated cards are opt-in; don't stagger large result lists indefinitely.
- Preserve contrast, keyboard focus indicators, active states, Light/Dark/System themes and all palettes.

## Opt-in implementation

The typed presets live in `packages/ui_old/src/lib/motion.ts` as shared UI implementation. App components can use Framer Motion through the app's dependency. Follow the existing duration and reduced-motion behavior when integrating marketplace effects.

Call Framer Motion's `useReducedMotion()` in a client component. Render readable content immediately with no displacement, scale or staggering when reduced motion is enabled. Keep critical server-rendered actions visible before hydration.

**Do not trigger an acknowledgement pulse from a countdown reaching zero.** A successful server acknowledgement is needed for a bid, and a committed settlement event is needed for a completed auction. Reconnects and event replays require event-ID deduplication in the domain/view layer; the presets are decorative and have no authority.

## Verification and rollout

1. Run `pnpm --filter @shared/ui test` for the shared presets, plus the [marketplace checks](../testing.md) for affected views.
2. Integrate opt-in presets only after MT-080 tokens and MT-081 interactive surfaces are stable.
3. Verify mobile 360px/768px, desktop 1280px, two color schemes and reduced-motion. Test focus visibility and content after disabling JS.
4. Capture before/after screenshots and measure mid-range mobile frame rate, layout shift and test stability.
5. Do not close MT-082 solely for presets and documentation; acceptance includes whole-UI usage and reproducible visual evidence.
