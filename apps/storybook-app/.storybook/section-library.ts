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
            file: "sections/heading-section/HeadingSection.stories.tsx",
            label: "Heading",
            storyId: "ui-sections-heading-section--default",
          },
        ],
      },
      {
        name: "Rich Text",
        nodeId: "1161:1484",
        stories: [
          {
            file: "sections/text-section/TextSection.stories.tsx",
            label: "Rich Text",
            storyId: "ui-sections-text-section--default",
          },
        ],
      },
      {
        name: "Accordion Section",
        nodeId: "1163:4946",
        stories: [
          {
            file: "sections/accordion-section/AccordionSection.stories.tsx",
            label: "Accordion Section",
            storyId: "ui-sections-accordion-section--default",
          },
        ],
      },
      {
        name: "Tabbed Section",
        nodeId: "1163:4948",
        stories: [
          {
            file: "sections/tabs-section/TabsSection.stories.tsx",
            label: "Tabbed Section",
            storyId: "ui-sections-tabs-section--default",
          },
        ],
      },
      {
        name: "Custom Content",
        nodeId: "1163:4947",
        stories: [
          {
            file: "sections/custom-section/CustomSection.stories.tsx",
            label: "Custom Content",
            storyId: "ui-sections-custom-section--default",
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
            file: "sections/services-section/ServicesSection.stories.tsx",
            label: "Services",
            storyId: "ui-sections-services-section--default",
          },
        ],
      },
      {
        name: "Features",
        nodeId: "1163:4951",
        stories: [
          {
            file: "sections/features-section/FeaturesSection.stories.tsx",
            label: "Features",
            storyId: "ui-sections-features-section--default",
          },
        ],
      },
      {
        name: "Pricing & Plans",
        nodeId: "2135:847",
        stories: [
          {
            file: "sections/pricing-section/PricingSection.stories.tsx",
            label: "Pricing",
            storyId: "ui-sections-pricing-section--default",
          },
          {
            file: "sections/plans-section/PlansSection.stories.tsx",
            label: "Plans",
            storyId: "ui-sections-plans-section--default",
          },
          {
            file: "sections/plans-section/OfferComparisonSection.stories.tsx",
            label: "Offer Comparison",
            storyId: "ui-sections-offer-comparison--two-offers",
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
            file: "sections/hero-section/HeroSection.stories.tsx",
            label: "Hero",
            storyId: "ui-sections-hero-section--default",
          },
          {
            file: "sections/about-hero-section/AboutHeroSection.stories.tsx",
            label: "About Hero",
            storyId: "ui-sections-about-hero-section--default",
          },
        ],
      },
      {
        name: "About",
        nodeId: "2135:849",
        stories: [
          {
            file: "sections/about-section/AboutSection.stories.tsx",
            label: "About",
            storyId: "ui-sections-about-section--default",
          },
          {
            file: "sections/about-me-section/AboutMeSection.stories.tsx",
            label: "About Me",
            storyId: "ui-sections-about-me-section--biography-and-resume",
          },
        ],
      },
      {
        name: "Profile",
        nodeId: "1161:1482",
        stories: [
          {
            file: "sections/profile-section/ProfileSection.stories.tsx",
            label: "Profile",
            storyId: "ui-sections-profile-section--default",
          },
        ],
      },
      {
        name: "Team",
        nodeId: "1161:1483",
        stories: [
          {
            file: "sections/team-section/TeamSection.stories.tsx",
            label: "Team",
            storyId: "ui-sections-team-section--default",
          },
        ],
      },
      {
        name: "Summary",
        nodeId: "1163:1917",
        stories: [
          {
            file: "sections/summary-section/SummarySection.stories.tsx",
            label: "Summary",
            storyId: "ui-sections-summary-section--default",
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
            file: "sections/projects-section/ProjectsSection.stories.tsx",
            label: "Projects",
            storyId: "ui-sections-projects-section--default",
          },
          {
            file: "sections/project-section/ProjectsSection.stories.tsx",
            label: "Portfolio Projects",
            storyId: "ui-sections-portfolio-projects--featured-project",
          },
        ],
      },
      {
        name: "Case Study",
        nodeId: "1163:2947",
        stories: [
          {
            file: "sections/case-study-section/CaseStudySection.stories.tsx",
            label: "Case Study",
            storyId: "ui-sections-case-study--project-facts-and-chapters",
          },
        ],
      },
      {
        name: "Experience",
        nodeId: "2135:851",
        stories: [
          {
            file: "sections/experience-section/ExperienceSection.stories.tsx",
            label: "Experience",
            storyId: "ui-sections-experience--role-dossier",
          },
          {
            file: "sections/work-experience-section/WorkExperienceSection.stories.tsx",
            label: "Work Experience",
            storyId: "ui-sections-work-experience-section--default",
          },
        ],
      },
      {
        name: "Education",
        nodeId: "2135:852",
        stories: [
          {
            file: "sections/education-section/EducationSection.stories.tsx",
            label: "Education",
            storyId: "ui-sections-education--credential-card",
          },
          {
            file: "sections/studies-section/StudiesSection.stories.tsx",
            label: "Studies",
            storyId: "ui-sections-studies-section--default",
          },
        ],
      },
      {
        name: "Skills & Expertise",
        nodeId: "2135:853",
        stories: [
          {
            file: "sections/skills-section/SkillSection.stories.tsx",
            label: "Skills",
            storyId: "ui-sections-portfolio-skills--category-cards",
          },
          {
            file: "sections/technical-skills-section/TechnicalSkillsSection.stories.tsx",
            label: "Technical Skills",
            storyId: "ui-sections-technical-skills-section--default",
          },
          {
            exportPrefix: "Skills",
            file: "sections/studio/configured-section.stories.tsx",
            label: "Authorable Skills",
            storyId: "ui-sections-studio-configured-section--skills-cards",
          },
        ],
      },
      {
        name: "Languages",
        nodeId: "1163:1911",
        stories: [
          {
            exportPrefix: "Language",
            file: "sections/studio/configured-section.stories.tsx",
            label: "Languages",
            storyId: "ui-sections-studio-configured-section--language-cards",
          },
        ],
      },
      {
        name: "Downloads",
        nodeId: "1163:1912",
        stories: [
          {
            file: "sections/cv-section/CVSection.stories.tsx",
            label: "CV Download",
            storyId: "ui-sections-cv-download--download-panel",
          },
          {
            file: "sections/resource-downloads/ResourceDownloads.stories.tsx",
            label: "Resource Library",
            storyId: "ui-sections-resource-downloads--resource-library",
          },
        ],
      },
      {
        name: "Timeline",
        nodeId: "1163:4431",
        stories: [
          {
            file: "sections/timeline-section/TimelineSection.stories.tsx",
            label: "Timeline",
            storyId: "ui-sections-timeline-section--default",
          },
        ],
      },
      {
        name: "Project Facts",
        nodeId: "2247:3284",
        stories: [
          {
            file: "sections/project-facts/ProjectFacts.stories.tsx",
            label: "Project Facts",
            storyId: "ui-sections-project-facts--row",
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
            file: "sections/showcase-section/ShowcaseSection.stories.tsx",
            label: "Showcase",
            storyId: "ui-sections-showcase-section--default",
          },
          {
            file: "sections/home-section/studio-features.stories.tsx",
            label: "Homepage Feature List",
            storyId: "ui-sections-home-section-studio-features--homepage-feature-list",
          },
        ],
      },
      {
        name: "Gallery",
        nodeId: "1163:2942",
        stories: [
          {
            file: "sections/gallery-grid-section/GalleryGridSection.stories.tsx",
            label: "Gallery Grid",
            storyId: "ui-sections-gallery-grid-section--default",
          },
          {
            file: "sections/gallery-grid-section/MasonryGridSection.stories.tsx",
            label: "Image Masonry",
            storyId: "ui-sections-gallery-grid-section-masonry-grid-section--default",
          },
        ],
      },
      {
        name: "Video",
        nodeId: "2135:854",
        stories: [
          {
            file: "sections/video-section/VideoSection.stories.tsx",
            label: "Video",
            storyId: "ui-sections-video-section--default",
          },
          {
            file: "sections/youtube-section/YouTubeSection.stories.tsx",
            label: "YouTube",
            storyId: "ui-sections-youtube-section--default",
          },
        ],
      },
      {
        name: "Social Feed",
        nodeId: "2135:855",
        stories: [
          {
            file: "sections/instagram-section/InstagramSection.stories.tsx",
            label: "Instagram",
            storyId: "ui-sections-instagram-section--default",
          },
          {
            file: "sections/pinterest-section/PinterestSection.stories.tsx",
            label: "Pinterest",
            storyId: "ui-sections-pinterest-section--default",
          },
        ],
      },
      {
        name: "Posts Grid",
        nodeId: "1163:2951",
        stories: [
          {
            file: "sections/posts-grid-section/PostsGridSection.stories.tsx",
            label: "Posts Grid",
            storyId: "ui-sections-posts-grid-section--default",
          },
        ],
      },
      {
        name: "Article Content",
        nodeId: "1163:2948",
        stories: [
          {
            file: "sections/article-content-section/ArticleContentSection.stories.tsx",
            label: "Article Content",
            storyId: "ui-sections-article-content--reading-column",
          },
        ],
      },
      {
        name: "Article Intro",
        nodeId: "2233:2102",
        stories: [
          {
            file: "sections/article-intro/ArticleIntro.stories.tsx",
            label: "Article Intro",
            storyId: "ui-sections-article-intro--desktop",
          },
        ],
      },
      {
        name: "Blog Post",
        nodeId: "2293:843",
        stories: [
          {
            file: "sections/blog-page-section/BlogPost.stories.tsx",
            label: "Blog Post",
            storyId: "ui-sections-blog-post--image",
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
            file: "sections/contact-info-section/ContactInfoSection.stories.tsx",
            label: "Contact Info",
            storyId: "ui-sections-contact-info-section--location-and-opening-hours",
          },
        ],
      },
      {
        name: "Contact Form",
        nodeId: "1163:3508",
        stories: [
          {
            file: "sections/contact-form-section/ContactFormSection.stories.tsx",
            label: "Contact Form",
            storyId: "ui-sections-contact-form-section--default",
          },
        ],
      },
      {
        name: "CTA",
        nodeId: "1163:3501",
        stories: [
          {
            file: "sections/cta-section/CTASection.stories.tsx",
            label: "CTA",
            storyId: "ui-sections-cta-section--default",
          },
        ],
      },
      {
        name: "Newsletter",
        nodeId: "1163:3509",
        stories: [
          {
            file: "sections/newsletter-section/NewsletterSection.stories.tsx",
            label: "Newsletter",
            storyId: "ui-sections-newsletter-section--default",
          },
        ],
      },
      {
        name: "Social Links",
        nodeId: "1163:4430",
        stories: [
          {
            file: "sections/social-links-section/SocialLinksSection.stories.tsx",
            label: "Social Links",
            storyId: "ui-sections-social-links-section--portfolio-and-journal",
          },
        ],
      },
      {
        name: "Announcement",
        nodeId: "1163:5721",
        stories: [
          {
            file: "sections/announcement-ticker/AnnouncementTicker.stories.tsx",
            label: "Announcement Ticker",
            storyId: "ui-sections-announcement-ticker--default",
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
            file: "sections/programs-section/ProgramsSection.stories.tsx",
            label: "Programs",
            storyId: "ui-sections-programs--illustrated-grid",
          },
        ],
      },
      {
        name: "Research & Teaching",
        nodeId: "2012:987",
        stories: [
          {
            file: "sections/research-teaching-section/ResearchTeachingSection.stories.tsx",
            label: "Research & Teaching",
            storyId: "ui-sections-research-and-teaching--projects-and-teaching",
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
            file: "sections/faq-section/FAQSection.stories.tsx",
            label: "FAQ",
            storyId: "ui-sections-faq-section--default",
          },
        ],
      },
      {
        name: "How To",
        nodeId: "1163:4429",
        stories: [
          {
            file: "sections/how-to-section/HowToSection.stories.tsx",
            label: "How To",
            storyId: "ui-sections-how-to-section--default",
          },
        ],
      },
      {
        name: "Quickstart",
        nodeId: "1161:1487",
        stories: [
          {
            file: "sections/quickstart-section/QuickstartSection.stories.tsx",
            label: "Quickstart",
            storyId: "ui-sections-quickstart-section--default",
          },
        ],
      },
      {
        name: "Legal Text",
        nodeId: "1161:1485",
        stories: [
          {
            file: "sections/legal-text-section/LegalTextSection.stories.tsx",
            label: "Legal Text",
            storyId: "ui-sections-legal-text-section--default",
          },
        ],
      },
      {
        name: "Table of Contents",
        nodeId: "1161:1486",
        stories: [
          {
            file: "sections/table-of-contents-section/TableOfContentsSection.stories.tsx",
            label: "Table of Contents",
            storyId: "ui-sections-table-of-contents-section--default",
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
            file: "sections/dashboard-section/DashboardSection.stories.tsx",
            label: "Dashboard",
            storyId: "ui-sections-dashboard-section--default",
          },
        ],
      },
      {
        name: "Calendar",
        nodeId: "2135:856",
        stories: [
          {
            file: "planning/event-calendar/EventCalendar.stories.tsx",
            label: "Event Calendar",
            storyId: "ui-planning-event-calendar--month",
          },
        ],
      },
      {
        name: "Task Planner",
        nodeId: "2135:857",
        stories: [
          {
            file: "sections/weekly-planner-section/WeeklyPlannerSection.stories.tsx",
            label: "Weekly Planner",
            storyId: "ui-sections-weekly-planner--week-overview",
          },
          {
            file: "sections/productivity-sections/DailyTasksSection.stories.tsx",
            label: "Daily Tasks",
            storyId: "ui-sections-daily-tasks--daily-list",
          },
        ],
      },
      {
        name: "Board Collection",
        nodeId: "1163:5684",
        stories: [
          {
            file: "sections/productivity-sections/BoardCollectionSection.stories.tsx",
            label: "Board Collection",
            storyId: "ui-sections-board-collection--collection",
          },
        ],
      },
      {
        name: "Kanban Board",
        nodeId: "2135:858",
        stories: [
          {
            file: "sections/productivity-sections/KanbanBoardSection.stories.tsx",
            label: "Kanban Board",
            storyId: "ui-sections-kanban-board--board",
          },
        ],
      },
      {
        name: "Reminders",
        nodeId: "1163:5928",
        stories: [
          {
            file: "sections/productivity-sections/RemindersSection.stories.tsx",
            label: "Reminders",
            storyId: "ui-sections-reminders--schedule-settings",
          },
        ],
      },
      {
        name: "Notifications",
        nodeId: "2361:1355",
        stories: [
          {
            file: "sections/productivity-sections/NotificationsSection.stories.tsx",
            label: "Notifications",
            storyId: "ui-sections-notifications--bell-and-dialog",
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
            file: "sections/shop-items-section/ShopItemsSection.stories.tsx",
            label: "Shop Items",
            storyId: "ui-sections-shop-items-section--product-grid",
          },
        ],
      },
      {
        name: "Product Detail",
        nodeId: "1163:5719",
        stories: [
          {
            file: "sections/product-detail-section/ProductDetailSection.stories.tsx",
            label: "Product Detail",
            storyId: "ui-sections-product-detail--gallery-and-purchase",
          },
        ],
      },
      {
        name: "Collection Grid",
        nodeId: "1163:5720",
        stories: [
          {
            file: "sections/collection-grid-section/CollectionGridSection.stories.tsx",
            label: "Collection Grid",
            storyId: "ui-sections-collection-grid--editorial-collections",
          },
        ],
      },
      {
        name: "Menu",
        nodeId: "1163:3507",
        stories: [
          {
            file: "sections/menu-section/MenuSection.stories.tsx",
            label: "Menu",
            storyId: "ui-sections-menu-section--default",
          },
        ],
      },
      {
        name: "Property Listings",
        nodeId: "1163:4423",
        stories: [
          {
            file: "sections/property-section/PropertySection.stories.tsx",
            label: "Property Listings",
            storyId: "ui-sections-property-section--listing-cards",
          },
        ],
      },
      {
        name: "Cart & Checkout",
        nodeId: "1993:909",
        stories: [
          {
            file: "sections/bag-checkout-section/BagCheckoutSection.stories.tsx",
            label: "Cart & Checkout",
            storyId: "ui-sections-bag-and-checkout--inline-bag",
          },
        ],
      },
      {
        name: "Order Summary",
        nodeId: "2057:1003",
        stories: [
          {
            file: "sections/order-summary/OrderSummary.stories.tsx",
            label: "Order Summary",
            storyId: "ui-sections-order-summary--desktop-panel",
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
            file: "sections/event-listings-section/EventListingsSection.stories.tsx",
            label: "Event Listings",
            storyId: "ui-sections-event-listings--curated-events",
          },
        ],
      },
      {
        name: "Event Schedule",
        nodeId: "1163:5722",
        stories: [
          {
            file: "sections/event-schedule-section/EventScheduleSection.stories.tsx",
            label: "Event Schedule",
            storyId: "ui-sections-event-schedule--day-one",
          },
        ],
      },
      {
        name: "Booking Link",
        nodeId: "1163:3505",
        stories: [
          {
            file: "sections/calendar-link-section/CalendarLinkSection.stories.tsx",
            label: "Calendar Link",
            storyId: "ui-sections-calendar-link-section--default",
          },
          {
            file: "sections/calendar-link-section/AvailabilityBookingSection.stories.tsx",
            label: "Availability & Booking",
            storyId: "ui-sections-availability-booking--services",
          },
        ],
      },
      {
        name: "Event Detail",
        nodeId: "2346:1095",
        stories: [
          {
            file: "sections/event-detail-section/EventDetailSection.stories.tsx",
            label: "Event Detail",
            storyId: "ui-sections-event-detail--registration",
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
            file: "sections/testimonials-section/TestimonialsSection.stories.tsx",
            label: "Testimonials",
            storyId: "ui-sections-testimonials-section--default",
          },
        ],
      },
      {
        name: "Reviews",
        nodeId: "1163:1910",
        stories: [
          {
            file: "sections/review-section/ReviewSection.stories.tsx",
            label: "Reviews",
            storyId: "ui-sections-review-section--pending-review-queue",
          },
        ],
      },
      {
        name: "Referrals",
        nodeId: "1163:1909",
        stories: [
          {
            file: "sections/referral-section/ReferralSection.stories.tsx",
            label: "Referrals",
            storyId: "ui-sections-referral-section--featured-testimonial",
          },
        ],
      },
      {
        name: "Clients",
        nodeId: "1163:2941",
        stories: [
          {
            file: "sections/clients-section/ClientsSection.stories.tsx",
            label: "Clients",
            storyId: "ui-sections-clients-section--default",
          },
        ],
      },
      {
        name: "Credentials & Recognition",
        nodeId: "1163:2946",
        stories: [
          {
            file: "sections/awards-section/AwardsSection.stories.tsx",
            label: "Awards",
            storyId: "ui-sections-awards-section--certifications-and-licenses",
          },
        ],
      },
      {
        name: "Stats",
        nodeId: "1163:4949",
        stories: [
          {
            file: "sections/stats-section/StatsSection.stories.tsx",
            label: "Stats",
            storyId: "ui-sections-stats-section--default",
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
            file: "sections/fitness-sections/FitnessMetricsSection.stories.tsx",
            label: "Fitness Metrics",
            storyId: "ui-sections-fitness-metrics--summary",
          },
          {
            file: "sections/fitness-sections/FitnessDashboardSection.stories.tsx",
            label: "Daily Progress",
            storyId: "ui-sections-fitness-dashboard--daily-progress",
          },
        ],
      },
      {
        name: "Fitness Agenda",
        nodeId: "1163:5925",
        stories: [
          {
            file: "sections/fitness-sections/FitnessAgendaSection.stories.tsx",
            label: "Fitness Agenda",
            storyId: "ui-sections-fitness-agenda--daily-schedule",
          },
        ],
      },
      {
        name: "Fitness Week",
        nodeId: "1163:5927",
        stories: [
          {
            file: "sections/fitness-sections/FitnessWeekSection.stories.tsx",
            label: "Week Overview",
            storyId: "ui-sections-fitness-week--week-overview",
          },
          {
            file: "sections/fitness-sections/TrainingWeekSelector.stories.tsx",
            label: "Training Week Selector",
            storyId: "ui-sections-training-week-selector--select-day",
          },
        ],
      },
      {
        name: "Workout",
        nodeId: "1163:5926",
        stories: [
          {
            file: "sections/fitness-sections/WorkoutSection.stories.tsx",
            label: "Workout",
            storyId: "ui-sections-workout--exercise-plan",
          },
        ],
      },
      {
        name: "Meal",
        nodeId: "1163:5924",
        stories: [
          {
            file: "sections/fitness-sections/MealSection.stories.tsx",
            label: "Meal",
            storyId: "ui-sections-meal--checklist",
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
            file: "sections/careers-section/CareersSection.stories.tsx",
            label: "Careers",
            storyId: "ui-sections-careers-section--default",
          },
          {
            file: "sections/job-listings/JobListingsPublic.stories.tsx",
            label: "Public Job Listings",
            storyId: "ui-sections-public-job-listings--role-cards",
          },
        ],
      },
      {
        name: "Job Tracker",
        nodeId: "1163:5953",
        stories: [
          {
            file: "sections/job-tracker/JobTracker.stories.tsx",
            label: "Job Tracker",
            storyId: "ui-sections-job-tracker--status-lanes",
          },
        ],
      },
      {
        name: "Role Overview",
        nodeId: "2234:1051",
        stories: [
          {
            file: "sections/role-overview/RoleOverview.stories.tsx",
            label: "Role Overview",
            storyId: "ui-sections-role-overview--open-role",
          },
        ],
      },
      {
        name: "Job Detail",
        nodeId: "2354:5906",
        stories: [
          {
            file: "sections/job-detail/JobDetail.stories.tsx",
            label: "Job Detail",
            storyId: "ui-sections-job-detail--open-role",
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
            file: "sections/assistant-conversation/AssistantConversation.stories.tsx",
            label: "Assistant Conversation",
            storyId: "ui-sections-assistant-conversation--owner-thread",
          },
        ],
      },
      {
        name: "Chat Welcome",
        nodeId: "1928:1457",
        stories: [
          {
            file: "chat/studio-chat-screen/StudioChatScreen.stories.tsx",
            label: "Studio and Visitor welcomes",
            storyId: "ui-chat-studio-chat-screen--empty",
          },
        ],
      },
      {
        name: "AI Prompt Starter",
        nodeId: "1928:1459",
        stories: [
          {
            file: "chat/prompt-starter/PromptStarter.stories.tsx",
            label: "Prompt Starter",
            storyId: "ui-chat-prompt-starter--default",
          },
        ],
      },
    ],
    name: "03.14 · Assistant & Chat",
    nodeId: "1158:6770",
    overview: "AssistantAndChat",
  },
];
