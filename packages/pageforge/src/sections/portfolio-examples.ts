import type { StoryContent } from "./section-content";

// The portfolio examples come from the corresponding UI-v1 stories at 6131d196.
// File, contact and image permissions never cross over from a story to a site.
const atlas = {
  body: "A searchable archive for a local design studio.",
  imageUrl: "atlas-interface",
  title: "The Atlas archive",
  url: "https://example.com/archive",
};
const projectSet = [
  ["Wayfinder, a walking companion", "App · 2026"],
  ["Night Programme", "Print · 2025"],
  ["Ledger for small studios", "Web · 2025"],
  ["Corner Press", "Identity · 2024"],
] as const;
const selectedWork = {
  description: "",
  items: projectSet.map(([title, value]) => ({ body: "", imageUrl: "project", title, value })),
  title: "Selected work",
};
const roles = [
  {
    body: "Research tools, shared frontend systems and library integrations.",
    period: "June 2023 – Present",
    title: "Software Engineer III",
    value: "Atlas Studio",
  },
  {
    body: "Product engineering, content tooling and publishing workflows.",
    period: "April 2020 – May 2023",
    title: "Senior Software Engineer",
    value: "North Press",
  },
];
const skills = {
  description: "",
  items: [
    {
      body: "",
      details: ["Prototyping", "Interaction design", "Design systems"],
      title: "Interfaces",
    },
    { body: "", details: ["Interviews", "Usability testing", "Synthesis"], title: "Research" },
    { body: "", details: ["TypeScript", "React", "Accessibility"], title: "Frontend" },
    { body: "", details: ["Documentation", "Quality checks", "Collaboration"], title: "Delivery" },
  ],
  title: "Skills",
};

