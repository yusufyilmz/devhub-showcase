# PageForge section migration map

Source: yusufyilmz/pageforge-ai at 82ee192f7b9125bf42b899fb3e356c2be4983eb2, src/components/sections. All 42 *Section.tsx families are registered below. The native library also retains Custom, Services, YouTube, Instagram and Pinterest sections. This is a conversion to MyDevStudio data, themes and accessible primitives, not a copy of the Once UI runtime or a promise of pixel-identical animation.

Each folder has a renderer, a matching editor and index.tsx. Shared presenters implement the data-driven views; folders remain independently importable and discoverable. The registry is explicit and checked against the schema.

| PageForge source | Package folder | Presentation |
| --- | --- | --- |
| AboutHeroSection.tsx | [src/about-hero-section](../../packages/ui_old/src/sections/introduction-and-identity/hero/about-hero-section) | hero |
| AboutSection.tsx | [src/about-section](../../packages/ui_old/src/sections/introduction-and-identity/about/about-section) | about |
| AccordionSection.tsx | [src/accordion-section](../../packages/ui_old/src/sections/structure-and-composition/accordion-section) | accordion |
| AwardsSection.tsx | [src/awards-section](../../packages/ui_old/src/sections/trust-and-social-proof/credentials-and-recognition) | awards |
| BlogPageSection.tsx | [src/blog-page-section](../../packages/ui_old/src/sections/media-and-editorial/blog-post) | posts |
| CTASection.tsx | [src/cta-section](../../packages/ui_old/src/sections/contact-and-conversion/cta) | cards |
| CalendarLinkSection.tsx | [src/calendar-link-section](../../packages/ui_old/src/sections/events-and-booking/booking-link) | links |
| CareersSection.tsx | [src/careers-section](../../packages/ui_old/src/sections/jobs-and-career/job-listings/careers-section) | careers |
| ClientsSection.tsx | [src/clients-section](../../packages/ui_old/src/sections/trust-and-social-proof/clients) | clients |
| ContactFormSection.tsx | [src/contact-form-section](../../packages/ui_old/src/sections/contact-and-conversion/contact-form) | contact |
| ContactInfoSection.tsx | [src/contact-info-section](../../packages/ui_old/src/sections/contact-and-conversion/contact-information) | links |
| FAQSection.tsx | [src/faq-section](../../packages/ui_old/src/sections/help-and-reference/faq) | accordion |
| FeaturesSection.tsx | [src/features-section](../../packages/ui_old/src/sections/services-and-pricing/features) | cards |
| GalleryGridSection.tsx | [src/gallery-grid-section](../../packages/ui_old/src/sections/media-and-editorial/gallery) | gallery |
| HeadingSection.tsx | [src/heading-section](../../packages/ui_old/src/sections/structure-and-composition/heading) | heading |
| HeroSection.tsx | [src/hero-section](../../packages/ui_old/src/sections/introduction-and-identity/hero/hero-section) | hero |
| HowToSection.tsx | [src/how-to-section](../../packages/ui_old/src/sections/help-and-reference/how-to) | steps |
| LegalTextSection.tsx | [src/legal-text-section](../../packages/ui_old/src/sections/help-and-reference/legal-text) | text |
| MapSection.tsx | [src/map-section](../../packages/ui_old/src/sections/map-section) | map |
| MenuSection.tsx | [src/menu-section](../../packages/ui_old/src/sections/commerce-and-catalogs/menu) | menu |
| NewsletterSection.tsx | [src/newsletter-section](../../packages/ui_old/src/sections/contact-and-conversion/newsletter) | newsletter |
| PlansSection.tsx | [src/plans-section](../../packages/ui_old/src/sections/services-and-pricing/pricing-and-plans/plans-section) | pricing |
| PostsGridSection.tsx | [src/posts-grid-section](../../packages/ui_old/src/sections/media-and-editorial/posts-grid) | posts |
| PricingSection.tsx | [src/pricing-section](../../packages/ui_old/src/sections/services-and-pricing/pricing-and-plans/pricing-section) | pricing |
| ProfileSection.tsx | [src/profile-section](../../packages/ui_old/src/sections/introduction-and-identity/profile) | profile |
| ProjectsSection.tsx | [src/projects-section](../../packages/ui_old/src/sections/portfolio-and-resume/projects/projects-section) | projects |
| PropertySection.tsx | [src/property-section](../../packages/ui_old/src/sections/commerce-and-catalogs/property-listings) | property |
| QuickstartSection.tsx | [src/quickstart-section](../../packages/ui_old/src/sections/help-and-reference/quickstart) | steps |
| ShopItemsSection.tsx | [src/shop-items-section](../../packages/ui_old/src/sections/commerce-and-catalogs/product-grid) | shop |
| ShowcaseSection.tsx | [src/showcase-section](../../packages/ui_old/src/sections/media-and-editorial/showcase) | gallery |
| SocialLinksSection.tsx | [src/social-links-section](../../packages/ui_old/src/sections/contact-and-conversion/social-links) | links |
| StatsSection.tsx | [src/stats-section](../../packages/ui_old/src/sections/trust-and-social-proof/stats) | statistics |
| StudiesSection.tsx | [src/studies-section](../../packages/ui_old/src/sections/portfolio-and-resume/education/studies-section) | timeline |
| TableOfContentsSection.tsx | [src/table-of-contents-section](../../packages/ui_old/src/sections/help-and-reference/table-of-contents) | toc |
| TabsSection.tsx | [src/tabs-section](../../packages/ui_old/src/sections/structure-and-composition/tabbed-section) | tabs |
| TeamSection.tsx | [src/team-section](../../packages/ui_old/src/sections/introduction-and-identity/team) | team |
| TechnicalSkillsSection.tsx | [src/technical-skills-section](../../packages/ui_old/src/sections/portfolio-and-resume/skills-and-expertise/technical-skills-section) | skills |
| TestimonialsSection.tsx | [src/testimonials-section](../../packages/ui_old/src/sections/trust-and-social-proof/testimonials) | quotes |
| TextSection.tsx | [src/text-section](../../packages/ui_old/src/sections/structure-and-composition/rich-text) | text |
| TimelineSection.tsx | [src/timeline-section](../../packages/ui_old/src/sections/portfolio-and-resume/timeline) | timeline |
| VideoSection.tsx | [src/video-section](../../packages/ui_old/src/sections/media-and-editorial/video/video-section) | video |
| WorkExperienceSection.tsx | [src/work-experience-section](../../packages/ui_old/src/sections/portfolio-and-resume/experience/work-experience-section) | timeline |

