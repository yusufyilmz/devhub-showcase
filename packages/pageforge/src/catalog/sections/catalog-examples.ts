import type { StoryContent } from "./section-content";

// The public UI v1 stories before 57714774 are the source for these additional
// examples. Keep only the authored fields, never preview state or callbacks.
const programs = [
  {
    body: "Native seed, hand tools, one morning.",
    imageUrl: "grove-vase",
    title: "Verge planting",
  },
  { body: "A window box and a season of notes.", imageUrl: "field-window", title: "School kits" },
  {
    body: "Neighbours look after one strip each.",
    imageUrl: "home-house",
    title: "Street adoption",
  },
];

export const archivedExamples = {
  "case-study": {
    description: "A map that suggests the pleasant way, not only the fast one.",
    items: [
      {
        body: "People asked for a nicer walk, but every map treated a walk as a delay to shorten.",
        title: "The challenge",
      },
      {
        body: "We walked the routes ourselves, noted shade, noise and benches, then tested three ways of showing them.",
        title: "The process",
      },
      {
        body: "A calm single map, one suggestion at a time, with the reason written underneath.",
        title: "What came out",
      },
    ],
    title: "Wayfinder, a walking companion",
  },
  courses: {
    description: "Office · Room 4.12 · Thursdays",
    items: [
      { body: "MSc", period: "Autumn", title: "Hydrology for planners" },
      { body: "BSc", period: "Spring", title: "Field methods" },
    ],
    title: "Courses by term",
  },
  "editorial-services": {
    description: "",
    items: [
      { body: "Naming, visual language and guidelines.", title: "Identity" },
      { body: "Websites and product surfaces.", title: "Digital" },
      { body: "Campaigns and art direction.", title: "Direction" },
    ],
    title: "What we do.",
  },
  events: {
    description: "A selection of public events from the studio.",
    items: [
      { body: "Main hall", period: "19 Dec 2026 · 10:00 CET", title: "Fieldwork in public space" },
      { body: "Online", period: "22 Dec 2026 · 16:00 CET", title: "Open studio review" },
    ],
    title: "Upcoming events",
  },
  "featured-program": { description: "", items: programs, title: "What we do" },
  languages: {
    description: "",
    items: [
      { body: "Native", title: "Turkish" },
      { body: "Fluent", title: "English" },
      { body: "Intermediate", title: "Spanish" },
    ],
    title: "Languages",
  },
  programs: { description: "", items: programs, title: "What we do" },
  research: {
    description: "",
    items: [
      { body: "A shared sensor network with two municipalities.", title: "Street Gauges" },
      { body: "Oral histories of past floods.", title: "Water Memory" },
    ],
    title: "Current projects",
  },
  "service-cards": {
    description: "Independent support for teams working on public services.",
    items: [
      {
        body: "Interviews and usability testing for public services, with a practical research brief your team can use to decide what to design next.",
        title: "Design research",
      },
      { body: "Illustrated reports, guides, and publication systems.", title: "Editorial design" },
    ],
    title: "Design services",
  },
  "service-index": {
    description: "Choose individual services for the ceremony, dinner or reception.",
    items: [
      {
        body: "Seasonal stems, collected the next morning.",
        period: "Flowers",
        title: "Arches, tables and arms",
      },
      {
        body: "Set before the first guest, cleared after the last.",
        period: "Tables",
        title: "Linen, candles and place cards",
      },
      { body: "Run sheet and supplier contact.", period: "Timing", title: "One lead on the day" },
      { body: "By proposal.", period: "Planning", title: "From venue search to last dance" },
    ],
    title: "À la carte services",
  },
  "service-packages": {
    description: "",
    items: [
      {
        body: "Coordination only",
        details: ["Run sheet", "Supplier contact", "One lead on site"],
        title: "The day",
        value: "from €600",
      },
      {
        body: "Dinner, styled",
        details: ["Flowers and linen", "Candles and place cards", "Set up and clear"],
        title: "The table",
        value: "from €1,400",
      },
      {
        body: "Planning to last dance",
        details: ["Venue search", "Styling", "Two leads on site"],
        title: "The whole thing",
        value: "by proposal",
      },
    ],
    title: "Three ways to hand it over",
  },
  // This public trainer starter is independent of every private training log.
  "trainer-programs": {
    description: "Personal strength coaching for beginners and returning lifters.",
    items: [
      {
        body: "One-to-one sessions cover movement basics and a take-home routine.",
        title: "Starter sessions",
      },
      {
        body: "Request a consultation to confirm a time. This page does not reserve sessions.",
        title: "Availability to confirm",
        url: "https://example.com/consultation",
      },
    ],
    title: "Northline Training",
  },
  "weekly-sessions": {
    description: "Recurring studio sessions with organizer-supplied availability.",
    items: [
      {
        body: "Available",
        period: "Mon · 09:30",
        title: "Fieldwork introduction for new studio members",
      },
      { body: "Few places", period: "Tue · 11:00", title: "Project review" },
      { body: "Waitlist", period: "Wed · 14:00", title: "Open workshop" },
      { body: "Full", period: "Fri · 15:30", title: "Studio practice" },
    ],
    title: "Weekly sessions",
  },
} satisfies Record<string, StoryContent>;
