import { applyPortfolioTemplate } from "@shared/config";
import type {
  PortfolioLanguage,
  PortfolioProfile,
  PortfolioTheme,
  PortfolioType,
} from "@shared/types";

type Seed = {
  slug: string;
  name: string;
  title: string;
  category: string;
  type: PortfolioType;
  theme: PortfolioTheme;
  summary: string;
  focus: string;
  company: string;
  skills: string[];
  projects: [string, string, string, string];
  language?: PortfolioLanguage;
  covers?: [string, string];
};
export type PortfolioExample = {
  slug: string;
  category: string;
  profile: PortfolioProfile;
  covers: Record<string, string>;
};
function sampleCvLayout(type: PortfolioType) {
  if (type === "designer" || type === "creator") return "editorial";
  return type === "minimal" ? "compact" : "classic";
}
// biome-ignore lint/complexity/noExcessiveCognitiveComplexity: This is a function that generates a portfolio example>
function example(seed: Seed): PortfolioExample {
  const language = seed.language ?? "en";
  const defaultTheme = ["paper", "bloom"].includes(seed.theme) ? "light" : "dark";
  return {
    category: seed.category,
    covers: {
      first: seed.covers?.[0] ?? "atlas-interface.svg",
      second: seed.covers?.[1] ?? "orbit-brand.svg",
    },
    profile: {
      about: [seed.summary, seed.focus],
      appearance: {
        accent:
          seed.type === "designer" || seed.type === "creator"
            ? "violet"
            : seed.type === "trainer"
              ? "cyan"
              : "emerald",
        defaultTheme: defaultTheme,
        theme: seed.theme,
      },
      cvLanguage: language,
      cvLayout: sampleCvLayout(seed.type),
      cvUrl: "/cv.pdf",
      education: [],
      email: `${seed.slug}@example.com`,
      experiences: [
        {
          achievements: [seed.focus, seed.projects[1]],
          company: seed.company,
          companyUrl: "https://example.com",
          end: null,
          id: "current",
          position: seed.title,
          start: "2023-01-01",
        },
      ],
      github: "",
      languages: [
        {
          id: "primary",
          language: language === "es" ? "Español" : language === "tr" ? "Türkçe" : "English",
          proficiency: language === "es" ? "Fluido" : language === "tr" ? "Ana dil" : "Fluent",
        },
      ],
      linkedin: "",
      location: "Barcelona, Spain",
      name: seed.name,
      phone: "",
      portfolioLanguage: language,
      portfolioType: seed.type,
      projects: [
        {
          company: seed.company,
          description: seed.projects[1],
          experienceId: "current",
          id: "first",
          name: seed.projects[0],
          public: true,
          skills: seed.skills.slice(0, 3),
          sourceUrl: null,
          url: null,
        },
        {
          company: "Independent",
          description: seed.projects[3],
          experienceId: null,
          id: "second",
          name: seed.projects[2],
          public: true,
          skills: seed.skills.slice(1, 4),
          sourceUrl: null,
          url: null,
        },
      ],
      skills: {
        [language === "es" ? "Especialidades" : language === "tr" ? "Uzmanlık" : "Expertise"]:
          seed.skills,
      },
      summary: seed.summary,
      templateChosen: true,
      title: seed.title,
      website: "",
    },
    slug: seed.slug,
  };
}
export const portfolioExamples: PortfolioExample[] = [
  example({
    category: "Tools that help teams build",
    company: "Northstar Works",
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
    category: "Clear direction for ambitious teams",
    company: "Fieldwork Advisory",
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
  example({
    category: "Ideas with room to breathe",
    company: "Margin Notes",
    focus:
      "My process starts with careful listening, thoughtful research and an edit that makes the idea clearer.",
    name: "Jamie Reed",
    projects: [
      "The shape of a working day",
      "A fictional essay series about attention, everyday tools and the small habits that shape creative work.",
      "A field guide to listening",
      "A sample editorial guide for planning interviews, asking useful questions and making space for different perspectives.",
    ],
    skills: ["Writing", "Editing", "Interviews", "Research"],
    slug: "jamie-reed",
    summary: "I write about the everyday places where technology, culture and human choices meet.",
    theme: "paper",
    title: "Writer & editorial researcher",
    type: "minimal",
  }),
  example({
    category: "Accessible interfaces, in Turkish",
    company: "Kuzey Atölye",
    focus:
      "Tasarım ve mühendislik arasında ortak bir dil kurarak tutarlı kullanıcı deneyimleri geliştiriyorum.",
    language: "tr",
    name: "Samir Kaya",
    projects: [
      "Bileşen kütüphanesi",
      "Kurgusal bir ürün ekibi için erişilebilir bileşenler, kullanım örnekleri ve tasarım ilkeleri.",
      "Kent rehberi",
      "Bir şehri keşfetmeyi kolaylaştıran, mobil kullanıma uygun örnek bir arayüz çalışması.",
    ],
    skills: ["React", "TypeScript", "Erişilebilirlik", "Tasarım sistemleri"],
    slug: "samir-kaya",
    summary: "Karmaşık ürünleri anlaşılır, erişilebilir ve bakımı kolay arayüzlere dönüştürüyorum.",
    theme: "graphite",
    title: "Frontend mühendisi",
    type: "engineer",
  }),
  example({
    category: "Identity with a playful edge",
    company: "Little Orbit Studio",
    covers: ["orbit-brand.svg", "signal-cover.svg"],
    focus:
      "My practice moves between typography, color, digital experiences and the details that hold an identity together.",
    name: "Luna Ortiz",
    projects: [
      "Orbit: an independent identity",
      "A fictional visual identity for a creative studio, built around playful shapes and a confident typographic voice.",
      "Signal editorial",
      "A sample publication concept exploring rhythm, contrast and a flexible system for digital stories.",
    ],
    skills: ["Brand identity", "Art direction", "Typography", "Digital design"],
    slug: "luna-ortiz",
    summary:
      "I build expressive identities that connect a clear idea with a memorable visual world.",
    theme: "bloom",
    title: "Visual designer & art director",
    type: "designer",
  }),
  example({
    category: "Making good ideas work in practice",
    company: "Common Ground Partners",
    focus:
      "I bring people together around useful processes, shared responsibilities and practical delivery habits.",
    name: "Deniz Arslan",
    projects: [
      "A clearer delivery rhythm",
      "A fictional operating model for a distributed team, with clear priorities and lightweight decision records.",
      "Better handoffs",
      "A sample service blueprint that makes dependencies, ownership and communication easier to understand.",
    ],
    skills: ["Operations", "Delivery", "Process design", "Team facilitation"],
    slug: "deniz-arslan",
    summary:
      "I help growing teams make their work clearer, their handoffs smoother and their next decision easier.",
    theme: "studio",
    title: "Operations & delivery consultant",
    type: "consultant",
  }),
  example({
    category: "Research and writing, in Spanish",
    company: "Estudio Trama",
    focus:
      "Conecto entrevistas, lectura crítica y escritura clara para acercar ideas complejas a nuevos públicos.",
    language: "es",
    name: "Sofía Marín",
    projects: [
      "Aprender en comunidad",
      "Un estudio ficticio sobre los espacios y las conversaciones que facilitan el aprendizaje compartido.",
      "Cuadernos de campo",
      "Una colección de ejemplo que transforma notas de investigación en historias accesibles y bien contextualizadas.",
    ],
    skills: ["Investigación", "Entrevistas", "Divulgación", "Escritura"],
    slug: "sofia-marin",
    summary:
      "Investigo cómo las personas aprenden, colaboran y dan sentido a los cambios que las rodean.",
    theme: "bloom",
    title: "Investigadora y divulgadora",
    type: "minimal",
  }),
  example({
    category: "Coaching that fits a real week",
    company: "Northline Coaching",
    focus:
      "Each program starts with a clear goal, a weekly plan and check-ins that keep progress visible.",
    name: "Priya Shah",
    projects: [
      "Twelve-week strength block",
      "A fictional coaching program for people returning to the gym, with simple sessions and recovery notes.",
      "Desk-to-deadlift",
      "A sample beginner plan that builds a lifting habit around a normal work week.",
    ],
    skills: ["Strength coaching", "Program design", "Mobility", "Habit building"],
    slug: "priya-shah",
    summary: "I help busy people get stronger with plans they can actually keep.",
    theme: "studio",
    title: "Strength coach",
    type: "trainer",
  }),
  example({
    category: "Language practice with a plan",
    company: "Studio Voss",
    focus:
      "Lessons mix conversation, short writing tasks and a review of what stuck from the last session.",
    name: "Elena Voss",
    projects: [
      "Conversation studio",
      "A fictional tutoring series for professionals who need confident spoken English in meetings.",
      "Writing clinic",
      "A sample set of short assignments that turn rough drafts into clearer messages.",
    ],
    skills: ["Tutoring", "Conversation", "Lesson design", "Feedback"],
    slug: "elena-voss",
    summary: "I coach adults who want their next conversation to feel easier than the last one.",
    theme: "paper",
    title: "Language tutor",
    type: "trainer",
  }),
  example({
    category: "Memberships built around a series",
    company: "Field Notes Studio",
    focus:
      "Public posts introduce a series. Members get the longer cuts, behind-the-scenes notes and a monthly live session.",
    name: "Nora Hale",
    projects: [
      "Sunday photo essays",
      "A fictional membership of weekly photo stories, with a public preview and a longer edit for subscribers.",
      "Studio hours",
      "A sample monthly session where members ask about a shoot, a caption or the next series.",
    ],
    skills: ["Photography", "Series editing", "Memberships", "Community"],
    slug: "nora-hale",
    summary:
      "I publish ongoing photo stories, with a public preview and a membership for the rest.",
    theme: "bloom",
    title: "Independent creator",
    type: "creator",
  }),
  example({
    category: "Training films people can follow",
    company: "Open Floor",
    focus:
      "Each film is a full session. Subscribers get the program notes, substitutions and the next week queued up.",
    name: "Kai Mendes",
    projects: [
      "Floor sessions",
      "A fictional series of follow-along training films, with a free episode and a membership for the full block.",
      "Form notes",
      "A sample library of short clips that show one movement, one cue and an easier option.",
    ],
    skills: ["Video", "Training programs", "Memberships", "Coaching cues"],
    slug: "kai-mendes",
    summary:
      "I make training films people can follow at home, and a membership that keeps the plan going.",
    theme: "graphite",
    title: "Fitness creator",
    type: "creator",
  }),
  example({
    category: "Stories in natural light",
    company: "Lightfield Studio",
    covers: ["form-study.svg", "orbit-brand.svg"],
    focus: "Fictional travel and portrait assignments, framed around everyday detail.",
    name: "Lena Park",
    projects: [
      "Quiet city",
      "A fictional city portrait series exploring light and public spaces.",
      "People at work",
      "A sample documentary portrait assignment for an independent magazine.",
    ],
    skills: ["Portraits", "Editorial", "Lighting", "Art direction"],
    slug: "lena-park",
    summary: "I photograph people and places for independent editorial teams.",
    theme: "paper",
    title: "Editorial photographer",
    type: "designer",
  }),
  example({
    category: "Small teams, considered websites",
    company: "Bell Practice",
    focus: "A fictional practice balancing discovery, design and maintainable delivery.",
    name: "Noah Bell",
    projects: [
      "Local studio",
      "A fictional booking website for a neighbourhood ceramics studio.",
      "Open archive",
      "A sample searchable archive for a community arts organisation.",
    ],
    skills: ["Web design", "Development", "Accessibility", "Workshops"],
    slug: "noah-bell",
    summary: "I design and build accessible websites for independent businesses.",
    theme: "graphite",
    title: "Independent creative developer",
    type: "consultant",
  }),
  example({
    category: "Learning by making",
    company: "Example University",
    focus:
      "These fictional student projects show research questions, prototypes and lessons learned.",
    name: "Ada Woods",
    projects: [
      "Campus guide",
      "A fictional course project mapping accessible campus routes.",
      "Shared shelf",
      "A sample prototype for exchanging books within a student community.",
    ],
    skills: ["Prototyping", "Research", "JavaScript", "Collaboration"],
    slug: "ada-woods",
    summary: "I explore accessible interaction through coursework and small experiments.",
    theme: "bloom",
    title: "Design and computing student",
    type: "minimal",
  }),
  example({
    category: "Collections with a point of view",
    company: "Common Goods",
    covers: ["orbit-brand.svg", "form-study.svg"],
    focus:
      "A fictional collection journal connecting seasonal stories, materials and store presentation.",
    name: "Robin Lane",
    projects: [
      "Spring collection",
      "A fictional store window concept built around reusable display materials.",
      "Everyday objects",
      "A sample curated collection with styling notes and a simple in-store display.",
    ],
    skills: ["Visual merchandising", "Styling", "Customer experience", "Product curation"],
    slug: "robin-lane",
    summary: "I create thoughtful store displays and help people find pieces that work for them.",
    theme: "paper",
    title: "Retail stylist and visual merchandiser",
    type: "creator",
  }),
];

const templateByType = {
  consultant: "consultant",
  creator: "retail",
  designer: "designer",
  engineer: "engineer",
  minimal: "blogger",
  trainer: "trainer",
} as const;
const specialTemplates: Record<string, string> = {
  "ada-woods": "student",
  "lena-park": "photographer",
  "noah-bell": "freelancer",
};
for (const item of portfolioExamples) {
  const template =
    specialTemplates[item.slug] ?? templateByType[item.profile.portfolioType ?? "engineer"];
  item.profile = applyPortfolioTemplate(item.profile, template);
  if (item.slug === "ada-woods")
    item.profile.education = [
      {
        degree: "BSc",
        end: "2027-06-30",
        field: "Design and computing",
        id: "course",
        institution: "Example University",
        start: "2024-09-01",
        url: "https://example.com",
      },
    ];
  if (item.profile.portfolioType === "trainer") {
    item.profile.customSections = [
      {
        id: "custom-12121212-1212-4212-8212-121212121212",
        items: [
          {
            body: "Fictional example program; adapted to each person.",
            id: "14141414-1414-4414-8414-141414141414",
            title: "Strength sessions",
            url: "",
            value: "3",
          },
          {
            body: "A sample schedule, not a promised outcome.",
            id: "15151515-1515-4515-8515-151515151515",
            title: "Recovery days",
            url: "",
            value: "2",
          },
        ],
        renderer: "cards",
        sectionType: "stats",
        title: "A sample coaching week",
        visible: true,
      },
    ];
  }
  if (template === "freelancer" || template === "retail") {
    item.profile.customSections = [
      {
        id: "custom-13131313-1313-4313-8313-131313131313",
        items: [],
        options: {
          description: "Fictional studio location shown at city level.",
          latitude: 41.3874,
          longitude: 2.1686,
        },
        renderer: "list",
        sectionType: "map",
        title: "Based in Barcelona",
        visible: true,
      },
    ];
  }
  item.profile.sectionSequence = [
    ...(item.profile.sectionOrder ?? []),
    ...(item.profile.customSections ?? []).map((section) => section.id),
  ];
}

export const examplePath = (slug: string) => `/portfolios/examples/${slug}`;
export const getPortfolioExample = (slug: string) =>
  portfolioExamples.find((item) => item.slug === slug);
export function getExampleForPath(path: string) {
  const slug = path.match(/^\/portfolios\/examples\/([a-z0-9-]+)\/?$/)?.[1];
  return slug ? getPortfolioExample(slug) : undefined;
}
export function exampleViewProfile(item: PortfolioExample): PortfolioProfile {
  return {
    ...item.profile,
    cvUrl: `${examplePath(item.slug)}/cv.pdf`,
    projects: item.profile.projects.map((project) => ({
      ...project,
      coverImage: item.covers[project.id] ? `/examples/${item.covers[project.id]}` : null,
    })),
  };
}
