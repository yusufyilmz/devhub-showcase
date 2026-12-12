type SectionStory = {
  file: string;
  label: string;
  storyId: string;
  exportPrefix?: string;
};

type SectionFamily = {
  name: string;
  nodeId: string;
  stories?: readonly SectionStory[];
};

type SectionCategory = {
  name: string;
  nodeId: string;
  overview: string;
  families: readonly SectionFamily[];
};

// Direct family sections on the 15 live Figma category pages. Overview, notes
// and supporting art are excluded. Story links record coverage, not parity.
export const sectionLibrary: readonly SectionCategory[] = [
  {
    families: [
      {
        name: "Heading",
        nodeId: "1161:1481",
        stories: [
          {
            file: "sections/structure-and-composition/heading/HeadingSection.stories.tsx",
            label: "Heading",
            storyId: "ui-old-sections-heading-section--default",
          },
        ],
      },
      {
        name: "Rich Text",
        nodeId: "1161:1484",
        stories: [
          {
            file: "sections/structure-and-composition/rich-text/TextSection.stories.tsx",
            label: "Rich Text",
            storyId: "ui-old-sections-text-section--default",
          },
        ],
      },
      {
        name: "Accordion Section",
        nodeId: "1163:4946",
        stories: [
          {
            file: "sections/structure-and-composition/accordion-section/AccordionSection.stories.tsx",
            label: "Accordion Section",
            storyId: "ui-old-sections-accordion-section--default",
          },
        ],
      },
      {
        name: "Tabbed Section",
        nodeId: "1163:4948",
        stories: [
          {
            file: "sections/structure-and-composition/tabbed-section/TabsSection.stories.tsx",
            label: "Tabbed Section",
            storyId: "ui-old-sections-tabs-section--default",
          },
        ],
      },
      {
        name: "Custom Content",
        nodeId: "1163:4947",
        stories: [
          {
            file: "sections/structure-and-composition/custom-content/CustomSection.stories.tsx",
            label: "Custom Content",
            storyId: "ui-old-sections-custom-section--default",
          },
        ],
      },
    ],
    name: "03.00 · Structure & Composition",
    nodeId: "2135:843",
    overview: "StructureAndComposition",
  },
  {
    families: [
      {
        name: "Services",
        nodeId: "2135:846",
        stories: [
          {
            file: "sections/services-and-pricing/services/ServicesSection.stories.tsx",
            label: "Services",
            storyId: "ui-old-sections-services-section--default",
          },
        ],
      },
      {
        name: "Features",
        nodeId: "1163:4951",
        stories: [
          {
            file: "sections/services-and-pricing/features/FeaturesSection.stories.tsx",
            label: "Features",
            storyId: "ui-old-sections-features-section--default",
          },
        ],
      },
      {
        name: "Pricing & Plans",
        nodeId: "2135:847",
        stories: [
          {
            file: "sections/services-and-pricing/pricing-and-plans/pricing-section/PricingLayouts.stories.tsx",
            label: "Pricing Layouts",
            storyId: "ui-old-sections-pricing-layouts--event-tickets",
          },
          {
            file: "sections/services-and-pricing/pricing-and-plans/pricing-section/PriceTier.stories.tsx",
            label: "Price Tier",
            storyId: "ui-old-sections-price-tier--default",
          },
          {
            file: "sections/services-and-pricing/pricing-and-plans/pricing-section/PricingSection.stories.tsx",
            label: "Pricing",
            storyId: "ui-old-sections-pricing-section--default",
          },
          {
            file: "sections/services-and-pricing/pricing-and-plans/plans-section/PlansSection.stories.tsx",
            label: "Plans",
            storyId: "ui-old-sections-plans-section--default",
          },
          {
            file: "sections/services-and-pricing/pricing-and-plans/plans-section/OfferComparisonSection.stories.tsx",
            label: "Offer Comparison",
            storyId: "ui-old-sections-offer-comparison--two-offers",
          },
        ],
      },
    ],
    name: "03.01 · Services & Pricing",
    nodeId: "1158:6757",
    overview: "ServicesAndPricing",
  },
  {
    families: [
      {
        name: "Hero",
        nodeId: "2135:848",
        stories: [
          {
            file: "sections/introduction-and-identity/hero/HeroLayouts.stories.tsx",
            label: "Hero Layouts",
            storyId: "ui-old-sections-introduction-and-identity-hero-layouts--editorial",
          },
          {
            file: "sections/introduction-and-identity/hero/hero-section/HeroSection.stories.tsx",
            label: "Hero",
            storyId: "ui-old-sections-hero-section--default",
          },
          {
            file: "sections/introduction-and-identity/hero/about-hero-section/AboutHeroSection.stories.tsx",
            label: "About Hero",
            storyId: "ui-old-sections-about-hero-section--default",
          },
        ],
      },
      {
        name: "About",
        nodeId: "2135:849",
        stories: [
          {
            file: "sections/introduction-and-identity/about/about-section/AboutSection.stories.tsx",
            label: "About",
            storyId: "ui-old-sections-about-section--default",
          },
          {
            file: "sections/introduction-and-identity/about/about-me-section/AboutMeSection.stories.tsx",
            label: "About Me",
            storyId: "ui-old-sections-about-me-section--biography-and-resume",
          },
        ],
      },
      {
        name: "Profile",
        nodeId: "1161:1482",
        stories: [
          {
            file: "sections/introduction-and-identity/profile/ProfileSection.stories.tsx",
            label: "Profile",
            storyId: "ui-old-sections-profile-section--default",
          },
        ],
      },
      {
        name: "Team",
        nodeId: "1161:1483",
        stories: [
          {
            file: "sections/introduction-and-identity/team/TeamLayouts.stories.tsx",
            label: "Team Layouts",
            storyId: "ui-old-sections-introduction-identity-team-teamlayouts--speakers",
          },
          {
            file: "sections/introduction-and-identity/team/MemberPortraitCard.stories.tsx",
            label: "Member Portrait Card",
            storyId: "ui-old-sections-introduction-and-identity-team-member-portrait-card--static",
          },
          {
            file: "sections/introduction-and-identity/team/TeamSection.stories.tsx",
            label: "Team",
            storyId: "ui-old-sections-team-section--default",
          },
        ],
      },
      {
        name: "Summary",
        nodeId: "1163:1917",
        stories: [
          {
            file: "sections/introduction-and-identity/summary/SummarySection.stories.tsx",
            label: "Summary",
            storyId: "ui-old-sections-summary-section--default",
          },
        ],
      },
    ],
    name: "03.02 · Introduction & Identity",
    nodeId: "1158:6758",
    overview: "IntroductionAndIdentity",
  },
  {
    families: [
      {
        name: "Projects",
        nodeId: "2135:850",
        stories: [
          {
            file: "sections/portfolio-and-resume/projects/ProjectsLayouts.stories.tsx",
            label: "Projects Layouts",
            storyId:
              "ui-old-sections-portfolio-resume-projects-projectslayouts--featured-and-asymmetric",
          },
          {
            file: "sections/portfolio-and-resume/projects/projects-section/ProjectsSection.stories.tsx",
            label: "Projects",
            storyId: "ui-old-sections-projects-section--default",
          },
          {
            file: "sections/portfolio-and-resume/projects/project-section/ProjectsSection.stories.tsx",
            label: "Portfolio Projects",
            storyId: "ui-old-sections-portfolio-projects--featured-project",
          },
        ],
      },
      {
        name: "Case Study",
        nodeId: "1163:2947",
        stories: [
          {
            file: "sections/portfolio-and-resume/case-study/CaseStudySection.stories.tsx",
            label: "Case Study",
            storyId: "ui-old-sections-case-study--project-facts-and-chapters",
          },
        ],
      },
      {
        name: "Experience",
        nodeId: "2135:851",
        stories: [
          {
            file: "sections/portfolio-and-resume/experience/RoleEntry.stories.tsx",
            label: "Role Entry",
            storyId: "ui-old-sections-portfolio-and-resume-roleentry--wide",
          },
          {
            file: "sections/portfolio-and-resume/experience/experience-section/ExperienceSection.stories.tsx",
            label: "Experience",
            storyId: "ui-old-sections-experience--role-dossier",
          },
          {
            file: "sections/portfolio-and-resume/experience/work-experience-section/WorkExperienceSection.stories.tsx",
            label: "Work Experience",
            storyId: "ui-old-sections-work-experience-section--default",
          },
        ],
      },
      {
        name: "Education",
        nodeId: "2135:852",
        stories: [
          {
            file: "sections/portfolio-and-resume/education/StudyEntry.stories.tsx",
            label: "Study Entry",
            storyId: "ui-old-sections-portfolio-and-resume-studyentry--wide",
          },
          {
            file: "sections/portfolio-and-resume/education/education-section/EducationSection.stories.tsx",
            label: "Education",
            storyId: "ui-old-sections-education--credential-card",
          },
          {
            file: "sections/portfolio-and-resume/education/studies-section/StudiesSection.stories.tsx",
            label: "Studies",
            storyId: "ui-old-sections-studies-section--default",
          },
        ],
      },
      {
        name: "Skills & Expertise",
        nodeId: "2135:853",
        stories: [
          {
            file: "sections/portfolio-and-resume/skills-and-expertise/skills-section/CategoryCard.stories.tsx",
            label: "Category Card",
            storyId: "ui-old-sections-portfolio-and-resume-skills-category-card--platform",
          },
          {
            file: "sections/portfolio-and-resume/skills-and-expertise/SkillsRenderers.stories.tsx",
            label: "Skills Renderers",
            storyId: "ui-old-sections-portfolio-and-resume-skills-renderers--cards",
          },
          {
            file: "sections/portfolio-and-resume/skills-and-expertise/SkillTile.stories.tsx",
            label: "Skill Tile",
            storyId: "ui-old-sections-portfolio-and-resume-skilltile--wide",
          },
          {
            file: "sections/portfolio-and-resume/skills-and-expertise/skills-section/SkillSection.stories.tsx",
            label: "Skills",
            storyId: "ui-old-sections-portfolio-skills--category-cards",
          },
          {
            file: "sections/portfolio-and-resume/skills-and-expertise/technical-skills-section/TechnicalSkillsSection.stories.tsx",
            label: "Technical Skills",
            storyId: "ui-old-sections-technical-skills-section--default",
          },
          {
            exportPrefix: "Skills",
            file: "sections/studio/configured-section.stories.tsx",
            label: "Authorable Skills",
            storyId: "ui-old-sections-studio-configured-section--skills-cards",
          },
        ],
      },
      {
        name: "Languages",
        nodeId: "1163:1911",
        stories: [
          {
            file: "sections/portfolio-and-resume/languages/LanguageItem.stories.tsx",
            label: "Language Item",
            storyId: "ui-old-sections-portfolio-and-resume-languages-item--native",
          },
          {
            file: "sections/portfolio-and-resume/languages/Languages.stories.tsx",
            label: "Languages",
            storyId: "ui-old-sections-portfolio-resume-languages--cards",
          },
          {
            exportPrefix: "Language",
            file: "sections/studio/configured-section.stories.tsx",
            label: "Languages",
            storyId: "ui-old-sections-studio-configured-section--language-cards",
          },
        ],
      },
      {
        name: "Downloads",
        nodeId: "1163:1912",
        stories: [
          {
            file: "sections/portfolio-and-resume/downloads/cv-section/CVSection.stories.tsx",
            label: "CV Download",
            storyId: "ui-old-sections-cv-download--download-panel",
          },
          {
            file: "sections/portfolio-and-resume/downloads/resource-downloads/ResourceDownloads.stories.tsx",
            label: "Resource Library",
            storyId: "ui-old-sections-resource-downloads--resource-library",
          },
        ],
      },
      {
        name: "Timeline",
        nodeId: "1163:4431",
        stories: [
          {
            file: "sections/portfolio-and-resume/timeline/TimelineLayouts.stories.tsx",
            label: "Timeline Layouts",
            storyId: "ui-old-sections-portfolio-and-resume-timeline-layouts--publications",
          },
          {
            file: "sections/portfolio-and-resume/timeline/Milestone.stories.tsx",
            label: "Milestone",
            storyId: "ui-old-sections-portfolio-and-resume-milestone--column-none",
          },
          {
            file: "sections/portfolio-and-resume/timeline/TimelineSection.stories.tsx",
            label: "Timeline",
            storyId: "ui-old-sections-timeline-section--default",
          },
        ],
      },
      {
        name: "Project facts · Case study",
        nodeId: "2247:3284",
        stories: [
          {
            file: "sections/portfolio-and-resume/project-facts-case-study/ProjectFacts.stories.tsx",
            label: "Project Facts",
            storyId: "ui-old-sections-project-facts--row",
          },
        ],
      },
    ],
    name: "03.03 · Portfolio & Resume",
    nodeId: "1158:6759",
    overview: "PortfolioAndResume",
  },
  {
    families: [
      {
        name: "Showcase",
        nodeId: "1163:2940",
        stories: [
          {
            file: "sections/media-and-editorial/showcase/OliveEmberTableArtwork.stories.tsx",
            label: "Olive Ember Table Artwork",
            storyId: "ui-old-sections-showcase-section-olive-ember-table-artwork--table",
          },
          {
            file: "sections/media-and-editorial/showcase/ShowcaseSection.stories.tsx",
            label: "Showcase",
            storyId: "ui-old-sections-showcase-section--default",
          },
          {
            file: "sections/home-section/studio-features.stories.tsx",
            label: "Homepage Feature List",
            storyId: "ui-old-sections-home-section-studio-features--homepage-feature-list",
          },
        ],
      },
      {
        name: "Gallery",
        nodeId: "1163:2942",
        stories: [
          {
            file: "sections/media-and-editorial/gallery/GalleryArtwork.stories.tsx",
            label: "Gallery Artwork",
            storyId: "ui-old-sections-gallery-grid-section-artwork--feature",
          },
          {
            file: "sections/media-and-editorial/gallery/GalleryGridSection.stories.tsx",
            label: "Gallery Grid",
            storyId: "ui-old-sections-gallery-grid-section--default",
          },
          {
            file: "sections/media-and-editorial/gallery/MasonryGridSection.stories.tsx",
            label: "Image Masonry",
            storyId: "ui-old-sections-gallery-grid-section-masonry-grid-section--default",
          },
        ],
      },
      {
        name: "Video",
        nodeId: "2135:854",
        stories: [
          {
            file: "sections/media-and-editorial/video/video-section/VideoSection.stories.tsx",
            label: "Video",
            storyId: "ui-old-sections-video-section--default",
          },
          {
            file: "sections/media-and-editorial/video/youtube-section/YouTubeSection.stories.tsx",
            label: "YouTube",
            storyId: "ui-old-sections-youtube-section--default",
          },
        ],
      },
      {
        name: "Social Feed",
        nodeId: "2135:855",
        stories: [
          {
            file: "sections/media-and-editorial/social-feed/instagram-section/InstagramSection.stories.tsx",
            label: "Instagram",
            storyId: "ui-old-sections-instagram-section--default",
          },
          {
            file: "sections/media-and-editorial/social-feed/pinterest-section/PinterestSection.stories.tsx",
            label: "Pinterest",
            storyId: "ui-old-sections-pinterest-section--default",
          },
        ],
      },
      {
        name: "Posts Grid",
        nodeId: "1163:2951",
        stories: [
          {
            file: "sections/media-and-editorial/posts-grid/PostsGridSection.stories.tsx",
            label: "Posts Grid",
            storyId: "ui-old-sections-posts-grid-section--default",
          },
        ],
      },
      {
        name: "Article Content",
        nodeId: "1163:2948",
        stories: [
          {
            file: "sections/media-and-editorial/article-content/ArticleContentSection.stories.tsx",
            label: "Article Content",
            storyId: "ui-old-sections-article-content--reading-column",
          },
        ],
      },
      {
        name: "Article intro · Reading layout",
        nodeId: "2233:2102",
        stories: [
          {
            file: "sections/media-and-editorial/article-intro-reading-layout/ArticleIntro.stories.tsx",
            label: "Article Intro",
            storyId: "ui-old-sections-article-intro--desktop",
          },
        ],
      },
      {
        name: "Blog Post",
        nodeId: "2293:843",
        stories: [
          {
            file: "sections/media-and-editorial/blog-post/BlogPost.stories.tsx",
            label: "Blog Post",
            storyId: "ui-old-sections-blog-post--image",
          },
        ],
      },
    ],
    name: "03.04 · Media & Editorial",
    nodeId: "1158:6760",
    overview: "MediaAndEditorial",
  },
  {
    families: [
      {
        name: "Contact Information",
        nodeId: "1163:3503",
        stories: [
          {
            file: "sections/contact-and-conversion/contact-information/ContactInfoSection.stories.tsx",
            label: "Contact Info",
            storyId: "ui-old-sections-contact-info-section--location-and-opening-hours",
          },
        ],
      },
      {
        name: "Contact Form",
        nodeId: "1163:3508",
        stories: [
          {
            file: "sections/contact-and-conversion/contact-form/ContactFormSection.stories.tsx",
            label: "Contact Form",
            storyId: "ui-old-sections-contact-form-section--default",
          },
        ],
      },
      {
        name: "CTA",
        nodeId: "1163:3501",
        stories: [
          {
            file: "sections/contact-and-conversion/cta/CTASection.stories.tsx",
            label: "CTA",
            storyId: "ui-old-sections-cta-section--default",
          },
        ],
      },
      {
        name: "Newsletter",
        nodeId: "1163:3509",
        stories: [
          {
            file: "sections/contact-and-conversion/newsletter/NewsletterSection.stories.tsx",
            label: "Newsletter",
            storyId: "ui-old-sections-newsletter-section--default",
          },
        ],
      },
      {
        name: "Social Links",
        nodeId: "1163:4430",
        stories: [
          {
            file: "sections/contact-and-conversion/social-links/SocialLinksLayouts.stories.tsx",
            label: "Social Links Layouts",
            storyId: "ui-old-sections-social-links-layouts--creator",
          },
          {
            file: "sections/contact-and-conversion/social-links/SocialLinkRow.stories.tsx",
            label: "Social Link Row",
            storyId: "ui-old-sections-social-link-row--wide",
          },
          {
            file: "sections/contact-and-conversion/social-links/SocialLinksSection.stories.tsx",
            label: "Social Links",
            storyId: "ui-old-sections-social-links-section--portfolio-and-journal",
          },
        ],
      },
      {
        name: "Announcement",
        nodeId: "1163:5721",
        stories: [
          {
            file: "sections/contact-and-conversion/announcement/AnnouncementTicker.stories.tsx",
            label: "Announcement Ticker",
            storyId: "ui-old-sections-announcement-ticker--default",
          },
        ],
      },
    ],
    name: "03.05 · Contact & Conversion",
    nodeId: "1158:6761",
    overview: "ContactAndConversion",
  },
  {
    families: [
      {
        name: "Programs",
        nodeId: "2013:879",
        stories: [
          {
            file: "sections/education-and-learning/programs/ProgramsSection.stories.tsx",
            label: "Programs",
            storyId: "ui-old-sections-programs--illustrated-grid",
          },
        ],
      },
      {
        name: "Research & Teaching",
        nodeId: "2012:987",
        stories: [
          {
            file: "sections/education-and-learning/research-and-teaching/ResearchTeachingSection.stories.tsx",
            label: "Research & Teaching",
            storyId: "ui-old-sections-research-and-teaching--projects-and-teaching",
          },
        ],
      },
    ],
    name: "03.06 · Education & Learning",
    nodeId: "1158:6762",
    overview: "EducationAndLearning",
  },
  {
    families: [
      {
        name: "FAQ",
        nodeId: "1163:4428",
        stories: [
          {
            file: "sections/help-and-reference/faq/FAQSection.stories.tsx",
            label: "FAQ",
            storyId: "ui-old-sections-faq-section--default",
          },
        ],
      },
      {
        name: "How To",
        nodeId: "1163:4429",
        stories: [
          {
            file: "sections/help-and-reference/how-to/HowToSection.stories.tsx",
            label: "How To",
            storyId: "ui-old-sections-how-to-section--default",
          },
        ],
      },
      {
        name: "Quickstart",
        nodeId: "1161:1487",
        stories: [
          {
            file: "sections/help-and-reference/quickstart/QuickstartSection.stories.tsx",
            label: "Quickstart",
            storyId: "ui-old-sections-quickstart-section--default",
          },
        ],
      },
      {
        name: "Legal Text",
        nodeId: "1161:1485",
        stories: [
          {
            file: "sections/help-and-reference/legal-text/LegalTextSection.stories.tsx",
            label: "Legal Text",
            storyId: "ui-old-sections-legal-text-section--default",
          },
        ],
      },
      {
        name: "Table of Contents",
        nodeId: "1161:1486",
        stories: [
          {
            file: "sections/help-and-reference/table-of-contents/TableOfContentsSection.stories.tsx",
            label: "Table of Contents",
            storyId: "ui-old-sections-table-of-contents-section--default",
          },
        ],
      },
    ],
    name: "03.07 · Help & Reference",
    nodeId: "1158:6763",
    overview: "HelpAndReference",
  },
  {
    families: [
      {
        name: "Dashboard Summary",
        nodeId: "1163:4425",
        stories: [
          {
            file: "sections/tasks-and-productivity/dashboard-summary/DashboardSection.stories.tsx",
            label: "Dashboard",
            storyId: "ui-old-sections-dashboard-section--default",
          },
        ],
      },
      {
        name: "Calendar",
        nodeId: "2135:856",
        stories: [
          {
            file: "sections/tasks-and-productivity/calendar/WeeklyCalendar.stories.tsx",
            label: "Weekly Calendar",
            storyId: "ui-old-sections-tasks-productivity-calendar-weekly-calendar--desktop",
          },
          {
            file: "sections/tasks-and-productivity/calendar/CalendarWeek.stories.tsx",
            label: "Calendar Week",
            storyId: "ui-old-sections-tasks-and-productivity-calendar-week--week",
          },
          {
            file: "planning/event-calendar/EventCalendar.stories.tsx",
            label: "Event Calendar",
            storyId: "ui-old-planning-event-calendar--month",
          },
        ],
      },
      {
        name: "Task Planner",
        nodeId: "2135:857",
        stories: [
          {
            file: "sections/tasks-and-productivity/task-planner/WeeklyPlannerSection.stories.tsx",
            label: "Weekly Planner",
            storyId: "ui-old-sections-weekly-planner--week-overview",
          },
          {
            file: "sections/tasks-and-productivity/task-planner/DailyTasksSection.stories.tsx",
            label: "Daily Tasks",
            storyId: "ui-old-sections-daily-tasks--daily-list",
          },
        ],
      },
      {
        name: "Board Collection",
        nodeId: "1163:5684",
        stories: [
          {
            file: "sections/tasks-and-productivity/board-collection/BoardCollectionSection.stories.tsx",
            label: "Board Collection",
            storyId: "ui-old-sections-board-collection--collection",
          },
        ],
      },
      {
        name: "Kanban Board",
        nodeId: "2135:858",
        stories: [
          {
            file: "sections/tasks-and-productivity/kanban-board/KanbanBoardSection.stories.tsx",
            label: "Kanban Board",
            storyId: "ui-old-sections-kanban-board--board",
          },
        ],
      },
      {
        name: "Reminders",
        nodeId: "1163:5928",
        stories: [
          {
            file: "sections/tasks-and-productivity/reminders/RemindersSection.stories.tsx",
            label: "Reminders",
            storyId: "ui-old-sections-reminders--schedule-settings",
          },
        ],
      },
      {
        name: "Notifications",
        nodeId: "2361:1355",
        stories: [
          {
            file: "sections/tasks-and-productivity/notifications/NotificationsSection.stories.tsx",
            label: "Notifications",
            storyId: "ui-old-sections-notifications--bell-and-dialog",
          },
        ],
      },
    ],
    name: "03.08 · Tasks & Productivity",
    nodeId: "1158:6764",
    overview: "TasksAndProductivity",
  },
  {
    families: [
      {
        name: "Product Grid",
        nodeId: "1163:3502",
        stories: [
          {
            file: "sections/commerce-and-catalogs/product-grid/Product.stories.tsx",
            label: "Product",
            storyId: "ui-old-sections-commerce-catalogs-product-grid-product--signal-poster",
          },
          {
            file: "sections/commerce-and-catalogs/product-grid/ShopItemsSection.stories.tsx",
            label: "Shop Items",
            storyId: "ui-old-sections-shop-items-section--product-grid",
          },
        ],
      },
      {
        name: "Product Detail",
        nodeId: "1163:5719",
        stories: [
          {
            file: "sections/commerce-and-catalogs/product-detail/ProductDetailSection.stories.tsx",
            label: "Product Detail",
            storyId: "ui-old-sections-commerce-catalogs-product-detail--gallery-and-purchase",
          },
        ],
      },
      {
        name: "Collection Grid",
        nodeId: "1163:5720",
        stories: [
          {
            file: "sections/commerce-and-catalogs/collection-grid/CollectionGridSection.stories.tsx",
            label: "Collection Grid",
            storyId: "ui-old-sections-commerce-catalogs-collection-grid--editorial-collections",
          },
        ],
      },
      {
        name: "Menu",
        nodeId: "1163:3507",
        stories: [
          {
            file: "sections/commerce-and-catalogs/menu/DishRow.stories.tsx",
            label: "Dish Row",
            storyId: "ui-old-sections-commerce-catalogs-dish-row--with-dietary-note",
          },
          {
            file: "sections/commerce-and-catalogs/menu/MenuSection.stories.tsx",
            label: "Menu",
            storyId: "ui-old-sections-menu-section--default",
          },
        ],
      },
      {
        name: "Property Listings",
        nodeId: "1163:4423",
        stories: [
          {
            file: "sections/commerce-and-catalogs/property-listings/PropertyLayouts.stories.tsx",
            label: "Property Layouts",
            storyId: "ui-old-sections-commerce-catalogs-property-layouts--search-hero",
          },
          {
            file: "sections/commerce-and-catalogs/property-listings/Listing.stories.tsx",
            label: "Listing",
            storyId: "ui-old-sections-commerce-catalogs-property-listings-listing--wide",
          },
          {
            file: "sections/commerce-and-catalogs/property-listings/PropertySection.stories.tsx",
            label: "Property Listings",
            storyId: "ui-old-sections-property-section--listing-cards",
          },
        ],
      },
      {
        name: "Cart & Checkout",
        nodeId: "1993:909",
        stories: [
          {
            file: "sections/commerce-and-catalogs/cart-and-checkout/BagCheckoutSection.stories.tsx",
            label: "Cart & Checkout",
            storyId: "ui-old-sections-commerce-catalogs-cart-checkout--inline-bag",
          },
        ],
      },
      {
        name: "Order Summary",
        nodeId: "2057:1003",
        stories: [
          {
            file: "sections/commerce-and-catalogs/order-summary/OrderSummary.stories.tsx",
            label: "Order Summary",
            storyId: "ui-old-sections-commerce-catalogs-order-summary--desktop-panel",
          },
        ],
      },
    ],
    name: "03.09 · Commerce & Catalogs",
    nodeId: "1158:6765",
    overview: "CommerceAndCatalogs",
  },
  {
    families: [
      {
        name: "Event Listings",
        nodeId: "1163:5686",
        stories: [
          {
            file: "sections/events-and-booking/event-listings/EventListingsSection.stories.tsx",
            label: "Event Listings",
            storyId: "ui-old-sections-event-listings--curated-events",
          },
        ],
      },
      {
        name: "Event Schedule",
        nodeId: "1163:5722",
        stories: [
          {
            file: "sections/events-and-booking/event-schedule/EventScheduleSection.stories.tsx",
            label: "Event Schedule",
            storyId: "ui-old-sections-event-schedule--day-one",
          },
        ],
      },
      {
        name: "Booking Link",
        nodeId: "1163:3505",
        stories: [
          {
            file: "sections/events-and-booking/booking-link/CalendarLinkSection.stories.tsx",
            label: "Calendar Link",
            storyId: "ui-old-sections-calendar-link-section--default",
          },
          {
            file: "sections/events-and-booking/booking-link/AvailabilityBookingSection.stories.tsx",
            label: "Availability & Booking",
            storyId: "ui-old-sections-availability-booking--services",
          },
        ],
      },
      {
        name: "Event Detail",
        nodeId: "2346:1095",
        stories: [
          {
            file: "sections/events-and-booking/event-detail/EventDetailSection.stories.tsx",
            label: "Event Detail",
            storyId: "ui-old-sections-event-detail--registration",
          },
        ],
      },
    ],
    name: "03.10 · Events & Booking",
    nodeId: "1158:6766",
    overview: "EventsAndBooking",
  },
  {
    families: [
      {
        name: "Testimonials",
        nodeId: "2040:102497",
        stories: [
          {
            file: "sections/trust-and-social-proof/testimonials/TestimonialsSection.stories.tsx",
            label: "Testimonials",
            storyId: "ui-old-sections-testimonials-section--default",
          },
        ],
      },
      {
        name: "Reviews",
        nodeId: "1163:1910",
        stories: [
          {
            file: "sections/trust-and-social-proof/reviews/ReviewSection.stories.tsx",
            label: "Reviews",
            storyId: "ui-old-sections-review-section--pending-review-queue",
          },
        ],
      },
      {
        name: "Referrals",
        nodeId: "1163:1909",
        stories: [
          {
            file: "sections/trust-and-social-proof/referrals/ReferralSection.stories.tsx",
            label: "Referrals",
            storyId: "ui-old-sections-referral-section--featured-testimonial",
          },
        ],
      },
      {
        name: "Clients",
        nodeId: "1163:2941",
        stories: [
          {
            file: "sections/trust-and-social-proof/clients/ClientsSection.stories.tsx",
            label: "Clients",
            storyId: "ui-old-sections-clients-section--default",
          },
        ],
      },
      {
        name: "Credentials & Recognition",
        nodeId: "1163:2946",
        stories: [
          {
            file: "sections/trust-and-social-proof/credentials-and-recognition/AwardsSection.stories.tsx",
            label: "Awards",
            storyId: "ui-old-sections-awards-section--certifications-and-licenses",
          },
        ],
      },
      {
        name: "Stats",
        nodeId: "1163:4949",
        stories: [
          {
            file: "sections/trust-and-social-proof/stats/StatsSection.stories.tsx",
            label: "Stats",
            storyId: "ui-old-sections-stats-section--default",
          },
        ],
      },
    ],
    name: "03.11 · Trust & Social Proof",
    nodeId: "1158:6767",
    overview: "TrustAndSocialProof",
  },
  {
    families: [
      {
        name: "Fitness Metrics",
        nodeId: "1163:5923",
        stories: [
          {
            file: "sections/fitness-and-nutrition/fitness-metrics/FitnessMetricsSection.stories.tsx",
            label: "Fitness Metrics",
            storyId: "ui-old-sections-fitness-metrics--summary",
          },
          {
            file: "sections/fitness-and-nutrition/fitness-metrics/FitnessDashboardSection.stories.tsx",
            label: "Daily Progress",
            storyId: "ui-old-sections-fitness-dashboard--daily-progress",
          },
        ],
      },
      {
        name: "Fitness Agenda",
        nodeId: "1163:5925",
        stories: [
          {
            file: "sections/fitness-and-nutrition/fitness-agenda/FitnessAgendaSection.stories.tsx",
            label: "Fitness Agenda",
            storyId: "ui-old-sections-fitness-agenda--daily-schedule",
          },
        ],
      },
      {
        name: "Fitness Week",
        nodeId: "1163:5927",
        stories: [
          {
            file: "sections/fitness-and-nutrition/fitness-week/FitnessWeekSection.stories.tsx",
            label: "Week Overview",
            storyId: "ui-old-sections-fitness-week--week-overview",
          },
          {
            file: "sections/fitness-and-nutrition/fitness-week/TrainingWeekSelector.stories.tsx",
            label: "Training Week Selector",
            storyId: "ui-old-sections-training-week-selector--select-day",
          },
        ],
      },
      {
        name: "Workout",
        nodeId: "1163:5926",
        stories: [
          {
            file: "sections/fitness-and-nutrition/workout/WorkoutSection.stories.tsx",
            label: "Workout",
            storyId: "ui-old-sections-workout--exercise-plan",
          },
        ],
      },
      {
        name: "Meal",
        nodeId: "1163:5924",
        stories: [
          {
            file: "sections/fitness-and-nutrition/meal/MealSection.stories.tsx",
            label: "Meal",
            storyId: "ui-old-sections-meal--checklist",
          },
        ],
      },
    ],
    name: "03.12 · Fitness & Nutrition",
    nodeId: "1158:6768",
    overview: "FitnessAndNutrition",
  },
  {
    families: [
      {
        name: "Job Listings",
        nodeId: "2135:859",
        stories: [
          {
            file: "sections/jobs-and-career/job-listings/careers-section/RoleRow.stories.tsx",
            label: "Role Row",
            storyId: "ui-old-sections-jobs-career-role-row--closed",
          },
          {
            file: "sections/jobs-and-career/job-listings/careers-section/CareersSection.stories.tsx",
            label: "Careers",
            storyId: "ui-old-sections-careers-section--default",
          },
          {
            file: "sections/jobs-and-career/job-listings/job-listings/JobListingsPublic.stories.tsx",
            label: "Public Job Listings",
            storyId: "ui-old-sections-public-job-listings--role-cards",
          },
        ],
      },
      {
        name: "Job Tracker",
        nodeId: "1163:5953",
        stories: [
          {
            file: "sections/jobs-and-career/job-tracker/JobTracker.stories.tsx",
            label: "Job Tracker",
            storyId: "ui-old-sections-job-tracker--status-lanes",
          },
        ],
      },
      {
        name: "Role overview",
        nodeId: "2234:1051",
        stories: [
          {
            file: "sections/jobs-and-career/role-overview/RoleOverview.stories.tsx",
            label: "Role Overview",
            storyId: "ui-old-sections-role-overview--open-role",
          },
        ],
      },
      {
        name: "Job Detail",
        nodeId: "2354:5906",
        stories: [
          {
            file: "sections/jobs-and-career/job-detail/JobDetail.stories.tsx",
            label: "Job Detail",
            storyId: "ui-old-sections-job-detail--open-role",
          },
        ],
      },
    ],
    name: "03.13 · Jobs & Career",
    nodeId: "1158:6769",
    overview: "JobsAndCareer",
  },
  {
    families: [
      {
        name: "Assistant Conversation",
        nodeId: "1163:6391",
        stories: [
          {
            file: "sections/assistant-and-chat/assistant-conversation/AssistantConversation.stories.tsx",
            label: "Assistant Conversation",
            storyId: "ui-old-sections-assistant-conversation--owner-thread",
          },
        ],
      },
      {
        name: "Chat Welcome",
        nodeId: "1928:1457",
        stories: [
          {
            file: "sections/assistant-and-chat/chat-welcome/ChatWelcome.stories.tsx",
            label: "Chat Welcome",
            storyId: "ui-old-sections-assistant-and-chat-chat-welcome--studio",
          },
          {
            file: "chat/studio-chat-screen/StudioChatScreen.stories.tsx",
            label: "Studio and Visitor welcomes",
            storyId: "ui-old-chat-studio-chat-screen--empty",
          },
        ],
      },
      {
        name: "AI Prompt Starter",
        nodeId: "1928:1459",
        stories: [
          {
            file: "sections/assistant-and-chat/ai-prompt-starter/AIPromptStarter.stories.tsx",
            label: "Prompt Starter",
            storyId: "ui-old-chat-prompt-starter--default",
          },
        ],
      },
    ],
    name: "03.14 · Assistant & Chat",
    nodeId: "1158:6770",
    overview: "AssistantAndChat",
  },
];
