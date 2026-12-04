import { z } from "zod";

import {
  type PageForgePage,
  type PageForgePlacement,
  type PageForgeSection,
  pageForgeSiteSchema,
} from "../../schemas/page/pageforge";

const ids = {
  about: "10000000-0000-4000-8000-000000000002",
  home: "10000000-0000-4000-8000-000000000001",
} as const;

export const pageForgeSectionPresets = {
  cta: {
    id: "cta",
    presentation: { surface: "plain", variant: "button", width: "contained" },
    section: {
      destination: { pageId: ids.home, type: "page" },
      kind: "cta",
      label: "Learn more",
      schemaVersion: 1,
    },
    version: 1,
  },
  hero: {
    id: "hero",
    presentation: { surface: "plain", variant: "stacked", width: "contained" },
    section: { heading: "Hero", kind: "hero", schemaVersion: 1 },
    version: 1,
  },
  text: {
    id: "text",
    presentation: { surface: "plain", variant: "prose", width: "contained" },
    section: { body: "", heading: "Text", kind: "text", schemaVersion: 1 },
    version: 1,
  },
} as const satisfies Record<
  string,
  {
    id: string;
    version: number;
    section: PageForgeSection;
    presentation: PageForgePlacement["presentation"];
  }
>;

function sample(id: string, document: PageForgeSection, region: PageForgePlacement["region"]) {
  return {
    placement: {
      id,
      presentation: pageForgeSectionPresets[document.kind].presentation,
      region,
      sectionId: id,
      visible: true,
    },
    section: { document, id },
  };
}

const hero = sample(
  "20000000-0000-4000-8000-000000000001",
  {
    body: "Introduce your work and what people can find here.",
    heading: "Welcome to our studio",
    kind: "hero",
    schemaVersion: 1,
  },
  "hero",
);
const about = sample(
  "20000000-0000-4000-8000-000000000002",
  {
    body: "Share where you work and what makes your approach distinctive.",
    heading: "About the studio",
    kind: "text",
    schemaVersion: 1,
  },
  "main",
);
const note = sample(
  "20000000-0000-4000-8000-000000000003",
  {
    body: "Add a detail visitors should know.",
    heading: "At a glance",
    kind: "text",
    schemaVersion: 1,
  },
  "aside",
);

export const pageForgeStarter = {
  id: "studio-starter",
  label: "Studio starter",
  pages: [
    {
      document: { layout: "flow", placements: [hero.placement], schemaVersion: 1, title: "Home" },
      id: ids.home,
      key: "intro",
      sections: [hero.section],
      slug: "home",
    },
    {
      document: {
        layout: "split-scroll",
        placements: [about.placement, note.placement],
        schemaVersion: 1,
        title: "About",
      },
      id: ids.about,
      key: "about",
      sections: [about.section, note.section],
      slug: "about",
    },
  ],
  version: 1,
} satisfies Starter;

type StarterPage = {
  key: string;
  id: string;
  slug: string;
  document: PageForgePage;
  sections: { id: string; document: PageForgeSection }[];
};

type Starter = { id: string; version: number; label: string; pages: readonly StarterPage[] };

function fixtureId(value: number) {
  return `30000000-0000-4000-8000-${String(value).padStart(12, "0")}`;
}

function starterPage(
  id: number,
  key: string,
  title: string,
  layout: PageForgePage["layout"],
  blocks: PageForgeSection[],
): StarterPage {
  const samples = blocks.map((block, index) =>
    sample(
      fixtureId(id * 100 + index),
      block,
      index === 0 && block.kind === "hero"
        ? "hero"
        : layout === "split-scroll" && index === blocks.length - 1
          ? "aside"
          : "main",
    ),
  );
  return {
    document: {
      layout,
      placements: samples.map(({ placement }) => placement),
      schemaVersion: 1,
      title,
    },
    id: fixtureId(id),
    key,
    sections: samples.map(({ section }) => section),
    slug: key === "intro" ? "home" : key,
  };
}

const intro = (heading: string, body: string): PageForgeSection => ({
  body,
  heading,
  kind: "hero",
  schemaVersion: 1,
});
const copy = (heading: string, body: string): PageForgeSection => ({
  body,
  heading,
  kind: "text",
  schemaVersion: 1,
});
const link = (
  label: string,
  destination: Extract<PageForgeSection, { kind: "cta" }>["destination"],
): PageForgeSection => ({ destination, kind: "cta", label, schemaVersion: 1 });

