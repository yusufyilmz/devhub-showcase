import { appComparison } from "./section-app-comparisons.mjs";

// One target per archived label, even where multiple artwork/viewport examples use the same
// component. A catalog target proves that the owner can start an editable document only.
const examples = {
  AboutSection: {
    "Field notes": "Field notes",
    "Studio profile": "About studio",
  },
  AccordionSection: {
    Closed: "Accordion section",
    Prototype: "Accordion section",
    Research: "Accordion section",
  },
  AssistantConversation: {
    received: "Visitor conversation",
    sent: "Visitor conversation",
    Visitor: "Visitor conversation",
  },
  BagCheckoutSection: {
    "Basket and payment": "Basket and payment",
    "Inline bag": "Inline basket",
  },
  BlogPost: {
    Carousel: "Photo essay",
    Image: "Studio journal",
    Video: "YouTube video",
  },
  ChapterRow: {
    false: "Course curriculum",
    true: "Course curriculum",
  },
  ChatWelcome: {
    Visitor: "Visitor welcome",
  },
  CollectionGridSection: {
    "Editorial collections": "Editorial collections",
    "Filtered shop grid": "Filtered shop grid",
  },
  ContactFormSection: {
    "Inline inquiry": "Inline inquiry",
    "Project inquiry": "Project inquiry",
  },
  ContactVisitLayout: {
    "Visit and booking": "Availability and booking",
    "Visit details": "Visit details",
  },
  Curriculum: {
    false: "Course curriculum",
    true: "Course curriculum",
  },
  CustomSection: {
    Notebook: "Studio notebook",
    "Specimen board": "Specimen board",
  },
  DailyTasks: {
    "Daily list": "Task planner",
    "Focus session": "Focus session",
    "Task grid": "Task grid",
  },
  EventScheduleSection: {
    1: "Two-day schedule",
    2: "Two-day schedule",
  },
  ExperienceSection: {
    "Career history": "Career history",
    "Role dossier": "Role dossier",
  },
  FAQSection: {
    Reversed: "Reversed FAQ",
    Stacked: "Project FAQ",
    Standard: "FAQ with introduction",
  },
  FeaturesSection: {
    "Product bento": "Features · Product Bento",
    Walkthrough: "Features · Walkthrough",
  },
  FitnessAgenda: {
    "Daily schedule": "Fitness agenda",
    "Workout focus": "Workout focus",
  },
  FitnessMetrics: {
    Dashboard: "Fitness dashboard",
    Summary: "Fitness metrics",
  },
  FitnessWeek: {
    "Training and meals": "Training and meals",
    "Week overview": "Fitness week",
  },
  GalleryGridSection: {
    Cards: "Artwork cards",
    Carousel: "Artwork carousel",
    "Collection showcase": "Collection showcase",
    Gallery: "Gallery grid",
    Masonry: "Artwork masonry",
    "Photography mosaic": "Artwork mosaic",
  },
  HeroLayouts: {
    Countdown: "Countdown hero",
    Editorial: "Editorial hero",
    Photography: "Photography hero",
    "Split image": "Split image hero",
  },
  HeroSection: {
    Default: "Showcase hero",
    "Video or GIF": "Video hero",
  },
  JobListingsPublic: {
    "Compact index": "Public role index",
    "Role cards": "Public role cards",
  },
  Meal: {
    Checklist: "Meal",
  },
  MenuSection: {
    "Featured menu": "Featured menu",
    "Grouped list": "Menu by course",
  },
  Milestone: {
    Column: "Project timeline",
    "Current (proposal)": "Current milestone",
    Row: "Project timeline",
  },
  OfferComparisonSection: {
    link: "Workshop comparison",
    primary: "Workshop comparison",
  },
  PlansSection: {
    "Comparison table": "Plan comparison",
    "Workshop cards": "Workshop plans",
  },
  PostsGridSection: {
    "Featured article": "Featured article",
    "Filtered index": "Filtered index",
    "Issue index": "Issue index",
  },
  PriceTier: {
    Default: "Pricing comparison",
    Featured: "Pricing comparison",
  },
  PricingLayouts: {
    "Event tickets": "Tickets",
    "Service packages": "Service packages",
    "Subscription tiers": "Subscription tiers",
    "Training programmes": "Training programmes",
  },
  Programs: {
    "Featured program": "Featured program",
    "Illustrated grid": "Programs",
  },
  ProjectFacts: {
    Row: "Project facts row",
    Stack: "Project facts stack",
  },
  ProjectsLayouts: {
    "Case index": "Case index",
    "Featured and asymmetric": "Asymmetric gallery",
  },
  ProjectsSection: {
    "Featured project": "Featured project",
    "Project index": "Project index",
  },
  PropertyLayouts: {
    "Search hero": "Search hero",
    "Searchable listings": "Searchable listings",
  },
  ResearchTeachingSection: {
    "Courses by term": "Courses by term",
    "Projects and teaching": "Research and teaching",
  },
  ServiceItem: {
    Card: "Service cards",
    "Disclosure closed": "Service accordion",
    "Disclosure open": "Service accordion",
    List: "Service list",
  },
  ServicesSection: {
    Accordion: "Service accordion",
    Cards: "Service cards",
    Carousel: "Service carousel",
    Gallery: "Service gallery",
    List: "Service list",
    "Numbered editorial": "Numbered services",
    Packages: "Service packages",
    "Service index": "Service index",
    Tabs: "Service tabs",
  },
  ShowcaseSection: {
    Gallery: "Showcase",
    "Homepage feature list": "Features · Walkthrough",
  },
  SkillsRenderers: {
    Accordion: "Skill accordion",
    Cards: "Skill cards",
    List: "Skill list",
  },
  SocialLinksLayouts: {
    Business: "Business links",
    Creator: "Creator links",
    Musician: "Musician links",
  },
  StatsSection: {
    "Metric index": "Metric index",
    "Summary band": "Stats",
  },
  TabsSection: {
    Brief: "Tabbed section",
    Outcome: "Tabbed section",
    Process: "Tabbed section",
  },
  TeamLayouts: {
    Contributors: "Contributors",
    Speakers: "Speaker grid",
  },
  TestimonialsSection: {
    "Project spotlight": "Project spotlight",
    "Quote pair": "Testimonials",
  },
  TextSection: {
    "Pull quote essay": "Pull quote essay",
    "Reading column": "Reading layout",
  },
  TimelineLayouts: {
    Publications: "Publications",
    "Release notes": "Releases",
  },
  TimelineSection: {
    "Current (proposal)": "Current milestone",
  },
  WeeklyPlanner: {
    "Compact agenda": "Compact agenda",
    "Week overview": "Weekly planner",
  },
  Workout: {
    "Exercise plan": "Workout",
    "Working set": "Working set",
  },
};