## Supporting files

Post, Posts and JsonBlogPage become helpers/aliases under blog-page-section; TableOfContents lives under table-of-contents-section; MasonryGridSectionlives under gallery-grid-section. Their behavior uses the same validated items and current page anchors. SCSS modules are replaced by the package stylesheet using MyDevStudio theme variables.

## Integration boundaries

- Contact forms open a visitor's email application with the entered subject/message. They do not claim to send mail. The PageForge source's placeholder endpoint handler and custom field schema are not imported.
- Newsletter sections link to an existing subscription page. No mailing list or delivery service is silently provisioned.
- Shop, pricing, plans, property and career actions link to the configured external page. Cart state, payments, bookings and third-party account integrations are outside this section package.
- Maps use latitude/longitude and load an OpenStreetMap iframe only after visitor interaction, with a source link. No map API key is required.
- Video sections support YouTube and direct MP4/WebM/Ogg files, including optional WebVTT captions. Arbitrary iframe HTML is rejected; other providers remain external links.
- Blog sections render authored/imported post data. They do not import executable MDX, filesystem fetch paths, generated routes or pagination backends.
- Heading sections use h2 within the portfolio's existing h1 hierarchy. Table of contents uses current stable anchors rather than source title-derived IDs.
- Layout choices are adapted to supported list/cards/gallery/masonry/carousel/timeline/steps/accordion/tabs/text views. Unsupported visual options, scripts and endpoints are reported in the import review. Additional descriptive source fields become escaped plain text where possible.

Sources remain the user's own canonical profile records. Compatible sections can select public projects, experience, education, skills, languages or About. Bindings resolve independently of the built-in section's selection and never make private projects public.
