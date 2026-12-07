# MyDevStudio · Figma lead-design handoff

**Current design and technical review owner:** Claude Sonnet (user handoff, 2026-12-06). Earlier GPT Work, Sonnet and Opus boards remain references. **File:** `KAr3jKpPrQdfRX4tJ2lR1O`. A board listed here is a design candidate; it is not user approval, code parity or runtime verification.

## Current execution evidence

- [Current Figma final review queue](2026-12-07-figma-final-review-plan.md)
- [Historical program ownership and preferred candidates](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-templates-create-program.md#current-figma-evidence)
- [Template page sets and source dependencies](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-template-experience.md#current-figma-evidence)
- [Create and onboarding](2026-12-05-figma-create-onboarding.md#current-figma-evidence)
- [Editor and publishing](2026-12-05-figma-editor-experience.md#current-figma-evidence)
- [App states and privacy](2026-12-05-figma-app-pages-remaining.md#current-figma-evidence)

## Preferred candidates

Design status "candidate" means screenshots were checked for the changed boards only. Technical status is partial everywhere. Nothing is user-approved except comments the user made in chat on the Create redesign. P1, P2 and P6 final selection (section 14) has not been done.

| Family | Preferred nodes | Source to check | Remaining |
| --- | --- | --- | --- |
| Template library, details, preview, add, saved | 553:38609 / 553:42790, 553:43974 / 553:44785, 554:682 / 554:964, 554:1772 / 554:2903, 554:3726 / 554:4590 | `studio/sites/templates/page.tsx, services/pageforge/templates.ts` | Search, filter and scroll behaviour; public sample route |
| Flagship templates | 539:525, 539:904, 539:1367, 540:525, 540:898, 540:1073 | `templates.ts, block-templates.ts, schemas/page/pageforge.ts` | Section mapping; registry entries for Fieldnotes, Wild Grove, Mellow, Tallyboard |
| create, template, make-it-yours, layout, sections | 545:16994 / 546:17049, 549:19743 / 549:21651, 549:22645 / 549:23004, 552:17253 / 552:17670 | `views/pageforge/create-page-form.tsx, app/studio/sites/actions.ts` | Handle-free template and AI creation |
| create-apps | 548:17094 / 548:17410 | `app/studio/sites/[siteId]/apps/page.tsx` | Route was a placeholder at last inspection |
| handle and release | 552:18081 / 552:18369, 583:24141 / 583:24225, 555:18371 / 555:18642 | `actions.ts, repositories/pageforge/drafts.ts` | Snapshot and visibility model check |
| editor | 555:17571; phone 564:18334, 564:18497, 564:18660, 583:23950 | `studio editor views` | Panel state and focus |
| settings, domains, translations, collections, import, assistant, homepage-choice | 555:18909, 555:19603, 555:21879, 555:22087, 555:22397, 555:22929, 555:20937 | `views/pageforge/assistant.tsx and studio routes` | Source review per screen |
| portfolio-editor, cv-editor | 555:20009, 583:23110, 583:23394, 583:23672; 555:20669 / 555:20803 | `portfolio and CV studio views` | Source review |
| 21 app screens | existing concept B boards plus states 555:23047, 583:24426, 583:24528, 583:24628, 583:24724, 583:24794, 583:24864 | `app page routes` | Per-screen acceptance, runtime access |

## Final pick, 64 screens (2026-12-06)

Design selection by Claude, not user approval. P1 and P2 marketing and site rows were partly compared side by side; stated preferences were followed. The P2 boards still use the older placeholder artwork; the new Templates boards supersede that look.

| Screen | Node (1440 / 375) | Basis |
| --- | --- | --- |
| P1 home | 478:10146 / 478:10235 | Sonnet revised (stated preference) |
| P1 home-tr | 494:11369 / 494:11644 | GPT, clearer messaging (compared) |
| P1 examples | 494:10410 / 494:10655 | GPT (stated preference, compared) |
| P1 login | 534:16945 / 534:17003 | Opus review of GPT (stated preference) |
| P1 private | 534:17065 / 534:17098 | Opus review of GPT |
| P2 site-home | 469:8012 / 469:8156 | Opus review: keeps site voice |
| P2 about | 469:8300 / 469:8391 | Opus review: keeps site voice |
| P2 about-tr | 469:8483 / 469:8574 | Opus review: keeps site voice |
| P2 menu | 469:8788 / 469:8883 | Opus review: keeps site voice |
| P2 product | 469:8982 / 469:9048 | Opus review: keeps site voice |
| P2 collection | 469:9114 / 469:9234 | Opus review: keeps site voice |
| P2 collection-item | 469:9354 / 469:9427 | Opus review: keeps site voice |
| P2 portfolio | 469:9500 / 469:9641 | Opus review: keeps site voice |
| P2 blog-home | 469:9782 / 469:9954 | Opus review: keeps site voice |
| P2 services-home | 469:10540 / 469:10652 | Opus review: keeps site voice |
| P2 cv | 469:10765 / 469:10797 | Opus review: keeps site voice |
| P2 pricing | 494:15398 / 494:15458 | GPT (stated preference) |
| P2 ecommerce-home | 498:15864 / 498:16063 | GPT (stated preference) |
| P2 visitor-chat | 432:5013 / 432:5070 | only version |
| P3 studio | 460:5726 / 460:5906 | concept B |
| P3 sites | 463:5722 / 463:5861 | concept B |
| P3 site-studio | 463:5996 / 463:6185 | concept B |
| P3 create | 545:16994 / 546:17049 | Lead |
| P3 create-apps | 548:17094 / 548:17410 | Lead |
| P3 template | 549:19743 / 549:21651 | Lead |
| P3 layout | 549:22645 / 549:23004 | Lead |
| P3 sections | 552:17253 / 552:17670 | Lead |
| P3 handle | 552:18081 / 552:18369 | Lead |
| P4 editor | 555:17571; phone 564:18334, 564:18497, 564:18660 | Lead |
| P4 preview | 463:6570 / 463:6654 | concept B |
| P4 visibility | 463:6738 / 463:6808 | concept B |
| P4 release | 583:24141 / 583:24225 | Lead |
| P4 settings | 555:18909 / 555:19273 | Lead |
| P4 translations | 555:21879 / 555:21983 | Lead |
| P4 domains | 555:19603 / 555:19703 | Lead |
| P4 collections | 555:22087 / 555:22242 | Lead |
| P4 template-library | 553:38609 / 553:42790 | Lead |
| P4 import | 555:22397 / 555:22663 | Lead |
| P4 pageforge-ai | 555:22929 / 555:22988 | Lead |
| P4 portfolio-editor | 555:20009; phone 583:23110, 583:23394, 583:23672 | Lead |
| P4 cv-editor | 555:20669 / 555:20803 | Lead |
| P4 homepage-choice | 555:20937 / 555:21409 | Lead |
| P5 site-app-library | 464:5826 / 464:6005 | concept B |
| P5 site-app-settings | 464:6184 / 464:6233 | concept B |
| P5 site-tasks | 464:6276 / 464:6364 | concept B |
| P5 site-tasks-week | 464:6448 / 464:6512 | concept B |
| P5 site-fitness | 464:6576 / 464:6659 | concept B |
| P5 site-fitness-week | 464:6740 / 464:6803 | concept B |
| P5 site-workout | 464:6866 / 464:6957 | concept B |
| P5 site-meal | 464:7046 / 464:7111 | concept B |
| P5 site-reminders | 464:7176 / 464:7235 | concept B |
| P5 site-fitness-demo | 464:7294 / 464:7337 | concept B |
| P5 site-calendar | 464:7380 / 464:7447 | concept B |
| P5 site-calendar-draft | 464:7514 / 464:7616 | concept B |
| P5 site-calendar-visitor | 464:7712 / 464:7775 | concept B |
| P5 site-calendar-review | 464:7838 / 464:7899 | concept B |
| P5 site-calendar-published | 464:7960 / 464:8023 | concept B |
| P5 site-app-draft | 464:8086 / 464:8137 | concept B |
| P5 site-boards | 464:8188 / 464:8264 | concept B |
| P5 site-board | 464:8340 / 464:8392 | concept B |
| P5 site-access | 464:8444 / 464:8479 | concept B |
| P5 site-assistant | 464:8514 / 464:8586 | concept B |
| P5 site-jobs | 464:8658 / 464:8714 | concept B |
| P6 billing | 436:6091 / 436:6149 | only version, still plain |

## Later additions (2026-12-06)

- Board and calendar components on Sections: card `604:6935`, list `604:6967`, comments `604:7002`, calendar connection `604:7033`, task dialog `604:7079`, week `604:7080`.
- Specimens 320 / 390 / 768 / Turkish for Create start, Make it yours, editor Edit and publish review, e.g. `604:25750`, `604:29284`. Turkish copy needs a native review; sample values stay English.
- 35 template form boxes are now Input or Textarea instances. 11 prototype links added on the create to publish path.
- `Card` master and `cards/card/styles.ts` elevated shadow are now `shadow-lg`.
- Open: Map section master (public Storybook map story did not load), template hero, menu, product, bento and pricing mapping, keyboard and runtime testing.

## Engineering checks

The next engineering checks are versioned starter page sets and renderer mapping, handle-free draft creation with stable retry identity, preview derived from an authorized page subset, and explicit release snapshots. Keep public sample browsing separate from authenticated saved templates and drafts.