function compare(component, property, label, entries) {
  const name = examples[component]?.[label];
  if (name) {
    if (!entries.has(name)) throw new Error(`Missing template ${name} for ${component}`);
    if (name === "Video hero") {
      if (!entries.has("GIF hero")) throw new Error("Missing GIF hero");
      return { alternate: "GIF hero", check: "catalog", name };
    }
    return { check: "catalog", name };
  }
  if (
    ["Viewport", "Size", "Specimen", "Crop", "Illustration"].includes(property) ||
    (property === "Layout" && ["Narrow", "Wide"].includes(label))
  )
    return { check: "responsive or artwork" };
  if (component === "FAQItem" || component === "GalleryArtwork" || component === "RoleRow")
    return { check: "interaction" };
  if (component === "TimelineSection" || component === "Milestone")
    return { check: "heading or emphasis" };
  return appComparison(component, property, label);
}

export function assignComparisons(families, mappings, entries) {
  const files = new Map(mappings.map((row) => [row.path, row]));
  const totals = {};
  const used = new Set();
  for (const master of families.flatMap((family) => family.masters)) {
    const row = files.get(master.file);
    const candidates = new Set();
    for (const field of row.properties) {
      for (const choice of field.values) {
        const comparison = compare(master.component, field.property, choice.label, entries);
        choice.comparison = comparison;
        totals[comparison.check] = (totals[comparison.check] ?? 0) + 1;
        if (comparison.name) {
          candidates.add(comparison.name);
          if (comparison.alternate) candidates.add(comparison.alternate);
          used.add(`${master.component}/${choice.label}`);
        }
      }
    }
    master.comparisonTemplates = [...candidates];
  }
  checkUsed(used);
  return totals;
}

function checkUsed(used) {
  for (const [component, labels] of Object.entries(examples)) {
    for (const label of Object.keys(labels))
      if (!used.has(`${component}/${label}`))
        throw new Error(`Stale template mapping for ${component}/${label}`);
  }
}
