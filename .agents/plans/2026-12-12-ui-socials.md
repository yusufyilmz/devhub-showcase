# Socials

Run the [master UI audit](../../docs/designs/ui-token-effect-audit.md) under [UIV2-031](https://app.notion.com/p/43131f7bdb56812596ffe216277bd0d7) (design) and [UIV2-032](https://app.notion.com/p/43131f7bdb5681fa99f7e4d9cf53bf3b) (React). Both tasks are In review. Keep approved static scopes. Cover belongs to Layout.

## December 12 checkpoint

The live [Socials page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20898) has six product sets with 36 variants and three standalone components. The three [interaction specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2760-12614) are separate. Eight of nine product IDs have local templates in [Socials](../../packages/ui/src/socials). [NotificationPreferences](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3083-4101) has ten variants and no matching local template. Resolve its owner, reusable settings controls and public API before deciding whether it needs its own mapping.

## Verification order

1. Reuse ActivityItem, loading placeholders and the internal [ActivityPanel](../../packages/ui/src/socials/activity-panel) for Notifications and Messages. Audit a shared panel once, then inspect each consumer's overrides. Check one elevation owner, unread cues, disclosure, retry, empty, loading and error states.
2. Verify Comments, CommentItem, CommentComposer and reactions. Keep real drafts through failure, preserve focus and scroll, and leave read state, permissions and asynchronous outcomes with the host. Distinguish the existing Messages disclosure from the Chat conversation flow.
3. Replay [Notifications](http://localhost:6006/?path=/story/ui-socials-notifications--interaction) and the message panel at narrow and wide sizes with keyboard, touch and reduced motion. Check the 150ms disclosure, 200ms entrance for new activity and loading-only pulse against the approved design. Compare active text, contrast, overflow and accessible announcements with the static reference.

## Execution checklist

- [x] **P1.1** Recount the December 12 product IDs, eight local matches and three excluded review sets.
- [ ] **P1.2** Resolve LoginScreen, outstanding foundation mappings and appearance evidence with the listed owners.
- [ ] **P1.2** Resolve NotificationPreferences and check library reuse before any new component or mapping.
- [ ] **P2.1** Run the master audit on shared parts, then comments, notifications and messages in context.
- [ ] **P3.1** Verify local properties and eligible remote associations separately. Record screenshots, exceptions and browser results on the existing tasks.