// Sample checkout and inquiry destinations use the existing HTTPS validator.
export const pageForgePilotStarters: readonly Starter[] = [
  {
    id: "portfolio",
    label: "Portfolio",
    pages: [
      starterPage(10, "intro", "Home", "split-scroll", [
        intro("Alex Rivera", "Independent designer and frontend engineer."),
        copy("About", "I build accessible product interfaces and design systems."),
        copy(
          "Projects",
          "Field Notes · a searchable archive. Studio Kit · a reusable component library.",
        ),
        copy("Experience", "Studio North · frontend engineer. Paper Works · product designer."),
        link("Contact Alex", { pageId: fixtureId(11), type: "page" }),
      ]),
      starterPage(11, "contact", "Contact", "flow", [
        copy("Contact", "For project inquiries, describe your team, goals and timing."),
        link("Open inquiry form", { type: "external", url: "https://example.com/inquiry" }),
      ]),
    ],
    version: 1,
  },
  {
    id: "product-launch",
    label: "Product Launch",
    pages: [
      starterPage(20, "intro", "Home", "cover", [
        intro("Fieldwork", "Plan studio projects from brief to delivery."),
        copy("Features", "Share project briefs, collect approvals and track milestones."),
        copy("Pricing", "Studio plan · €19 per month."),
        copy("FAQ", "Can I cancel any time? Yes. Your current term remains available."),
        link("Open sample checkout", { type: "external", url: "https://example.com/checkout" }),
      ]),
    ],
    version: 1,
  },
  {
    id: "photo-gallery",
    label: "Photo Gallery",
    pages: [
      starterPage(30, "intro", "Home", "gallery", [
        intro("Along the coast", "A photographic study of working harbours."),
        intro("Early light", "Add an approved photo. Caption: First boats arriving at sunrise."),
        intro("The breakwater", "Add an approved photo. Caption: Waves meeting the harbour wall."),
        intro(
          "After the tide",
          "Add an approved photo. Caption: The slipway after the tide recedes.",
        ),
      ]),
    ],
    version: 1,
  },
  {
    id: "restaurant-menu",
    label: "Restaurant and QR Menu",
    pages: [
      starterPage(40, "intro", "Home", "flow", [
        intro("Olive & Ember", "A seasonal neighbourhood restaurant."),
        copy("Opening hours", "Tuesday to Sunday, 12:00 to 22:00. Closed Monday."),
        link("View the menu", { pageId: fixtureId(41), type: "page" }),
        link("Open sample booking", { type: "external", url: "https://example.com/booking" }),
      ]),
      starterPage(41, "menu", "Menu", "flow", [
        {
          body: "Ask the team about allergies before ordering.",
          heading: "Seasonal menu",
          kind: "text",
          menu: {
            categories: [
              {
                items: [
                  { dietary: "Vegan", name: "Marinated olives", price: 0 },
                  { dietary: "Vegetarian", name: "Market salad", price: 6.5 },
                ],
                name: "Small plates",
              },
              {
                items: [
                  { dietary: "Vegan", name: "Wood-fired vegetables", price: 12.5 },
                  { name: "Catch of the day" },
                ],
                name: "Mains",
              },
            ],
            currency: "EUR",
          },
          schemaVersion: 1,
        },
      ]),
    ],
    version: 1,
  },
];

