import { applyPortfolioTemplate } from "@internal/config/portfolios";
import { createEmptyProfile, type PortfolioTheme } from "@internal/types";

type Example = {
  slug: string;
  name: string;
  title: string;
  company: string;
  category: string;
  summary: string;
  focus: string;
  skills: string[];
  type: "designer" | "consultant" | "engineer";
  theme: PortfolioTheme;
  projects: [string, string, string, string];
  covers: [string, string];
};

// Studio's fictional examples are isolated from the owner lookup and setup flows.
function example(seed: Example) {
  const { slug, type, theme, name, skills, title, company, summary, focus } = seed;
  const href = `/examples/${slug}`;
  const profile = applyPortfolioTemplate(
    {
      ...createEmptyProfile({ email: `${slug}@example.com` }),
      about: [summary, focus],
      appearance: {
        accent: type === "designer" ? "violet" : "emerald",
        defaultTheme: theme === "paper" ? "light" : "dark",
        theme,
      },
      cvLayout: type === "designer" ? "editorial" : "classic",
      cvUrl: `${href}/cv.pdf`,
      experiences: [
        {
          achievements: [focus, seed.projects[1]],
          company,
          companyUrl: "https://example.com",
          end: null,
          id: "current",
          position: title,
          start: "2023-01-01",
        },
      ],
      languages: [{ id: "primary", language: "English", proficiency: "Fluent" }],
      location: "Barcelona, Spain",
      name,
      projects: seed.covers.map((file, i) => ({
        company: i ? "Independent" : company,
        coverImage: `/examples/${file}`,
        description: seed.projects[i * 2 + 1] ?? "",
        experienceId: i ? null : "current",
        id: i ? "second" : "first",
        name: seed.projects[i * 2] ?? "",
        public: true,
        skills: skills.slice(i, i + 3),
        sourceUrl: null,
        url: null,
      })),
      skills: { Expertise: skills },
      summary,
      title,
    },
    type,
  );
  return { category: seed.category, href, profile, slug, theme, type };
}

export const examples = [
  example({
    category: "Thoughtful digital experiences",
    company: "Form Practice",
    covers: ["form-study.svg", "atlas-interface.svg"],
    focus:
      "From early sketches to accessible interfaces, I connect research with a clear visual system.",
    name: "Maya Chen",
    projects: [
      "Form: a calmer workspace",
      "A fictional product concept exploring how focused writing and gentle navigation can make a workspace feel simpler.",
      "Atlas wayfinding",
      "A sample mobile interface that helps visitors explore a place through clear routes and accessible information.",
    ],
    skills: ["Product design", "Research", "Prototyping", "Design systems"],
    slug: "maya-chen",
    summary:
      "I shape digital products around the way people actually think, explore and make decisions.",
    theme: "paper",
    title: "Product & interaction designer",
    type: "designer",
  }),
  example({
    category: "Tools that help teams build",
    company: "Northstar Works",
    covers: ["atlas-interface.svg", "orbit-brand.svg"],
    focus: "My work connects API design, observability and thoughtful developer experience.",
    name: "Avery Morgan",
    projects: [
      "Beacon developer portal",
      "A fictional internal portal that brings service ownership, API guides and deployment status into one place.",
      "Transit API",
      "A sample event API with clear contracts, reliable retries and a small dashboard for understanding failures.",
    ],
    skills: ["TypeScript", "Node.js", "PostgreSQL", "Observability"],
    slug: "avery-morgan",
    summary:
      "I turn complex infrastructure into calm, reliable tools for the people building on it.",
    theme: "studio",
    title: "Platform engineer",
    type: "engineer",
  }),
  example({
    category: "Clear direction for ambitious teams",
    company: "Fieldwork Advisory",
    covers: ["orbit-brand.svg", "form-study.svg"],
    focus:
      "My approach combines discovery, shared decision making and small experiments that make progress visible.",
    name: "Alex Rivera",
    projects: [
      "A shared product direction",
      "A fictional strategy engagement aligning a small team around customer problems and a practical product roadmap.",
      "Discovery toolkit",
      "A sample collection of workshop formats, research prompts and decision records for early product teams.",
    ],
    skills: ["Product strategy", "Facilitation", "Discovery", "Roadmaps"],
    slug: "alex-rivera",
    summary:
      "I help teams turn an ambitious idea into a focused roadmap and a practical next step.",
    theme: "graphite",
    title: "Product strategy consultant",
    type: "consultant",
  }),
] as const;

export function getExample(slug: string) {
  return examples.find((item) => item.slug === slug);
}
