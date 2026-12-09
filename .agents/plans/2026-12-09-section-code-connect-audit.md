# Section Library Code Connect audit

December 9, 2026

The [implementation board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568147ac65000c8e7cf986) has 15 tasks. Services was checked first, as the [epic](https://app.notion.com/p/43131f7bdb56816fadf0f7e45a0bff72) specifies. The table follows the board order and uses the groups visible on the current Figma pages.

## Existing UI and section mappings

- Both strict parsers passed for 190 distinct React targets, including 58 section templates. All 312 named snippet imports resolved. DraftPagePicker now resolves through `@shared/ui/customizers`, and DropdownMenu emits its visible authored shortcut.
- In the 79 live section groups, 47 contain at least one local template. Those groups account for 56 templates. Figma returned snippets from the matching source for 33 of those 56 targets. The other 23 readbacks were blocked by the Figma request limit.
- Heading, Rich Text, Pricing, and Plans received local snippet fixes. Services already had live snippets for all ten static variants. Its separate editorial set still needs matched React proof, and Figma reported that the unmapped selection could not be connected with the current access.
- The 32 groups without a matching template still need an approved React match or implementation. The checked-in ready rows do not clear any of the unmatched section scopes for mapping. For groups with existing templates, representation of additional layouts and interactive states remains scoped to the ready record.
- Both authenticated CLI dry-runs stopped because the Figma access token was unavailable. The repairs have passed local verification and are pending publication. A live source match confirms an existing mapping.

## Ordered tasks and component families

| Family | Existing local templates and live source readback | Remaining work |
| --- | --- | --- |
| **[03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb)** | | |
| [Heading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1481) | [HeadingSection](../../code-connect/templates/sections/heading-section/HeadingSection.figma.ts) (3 live) | Local repair checks left alignment. |
| [Rich Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1484) | [TextSection](../../code-connect/templates/sections/text-section/TextSection.figma.ts) (6 live) | Local repair uses authored body and closing text. Pull quote layout parity remains open. |
| [Accordion Section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4946) | [AccordionSection](../../code-connect/templates/sections/accordion-section/AccordionSection.figma.ts) (9 live) | Expanded or selected states lack a verified React snippet contract. |
| [Tabbed Section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4948) | [TabsSection](../../code-connect/templates/sections/tabs-section/TabsSection.figma.ts) (9 live) | Expanded or selected states lack a verified React snippet contract. |
| [Custom Content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4947) | [CustomSection](../../code-connect/templates/sections/custom-section/CustomSection.figma.ts) (6 live) | |
| **[03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8)** | | |
| [Services](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-846) | [ServicesSection](../../code-connect/templates/sections/services-section/ServicesSection.figma.ts) (10 live) | Editorial layouts and prototype parity remain open. |
| [Features](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4951) | [FeaturesSection](../../code-connect/templates/sections/features-section/FeaturesSection.figma.ts) (6 live) | |
| [Pricing & Plans](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-847) | [PricingSection](../../code-connect/templates/sections/pricing-section/PricingSection.figma.ts) (4 live), [PlansSection](../../code-connect/templates/sections/plans-section/PlansSection.figma.ts) (6 live) | Local repair reads the renamed tier instances. Local repair distinguishes workshop cards and comparison table. [Pricing / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-9650) needs an approved React match. |
| **[03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02)** | | |
| [Hero](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-848) | [HeroSection](../../code-connect/templates/sections/hero-section/HeroSection.figma.ts) (6 live), [AboutHeroSection](../../code-connect/templates/sections/about-hero-section/AboutHeroSection.figma.ts) (3 live) | |
| [About](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-849) | [AboutSection](../../code-connect/templates/sections/about-section/AboutSection.figma.ts) (6 live), [AboutMeSection](../../code-connect/templates/sections/about-me-section/AboutMeSection.figma.ts) (3 live) | |
| [Profile](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1482) | [ProfileSection](../../code-connect/templates/sections/profile-section/ProfileSection.figma.ts) (3 live) | |
| [Team](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1483) | [TeamSection](../../code-connect/templates/sections/team-section/TeamSection.figma.ts) (3 live) | |
| [Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1917) | [SummarySection](../../code-connect/templates/sections/summary-section/SummarySection.figma.ts) (3 live) | |
| **[03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00)** | | |
| [Projects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-850) | [ProjectsSectionPresentation](../../code-connect/templates/sections/projects-section/ProjectsSectionPresentation.figma.ts) (3 live), [ProjectsSection](../../code-connect/templates/sections/project-section/PortfolioProjectsSection.figma.ts) (6 live) | [Projects / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-6423) needs an approved React match. |
| [Case Study](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2947) | Pending | [Case Study](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-5717) needs an approved React match. |
| [Experience](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-851) | [WorkExperienceSection](../../code-connect/templates/sections/work-experience-section/WorkExperienceSection.figma.ts) (3 live), [ExperienceSection](../../code-connect/templates/sections/experience-section/ExperienceSection.figma.ts) (6 live) | |
| [Education](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-852) | [StudiesSection](../../code-connect/templates/sections/studies-section/StudiesSection.figma.ts) (3 live), [EducationsSection](../../code-connect/templates/sections/education-section/EducationsSection.figma.ts) (3 live) | |
| [Skills & Expertise](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-853) | [TechnicalSkillsSection](../../code-connect/templates/sections/technical-skills-section/TechnicalSkillsSection.figma.ts) (3 live), [SkillSection](../../code-connect/templates/sections/skills-section/SkillSection.figma.ts) (3 live) | [Skills renderers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1376-2295) needs an approved React match. |
| [Languages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1911) | [ConfiguredSection](../../code-connect/templates/sections/studio/LanguagesSection.figma.ts) (3 live) | |
| [Downloads](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1912) | [CVSection](../../code-connect/templates/sections/cv-section/CVSection.figma.ts) (3 live) | |
| [Timeline](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4431) | [TimelineSection](../../code-connect/templates/sections/timeline-section/TimelineSection.figma.ts) (6 live) | |
| [Project facts · Case study](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2247-3284) | Pending | Confirm the exact ready scope, React implementation and public export. |
| **[03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb)** | | |
| [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2940) | [ShowcaseSection](../../code-connect/templates/sections/showcase-section/ShowcaseSection.figma.ts) (3 live) | |
| [Gallery](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2942) | [GalleryGridSection](../../code-connect/templates/sections/gallery-grid-section/GalleryGridSection.figma.ts) (6 live) | |
| [Video](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-854) | [YouTubeSection](../../code-connect/templates/sections/youtube-section/YouTubeSection.figma.ts) (3 live), [VideoSection](../../code-connect/templates/sections/video-section/VideoSection.figma.ts) (3 live) | |
| [Social Feed](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-855) | [PinterestSection](../../code-connect/templates/sections/pinterest-section/PinterestSection.figma.ts) (3 live), [InstagramSection](../../code-connect/templates/sections/instagram-section/InstagramSection.figma.ts) (readback pending) | |
| [Posts Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2951) | [PostsGridSection](../../code-connect/templates/sections/posts-grid-section/PostsGridSection.figma.ts) (3 live) | |
| [Article Content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2948) | Pending | [Article Content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-5852) needs an approved React match. |
| [Article intro · Reading layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2233-2102) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Blog Post](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2293-843) | Pending | Legacy Blog Page has a different master. Check the current Blog Post before connecting. |
| **[03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302)** | | |
| [Contact Information](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3503) | [ContactInfoSection](../../code-connect/templates/sections/contact-info-section/ContactInfoSection.figma.ts) (readback pending) | [Contact Info / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-9289) needs an approved React match. |
| [Contact Form](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3508) | [ContactFormSection](../../code-connect/templates/sections/contact-form-section/ContactFormSection.figma.ts) (readback pending) | |
| [CTA](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3501) | [CTASection](../../code-connect/templates/sections/cta-section/CTASection.figma.ts) (readback pending) | |
| [Newsletter](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3509) | [NewsletterSection](../../code-connect/templates/sections/newsletter-section/NewsletterSection.figma.ts) (readback pending) | |
| [Social Links](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4430) | [SocialLinksSection](../../code-connect/templates/sections/social-links-section/SocialLinksSection.figma.ts) (readback pending) | |
| [Announcement](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5721) | Pending | [Announcement Ticker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1018-6108) needs an approved React match. |
| **[03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5)** | | |
| [Programs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2013-879) | Pending | [Programs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2013-1385) needs an approved React match. |
| [Research & Teaching](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2012-987) | Pending | [Research and teaching](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2012-1091) needs an approved React match. |
| **[03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac)** | | |
| [FAQ](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4428) | [FAQSection](../../code-connect/templates/sections/faq-section/FAQSection.figma.ts) (readback pending) | |
| [How To](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4429) | [HowToSection](../../code-connect/templates/sections/how-to-section/HowToSection.figma.ts) (readback pending) | |
| [Quickstart](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1487) | [QuickstartSection](../../code-connect/templates/sections/quickstart-section/QuickstartSection.figma.ts) (readback pending) | |
| [Legal Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1485) | [LegalTextSection](../../code-connect/templates/sections/legal-text-section/LegalTextSection.figma.ts) (readback pending) | |
| [Table of Contents](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1486) | [TableOfContentsSection](../../code-connect/templates/sections/table-of-contents-section/TableOfContentsSection.figma.ts) (readback pending) | |
| **[03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88)** | | |
| [Dashboard Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4425) | [DashboardSection](../../code-connect/templates/sections/dashboard-section/DashboardSection.figma.ts) (readback pending) | |
| [Calendar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-856) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Task Planner](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-857) | Pending | [Daily Tasks](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-3910), [Weekly Planner](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-3989) need an approved React match. |
| [Board Collection](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5684) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Kanban Board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-858) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Reminders](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5928) | Pending | [Reminders](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4405) needs an approved React match. |
| [Notifications](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2361-1355) | Pending | Additional live group. Confirm scope under this task. |
| **[03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176)** | | |
| [Product Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3502) | [ShopItemsSection](../../code-connect/templates/sections/shop-items-section/ShopItemsSection.figma.ts) (readback pending) | |
| [Product Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5719) | Pending | [Product Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1018-5826) needs an approved React match. |
| [Collection Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5720) | Pending | [Collection Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1018-6017) needs an approved React match. |
| [Menu](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3507) | [MenuSection](../../code-connect/templates/sections/menu-section/MenuSection.figma.ts) (readback pending) | |
| [Property Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4423) | [PropertySection](../../code-connect/templates/sections/property-section/PropertySection.figma.ts) (readback pending) | |
| [Cart & Checkout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1993-909) | Pending | [Bag & Checkout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1993-946) needs an approved React match. |
| [Order Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2057-1003) | Pending | Confirm the exact ready scope, React implementation and public export. |
| **[03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee)** | | |
| [Event Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5686) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Event Schedule](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5722) | Pending | [Schedule](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1018-6127) needs an approved React match. |
| [Booking Link](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3505) | [CalendarLinkSection](../../code-connect/templates/sections/calendar-link-section/CalendarLinkSection.figma.ts) (readback pending) | |
| [Event Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2346-1095) | Pending | Additional live group. Confirm scope under this task. |
| **[03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f)** | | |
| [Testimonials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2040-102497) | [TestimonialsSection](../../code-connect/templates/sections/testimonials-section/TestimonialsSection.figma.ts) (readback pending) | |
| [Reviews](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1910) | [ReviewSection](../../code-connect/templates/sections/review-section/ReviewSection.figma.ts) (readback pending) | |
| [Referrals](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1909) | [ReferralSection](../../code-connect/templates/sections/referral-section/ReferralSection.figma.ts) (readback pending) | |
| [Clients](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2941) | [ClientsSection](../../code-connect/templates/sections/clients-section/ClientsSection.figma.ts) (readback pending) | |
| [Credentials & Recognition](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2946) | [AwardsSection](../../code-connect/templates/sections/awards-section/AwardsSection.figma.ts) (readback pending) | |
| [Stats](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4949) | [StatsSection](../../code-connect/templates/sections/stats-section/StatsSection.figma.ts) (readback pending) | |
| **[03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103)** | | |
| [Fitness Metrics](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5923) | Pending | [Fitness Metrics](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4068) needs an approved React match. |
| [Fitness Agenda](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5925) | Pending | [Fitness Agenda](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4129) needs an approved React match. |
| [Fitness Week](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5927) | Pending | [Fitness Week](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4183) needs an approved React match. |
| [Workout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5926) | Pending | [Workout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4254) needs an approved React match. |
| [Meal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5924) | Pending | [Meal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4352) needs an approved React match. |
| **[03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc)** | | |
| [Job Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-859) | [CareersSection](../../code-connect/templates/sections/careers-section/CareersSection.figma.ts) (readback pending) | [Public Job Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4515) needs an approved React match. |
| [Job Tracker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5953) | Pending | [Job Tracker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4452) needs an approved React match. |
| [Role overview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2234-1051) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Job Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2354-5906) | Pending | Additional live group. Confirm scope under this task. |
| **[03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae)** | | |
| [Assistant Conversation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-6391) | Pending | Confirm the exact ready scope, React implementation and public export. |
| [Chat Welcome](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1457) | Pending | [Chat Welcome](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1672) needs an approved React match. |
| [AI Prompt Starter](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1459) | Pending | [AI Prompt Starter](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1673) needs an approved React match. |

The remaining two section templates target [SectionFrame](../../code-connect/templates/sections/section/SectionFrame.figma.ts) and the [legacy Blog Page](../../code-connect/templates/sections/blog-page-section/BlogPageSection.figma.ts). Their targets did not appear under the 79 listed family groups.

## Local validation

- Both strict local parses, source and export audit, dropdown shortcut checks, and generated section snippet checks passed.
- Focused Vitest passed four tests across Services and ThemeCustomizer. UI typecheck, package export checks, catalog generation and catalog consistency passed.