const expansionStarters: readonly Starter[] = [
  {
    id: "trainer",
    label: "Personal Trainer",
    pages: [
      starterPage(50, "intro", "Home", "cover", [
        intro(
          "Northline Training",
          "Personal strength coaching for beginners and returning lifters.",
        ),
        copy(
          "How coaching works",
          "Start with a consultation, then agree on a program, venue and weekly schedule.",
        ),
        link("Explore programs", { pageId: fixtureId(51), type: "page" }),
      ]),
      starterPage(51, "programs", "Programs", "flow", [
        copy(
          "Starter sessions",
          "One-to-one sessions cover movement basics and a take-home routine.",
        ),
        copy(
          "Availability to confirm",
          "Request a consultation to confirm a time. This page does not reserve sessions.",
        ),
        link("Open sample consultation", {
          type: "external",
          url: "https://example.com/consultation",
        }),
      ]),
    ],
    version: 1,
  },
  {
    id: "fan-page",
    label: "Fan Page",
    pages: [
      starterPage(60, "intro", "Home", "cover", [
        intro(
          "Harbour City Supporters",
          "An independent fan archive of match notes and supporter stories.",
        ),
        copy(
          "Community updates",
          "Find recaps, matchday meetups and ways to contribute to the archive.",
        ),
        link("Browse the archive", { pageId: fixtureId(61), type: "page" }),
      ]),
      starterPage(61, "archive", "Archive", "gallery", [
        intro("Matchday archive", "Recaps and supporter photos as contributions are approved."),
        copy(
          "No photos yet",
          "Until the gallery has photos, explore the written recaps or visit the community.",
        ),
        copy("Opening weekend", "Supporters gathered at the harbour before the first home match."),
        link("Open sample fan community", { type: "external", url: "https://example.com/fans" }),
      ]),
    ],
    version: 1,
  },
  {
    id: "showroom",
    label: "Showroom",
    pages: [
      starterPage(70, "intro", "Home", "cover", [
        intro("Cove Objects", "A small showroom for studio pottery and household objects."),
        copy("Showroom visits", "Ask the studio about viewing hours and the current collection."),
        link("Browse the collection", { pageId: fixtureId(71), type: "page" }),
      ]),
      starterPage(71, "collections", "Collections", "gallery", [
        intro("Objects in the showroom", "Examples from the seasonal collection."),
        copy(
          "Stoneware vase · availability on request",
          "Ask about size, finish and current stock.",
        ),
        copy(
          "Oak tray · sold",
          "An archived sample. There are no other pieces from this series listed.",
        ),
        link("Open sample product inquiry", {
          type: "external",
          url: "https://example.com/product-inquiry",
        }),
      ]),
    ],
    version: 1,
  },
  {
    id: "emlakci",
    label: "Emlakçı / Property Agency",
    pages: [
      starterPage(80, "intro", "Home", "cover", [
        intro("Kıyı Emlak", "A local property agency for buyers and renters."),
        copy("Working with the agency", "Share your budget, preferred areas and moving date."),
        link("View properties", { pageId: fixtureId(81), type: "page" }),
      ]),
      starterPage(81, "listings", "Listings", "gallery", [
        intro("Property listings", "Listings and viewing times are confirmed by the agency."),
        copy(
          "No active viewings",
          "The sample courtyard apartment is let. Ask about upcoming listings.",
        ),
        link("Open sample viewing request", {
          type: "external",
          url: "https://example.com/viewing",
        }),
      ]),
    ],
    version: 1,
  },
  {
    id: "service-event",
    label: "Service and Event",
    pages: [
      starterPage(90, "intro", "Home", "cover", [
        intro("Gather Studio", "Planning and facilitation for workshops and small events."),
        copy("Events we support", "Team workshops, community gatherings and small private events."),
        link("See services", { pageId: fixtureId(91), type: "page" }),
      ]),
      starterPage(91, "services", "Services", "flow", [
        copy(
          "Workshop facilitation",
          "Share your group size, goals and accessibility requirements.",
        ),
        copy(
          "No dates listed",
          "Send a date inquiry and wait for confirmation before making arrangements.",
        ),
        link("Open sample availability inquiry", {
          type: "external",
          url: "https://example.com/availability",
        }),
      ]),
    ],
    version: 1,
  },
];

export const pageForgeStarters: readonly Starter[] = [
  ...pageForgePilotStarters,
  ...expansionStarters,
  pageForgeStarter,
];

export function pageForgeTemplateKey(starter: Pick<Starter, "id" | "version">) {
  return `${starter.id}@${starter.version}`;
}

export function instantiatePageForgeTemplate(input: {
  key: string;
  choices: string[];
  home: string;
  title: string;
  slug?: string;
}) {
  const starter = pageForgeStarters.find((entry) => pageForgeTemplateKey(entry) === input.key);
  if (!starter) throw new Error("Unknown starter version");
  const selected = starter.pages.filter(({ key }) => input.choices.includes(key));
  if (
    !selected.length ||
    selected.length !== input.choices.length ||
    !selected.some(({ key }) => key === input.home) ||
    (input.slug !== undefined && selected.length !== 1)
  )
    throw new Error("Choose a valid page selection and homepage");

  const pageIds = new Map(selected.map(({ id }) => [id as string, crypto.randomUUID()]));
  const home = selected.find(({ key }) => key === input.home);
  if (!home) throw new Error("Invalid homepage");

  const document = {
    pages: selected.map((page) => remapPage(page, pageIds, input.slug)),
    settings: {
      homePageId: pageIds.get(home.id),
      language: "en",
      navigation: selected.map(({ id }) => pageIds.get(id)),
      schemaVersion: 1,
      theme: "system",
      title: input.title,
    },
  };
  return pageForgeSiteSchema.parse(document);
}

function remapPage(page: StarterPage, ids: ReadonlyMap<string, string>, slug?: string) {
  const included = page.sections.filter(
    ({ document }) =>
      document.kind !== "cta" ||
      document.destination.type !== "page" ||
      ids.has(document.destination.pageId),
  );
  const sections = new Map(included.map(({ id }) => [id, crypto.randomUUID()]));
  return {
    document: {
      ...page.document,
      placements: page.document.placements
        .filter(({ sectionId }) => sections.has(sectionId))
        .map((placement) => ({
          ...placement,
          id: crypto.randomUUID(),
          sectionId: sections.get(placement.sectionId),
        })),
    },
    id: ids.get(page.id),
    sections: included.map(({ id, document }) => ({
      document: remapSection(document, ids),
      id: sections.get(id),
    })),
    slug: slug ?? page.slug,
  };
}

function remapSection(
  document: PageForgeSection,
  ids: ReadonlyMap<string, string>,
): PageForgeSection {
  if (document.kind !== "cta" || document.destination.type !== "page") return document;
  return {
    ...document,
    destination: { pageId: z.uuid().parse(ids.get(document.destination.pageId)), type: "page" },
  };
}