export const portfolioExamples = {
  "about-editorial": {
    description: "I’m Alex, an independent designer working on public-interest projects.",
    items: [
      {
        body: "I start with interviews and test prototypes with the people who will use them.",
        imageUrl: "atlas-interface",
        title: "How I work",
        value: "Atlas / Interface study",
      },
    ],
    title: "About my practice",
  },
  "about-personal": {
    description: "I design clear, accessible tools for public-interest teams.",
    items: [
      {
        body: "I work with cultural organizations and research teams.",
        imageUrl: "portrait",
        title: "Independent designer",
        value: "Barcelona, Spain",
      },
    ],
    title: "Alex Morgan",
  },
  "asymmetric-gallery": selectedWork,
  "career-history": { description: "", items: roles, title: "Experience" },
  "case-index": {
    description: "",
    items: [
      { body: "Identity, packaging", period: "2026", title: "Harbor Coffee" },
      { body: "Campaign system", period: "2025", title: "Late Hour Radio" },
      { body: "Product design", period: "2025", title: "Paper Kite" },
      { body: "Wayfinding, print", period: "2024", title: "City Kitchen Week" },
    ],
    title: "Case index",
  },
  contributors: {
    description: "",
    items: Array.from({ length: 9 }, (_, index) => ({
      body: "",
      title: `Contributor ${index + 1}`,
    })),
    title: "Contributors",
  },
  diploma: {
    description: "North Design School",
    items: [
      {
        body: "Studied accessible design for public services.",
        period: "September 2020 – June 2022",
        title: "MA in Interaction Design",
        url: "https://example.com/design-school",
      },
    ],
    title: "Education",
  },
  "featured-collection": selectedWork,
  "featured-project": {
    description: "Atlas Studio · Product designer",
    items: [atlas],
    title: "Featured project",
  },
  "field-notes": {
    description: "Field notes / Design practice",
    items: [
      {
        body: "Talk with the people who will use the service.",
        period: "Listen",
        title: "Start with interviews",
      },
      {
        body: "Turn one early finding into a small, testable design.",
        period: "Make",
        title: "Prototype the idea",
      },
      { body: "Watch someone use the prototype.", period: "Refine", title: "Test in context" },
    ],
    title: "Good design starts in the field.",
  },
  "hero-editorial": {
    description:
      "I design calm interfaces for busy products, then build them in React with the same care.",
    items: [
      { body: "Lisbon", title: "Based in" },
      { body: "Product · Web", title: "Focus" },
      { body: "From March", title: "Available" },
    ],
    title: "Designer who ships the front end.",
  },
  "hero-photography": {
    description: "2025 · 18 photographs",
    options: { mediaUrl: "photo-peaks" },
    title: "Night altitude — a series",
  },
  "hero-showcase": {
    description: "Research-led design for libraries, cultural spaces, and civic organizations.",
    items: [{ ...atlas, url: "https://example.com/projects" }],
    title: "Design for public life",
  },
  "hero-split": {
    description: "Coaching for people who sit too much and want to keep up.",
    title: "Strong for the things you actually do.",
  },
  "hero-summary": {
    description: "I design clear, accessible tools for public-interest teams.",
    items: [atlas],
    title: "Alex Morgan",
  },
  "project-index": {
    description: "Tools and projects I’ve helped build.",
    items: [
      {
        body: "Design system, page creation and an evolving product workspace.",
        title: "MyDevStudio",
      },
      {
        body: "Reusable website sections, editor workflows and publishing.",
        title: "PageForge",
        value: "Independent",
      },
      { body: "Fitness and nutrition workspace.", title: "MyFitness" },
    ],
    title: "Selected work",
  },
  publications: {
    description: "",
    items: [
      {
        body: "Journal of Sample Urban Studies, 14(2), 201–224",
        period: "2025",
        title: "Where the water waits: informal drainage practices in three harbour neighbourhoods",
      },
      {
        body: "Proceedings of the Sample Conference on Resilient Cities",
        period: "2024",
        title: "Low-cost water-level sensing for street-scale decisions",
      },
      {
        body: "Sample Review of Planning, 9(1), 33–51",
        period: "2022",
        title: "Listening before modelling: residents as sources in flood mapping",
      },
    ],
    title: "Selected publications",
  },
  releases: {
    description: "",
    items: [
      { body: "Sample · November", period: "v0.4.0", title: "Retry with back-off" },
      { body: "Sample · September", period: "v0.3.1", title: "Fixes a lost job on restart" },
      { body: "Sample · July", period: "v0.3.0", title: "Scheduled jobs" },
    ],
    title: "Releases",
  },
  "role-dossier": {
    description: "",
    items: roles.map(({ value, title, body, period }, index) => ({
      body,
      details: index === 0 ? [atlas.title, atlas.body] : undefined,
      period,
      title: `${value} · ${title}`,
    })),
    title: "Experience",
  },
  "skill-accordion": skills,
  "skill-cards": skills,
  "skill-groups": {
    description: "",
    items: [
      {
        body: "",
        details: [
          "React",
          "Next.js (App Router)",
          "TypeScript",
          "JavaScript",
          "Redux",
          "Zustand",
          "MUI",
          "Tailwind CSS",
          "SSR",
          "Micro-frontends",
          "Design systems",
        ],
        title: "Frontend",
      },
      {
        body: "",
        details: [
          "Node.js",
          "REST APIs",
          ".NET/C#",
          "Prisma",
          "PostgreSQL",
          "MSSQL",
          "MongoDB",
          "Redis",
          "Kafka.js",
          "BigQuery",
          "ETL",
        ],
        title: "Backend & data",
      },
      {
        body: "",
        details: [
          "Dify",
          "AI-assisted workflows",
          "Slack APIs",
          "Google Ads APIs",
          "Automated notifications",
        ],
        title: "AI & integrations",
      },
      {
        body: "",
        details: [
          "Monorepos",
          "Turborepo",
          "Docker",
          "Kubernetes",
          "AWS",
          "Google Cloud",
          "GitHub Actions",
          "CI/CD",
          "Storybook",
          "Chromatic",
          "Jest",
          "React Testing Library",
          "Playwright",
          "Cypress",
        ],
        title: "Platform & quality",
      },
    ],
    title: "Skills by category",
  },
  "skill-list": skills,
  speakers: {
    description: "",
    items: [
      { body: "", title: "Selin Ata", value: "Urban researcher" },
      { body: "", title: "Marco Reyes", value: "Product engineer" },
      { body: "", title: "Ines Koroma", value: "Civic designer" },
      { body: "", title: "Tuna Berk", value: "Landscape architect" },
    ],
    title: "Speakers",
  },
} satisfies Record<string, StoryContent>;
