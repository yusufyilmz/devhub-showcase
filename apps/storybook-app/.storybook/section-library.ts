type SectionStory = {
  label: string;
  storyId: string;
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
            label: "Heading",
            storyId: "pageforge-portfolio-section-examples--heading",
          },
        ],
      },
      {
        name: "Rich Text",
        nodeId: "1161:1484",
        stories: [
          {
            label: "Text",
            storyId: "pageforge-portfolio-section-examples--text",
          },
          {
            label: "Pull quote essay",
            storyId: "pageforge-portfolio-section-examples--text-pull-quote",
          },
        ],
      },
      {
        name: "Accordion Section",
        nodeId: "1163:4946",
        stories: [
          {
            label: "Accordion",
            storyId: "pageforge-portfolio-section-examples--accordion",
          },
        ],
      },
      {
        name: "Tabbed Section",
        nodeId: "1163:4948",
        stories: [
          {
            label: "Tabs",
            storyId: "pageforge-portfolio-section-examples--tabs",
          },
        ],
      },
      {
        name: "Custom Content",
        nodeId: "1163:4947",
        stories: [
          {
            label: "Custom",
            storyId: "pageforge-portfolio-section-examples--custom",
          },
          {
            label: "Specimen board",
            storyId: "pageforge-portfolio-section-examples--custom-specimen-board",
          },
          { label: "Notebook", storyId: "pageforge-portfolio-section-examples--custom-notebook" },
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
            label: "Services",
            storyId: "pageforge-portfolio-section-examples--services",
          },
          {
            label: "Service index",
            storyId: "pageforge-portfolio-section-examples--services-index",
          },
          { label: "Packages", storyId: "pageforge-portfolio-section-examples--services-packages" },
          {
            label: "Editorial list",
            storyId: "pageforge-portfolio-section-examples--services-editorial",
          },
        ],
      },
      {
        name: "Features",
        nodeId: "1163:4951",
        stories: [
          {
            label: "Features",
            storyId: "pageforge-portfolio-section-examples--features",
          },
          {
            label: "Walkthrough",
            storyId: "pageforge-portfolio-section-examples--features-walkthrough",
          },
          { label: "Bento grid", storyId: "pageforge-portfolio-section-examples--features-bento" },
        ],
      },
      {
        name: "Pricing & Plans",
        nodeId: "2135:847",
        stories: [
          {
            label: "Pricing",
            storyId: "pageforge-portfolio-section-examples--pricing",
          },
          {
            label: "Plan comparison",
            storyId: "pageforge-portfolio-section-examples--pricing-comparison",
          },
          {
            label: "Plans",
            storyId: "pageforge-portfolio-section-examples--plans",
          },
          {
            label: "Plans · Plan comparison",
            storyId: "pageforge-portfolio-section-examples--plans-comparison",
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
            label: "Hero",
            storyId: "pageforge-portfolio-section-examples--hero",
          },
          {
            label: "Cinematic background",
            storyId: "pageforge-portfolio-section-examples--hero-cinematic",
          },
          {
            label: "Full-width image",
            storyId: "pageforge-portfolio-section-examples--hero-cover",
          },
          {
            label: "Centered introduction",
            storyId: "pageforge-portfolio-section-examples--hero-centered",
          },
          {
            label: "About Hero",
            storyId: "pageforge-portfolio-section-examples--about-hero",
          },
          {
            label: "Introduction and artwork",
            storyId: "pageforge-portfolio-section-examples--about-hero-split",
          },
        ],
      },
      {
        name: "About",
        nodeId: "2135:849",
        stories: [
          {
            label: "About",
            storyId: "pageforge-portfolio-section-examples--about",
          },
          {
            label: "Field notes",
            storyId: "pageforge-portfolio-section-examples--about-field-notes",
          },
          {
            label: "Editorial profile",
            storyId: "pageforge-portfolio-section-examples--about-editorial",
          },
          {
            label: "About Me",
            storyId: "pageforge-portfolio-section-examples--about-me",
          },
        ],
      },
      {
        name: "Profile",
        nodeId: "1161:1482",
        stories: [
          {
            label: "Profile",
            storyId: "pageforge-portfolio-section-examples--profile",
          },
        ],
      },
      {
        name: "Team",
        nodeId: "1161:1483",
        stories: [
          {
            label: "Team",
            storyId: "pageforge-portfolio-section-examples--team",
          },
        ],
      },
      {
        name: "Summary",
        nodeId: "1163:1917",
        stories: [
          {
            label: "Summary",
            storyId: "pageforge-portfolio-section-examples--summary",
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
            label: "Projects",
            storyId: "pageforge-portfolio-section-examples--projects",
          },
          {
            label: "Portfolio Projects",
            storyId: "pageforge-portfolio-section-examples--portfolio-projects",
          },
        ],
      },
      {
        name: "Case Study",
        nodeId: "1163:2947",
      },
      {
        name: "Experience",
        nodeId: "2135:851",
        stories: [
          {
            label: "Experience",
            storyId: "pageforge-portfolio-section-examples--experience",
          },
          {
            label: "Work Experience",
            storyId: "pageforge-portfolio-section-examples--work-experience",
          },
        ],
      },
      {
        name: "Education",
        nodeId: "2135:852",
        stories: [
          {
            label: "Education",
            storyId: "pageforge-portfolio-section-examples--education",
          },
          {
            label: "Studies",
            storyId: "pageforge-portfolio-section-examples--studies",
          },
        ],
      },
      {
        name: "Skills & Expertise",
        nodeId: "2135:853",
        stories: [
          {
            label: "Skills",
            storyId: "pageforge-portfolio-section-examples--skills",
          },
          {
            label: "Technical Skills",
            storyId: "pageforge-portfolio-section-examples--technical-skills",
          },
        ],
      },
      {
        name: "Languages",
        nodeId: "1163:1911",
        stories: [
          {
            label: "Languages",
            storyId: "pageforge-portfolio-section-examples--languages",
          },
        ],
      },
      {
        name: "Downloads",
        nodeId: "1163:1912",
        stories: [
          {
            label: "CV",
            storyId: "pageforge-portfolio-section-examples--cv",
          },
        ],
      },
      {
        name: "Timeline",
        nodeId: "1163:4431",
        stories: [
          {
            label: "Timeline",
            storyId: "pageforge-portfolio-section-examples--timeline",
          },
        ],
      },
      {
        name: "Project facts · Case study",
        nodeId: "2247:3284",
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
            label: "Showcase",
            storyId: "pageforge-portfolio-section-examples--showcase",
          },
        ],
      },
      {
        name: "Gallery",
        nodeId: "1163:2942",
        stories: [
          {
            label: "Gallery Grid",
            storyId: "pageforge-portfolio-section-examples--gallery-grid",
          },
        ],
      },
      {
        name: "Video",
        nodeId: "2135:854",
        stories: [
          {
            label: "Video",
            storyId: "pageforge-portfolio-section-examples--video",
          },
          {
            label: "YouTube",
            storyId: "pageforge-portfolio-section-examples--youtube",
          },
        ],
      },
      {
        name: "Social Feed",
        nodeId: "2135:855",
        stories: [
          {
            label: "Instagram",
            storyId: "pageforge-portfolio-section-examples--instagram",
          },
          {
            label: "Pinterest",
            storyId: "pageforge-portfolio-section-examples--pinterest",
          },
        ],
      },
      {
        name: "Posts Grid",
        nodeId: "1163:2951",
        stories: [
          {
            label: "Posts Grid",
            storyId: "pageforge-portfolio-section-examples--posts-grid",
          },
        ],
      },
      {
        name: "Article Content",
        nodeId: "1163:2948",
      },
      {
        name: "Article intro · Reading layout",
        nodeId: "2233:2102",
      },
      {
        name: "Blog Post",
        nodeId: "2293:843",
        stories: [
          {
            label: "Blog Page",
            storyId: "pageforge-portfolio-section-examples--blog-page",
          },
          {
            label: "Featured story",
            storyId: "pageforge-portfolio-section-examples--blog-featured",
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
            label: "Contact Info",
            storyId: "pageforge-portfolio-section-examples--contact-info",
          },
          {
            label: "Visit details",
            storyId: "pageforge-portfolio-section-examples--contact-visit-details",
          },
          {
            label: "Visit and booking",
            storyId: "pageforge-portfolio-section-examples--contact-visit-booking",
          },
          {
            label: "Location and opening hours",
            storyId: "pageforge-portfolio-section-examples--contact-location-hours",
          },
          {
            label: "Map",
            storyId: "pageforge-portfolio-section-examples--location-map",
          },
        ],
      },
      {
        name: "Contact Form",
        nodeId: "1163:3508",
        stories: [
          {
            label: "Contact Form",
            storyId: "pageforge-portfolio-section-examples--contact-form",
          },
          {
            label: "Contact details and form",
            storyId: "pageforge-portfolio-section-examples--contact-split",
          },
        ],
      },
      {
        name: "CTA",
        nodeId: "1163:3501",
        stories: [
          {
            label: "CTA",
            storyId: "pageforge-portfolio-section-examples--cta",
          },
        ],
      },
      {
        name: "Newsletter",
        nodeId: "1163:3509",
        stories: [
          {
            label: "Newsletter",
            storyId: "pageforge-portfolio-section-examples--newsletter",
          },
        ],
      },
      {
        name: "Social Links",
        nodeId: "1163:4430",
        stories: [
          {
            label: "Social Links",
            storyId: "pageforge-portfolio-section-examples--social-links",
          },
        ],
      },
      {
        name: "Announcement",
        nodeId: "1163:5721",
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
      },
      {
        name: "Research & Teaching",
        nodeId: "2012:987",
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
            label: "FAQ",
            storyId: "pageforge-portfolio-section-examples--faq",
          },
          {
            label: "Questions on the left",
            storyId: "pageforge-portfolio-section-examples--faq-reversed",
          },
          {
            label: "Centered questions",
            storyId: "pageforge-portfolio-section-examples--faq-stacked",
          },
        ],
      },
      {
        name: "How To",
        nodeId: "1163:4429",
        stories: [
          {
            label: "How To",
            storyId: "pageforge-portfolio-section-examples--how-to",
          },
          {
            label: "Scroll orbit",
            storyId: "pageforge-portfolio-section-examples--how-to-scroll-orbit",
          },
        ],
      },
      {
        name: "Quickstart",
        nodeId: "1161:1487",
        stories: [
          {
            label: "Quickstart",
            storyId: "pageforge-portfolio-section-examples--quickstart",
          },
        ],
      },
      {
        name: "Legal Text",
        nodeId: "1161:1485",
        stories: [
          {
            label: "Legal Text",
            storyId: "pageforge-portfolio-section-examples--legal-text",
          },
        ],
      },
      {
        name: "Table of Contents",
        nodeId: "1161:1486",
        stories: [
          {
            label: "Table Of Contents",
            storyId: "pageforge-portfolio-section-examples--table-of-contents",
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
            label: "Dashboard",
            storyId: "pageforge-portfolio-section-examples--dashboard",
          },
        ],
      },
      {
        name: "Calendar",
        nodeId: "2135:856",
        stories: [
          {
            label: "Calendar",
            storyId: "ui-planning-event-calendar--week-view",
          },
        ],
      },
      {
        name: "Task Planner",
        nodeId: "2135:857",
      },
      {
        name: "Board Collection",
        nodeId: "1163:5684",
        stories: [
          {
            label: "Board Collection",
            storyId: "trello-src-components-pages-trelloboarddirectory--open-boards",
          },
        ],
      },
      {
        name: "Kanban Board",
        nodeId: "2135:858",
        stories: [
          {
            label: "Kanban Board",
            storyId: "ui-planning-board-board-column--interactive-board",
          },
        ],
      },
      {
        name: "Reminders",
        nodeId: "1163:5928",
      },
      {
        name: "Notifications",
        nodeId: "2361:1355",
        stories: [
          {
            label: "Notifications",
            storyId: "ui-socials-notifications--default",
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
            label: "Shop Items",
            storyId: "pageforge-portfolio-section-examples--shop-items",
          },
        ],
      },
      {
        name: "Product Detail",
        nodeId: "1163:5719",
      },
      {
        name: "Collection Grid",
        nodeId: "1163:5720",
      },
      {
        name: "Menu",
        nodeId: "1163:3507",
        stories: [
          {
            label: "Menu",
            storyId: "pageforge-portfolio-section-examples--menu",
          },
        ],
      },
      {
        name: "Property Listings",
        nodeId: "1163:4423",
        stories: [
          {
            label: "Property",
            storyId: "pageforge-portfolio-section-examples--property",
          },
        ],
      },
      {
        name: "Cart & Checkout",
        nodeId: "1993:909",
      },
      {
        name: "Order Summary",
        nodeId: "2057:1003",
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
      },
      {
        name: "Event Schedule",
        nodeId: "1163:5722",
      },
      {
        name: "Booking Link",
        nodeId: "1163:3505",
        stories: [
          {
            label: "Calendar Link",
            storyId: "pageforge-portfolio-section-examples--calendar-link",
          },
        ],
      },
      {
        name: "Event Detail",
        nodeId: "2346:1095",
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
            label: "Testimonials",
            storyId: "pageforge-portfolio-section-examples--testimonials",
          },
          {
            label: "Project spotlight",
            storyId: "pageforge-portfolio-section-examples--testimonials-project-spotlight",
          },
          {
            label: "Quote pair",
            storyId: "pageforge-portfolio-section-examples--testimonials-quote-pair",
          },
        ],
      },
      {
        name: "Reviews",
        nodeId: "1163:1910",
        stories: [
          {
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
            label: "Referrals",
            storyId: "pageforge-portfolio-section-examples--referrals",
          },
        ],
      },
      {
        name: "Clients",
        nodeId: "1163:2941",
        stories: [
          {
            label: "Clients",
            storyId: "pageforge-portfolio-section-examples--clients",
          },
        ],
      },
      {
        name: "Credentials & Recognition",
        nodeId: "1163:2946",
        stories: [
          {
            label: "Awards",
            storyId: "pageforge-portfolio-section-examples--awards",
          },
          {
            label: "Certifications and licenses",
            storyId: "pageforge-portfolio-section-examples--awards-certifications",
          },
        ],
      },
      {
        name: "Stats",
        nodeId: "1163:4949",
        stories: [
          {
            label: "Stats",
            storyId: "pageforge-portfolio-section-examples--stats",
          },
          {
            label: "Summary band",
            storyId: "pageforge-portfolio-section-examples--stats-summary-band",
          },
          {
            label: "Metric index",
            storyId: "pageforge-portfolio-section-examples--stats-metric-index",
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
      },
      {
        name: "Fitness Agenda",
        nodeId: "1163:5925",
        stories: [
          {
            label: "Fitness Agenda",
            storyId: "ui-planning-review--fitness",
          },
        ],
      },
      {
        name: "Fitness Week",
        nodeId: "1163:5927",
      },
      {
        name: "Workout",
        nodeId: "1163:5926",
      },
      {
        name: "Meal",
        nodeId: "1163:5924",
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
            label: "Careers",
            storyId: "pageforge-portfolio-section-examples--careers",
          },
          {
            label: "Open roles",
            storyId: "pageforge-portfolio-section-examples--careers-openings",
          },
        ],
      },
      {
        name: "Job Tracker",
        nodeId: "1163:5953",
        stories: [
          {
            label: "Job Tracker",
            storyId: "pageforge-src-editor-portfolio-jobs-jobsdashboard--empty",
          },
        ],
      },
      {
        name: "Role overview",
        nodeId: "2234:1051",
      },
      {
        name: "Job Detail",
        nodeId: "2354:5906",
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
            label: "Assistant Conversation",
            storyId: "assistant-src-studio-ui-studiochat--review-and-save",
          },
        ],
      },
      {
        name: "Chat Welcome",
        nodeId: "1928:1457",
        stories: [
          {
            label: "Chat Welcome",
            storyId: "assistant-src-studio-ui-studiochat--welcome",
          },
        ],
      },
      {
        name: "AI Prompt Starter",
        nodeId: "1928:1459",
        stories: [
          {
            label: "AI Prompt Starter",
            storyId: "ui-chat-chat-starters--default",
          },
        ],
      },
    ],
    name: "03.14 · Assistant & Chat",
    nodeId: "1158:6770",
    overview: "AssistantAndChat",
  },
];
