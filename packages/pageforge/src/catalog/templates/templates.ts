import { z } from "zod";

import { type PageForgeSection, pageForgeSiteSchema } from "@internal/types";

import { pageForgeBlockStarters } from "./block-templates";
import { type PageForgeLookId, pageForgeLookAppearance } from "./looks";
import { editorialPortfolioStarter, portfolioStarter } from "./portfolio-starters";
import { pageForgeRetiredStarters } from "./retired-starters";
import {
  copy,
  fixtureId,
  starterIds as ids,
  intro,
  link,
  list,
  type Starter,
  type StarterPage,
  sample,
  starterPage,
} from "./starter-kit";

export {
  pageForgeSectionPresets,
  pageForgeStarterCategories,
  type Starter as PageForgeStarter,
  type StarterCategory as PageForgeStarterCategory,
  type StarterPage as PageForgeStarterPage,
} from "./starter-kit";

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

// Sample checkout and inquiry destinations use the existing HTTPS validator.
export const pageForgePilotStarters: readonly Starter[] = [
  portfolioStarter,
  {
    category: "Landing pages",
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
    category: "Personal and creative",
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
    category: "Business",
    id: "restaurant-menu",
    label: "Restaurant and QR Menu",
    pages: [
      starterPage(40, "intro", "Home", "flow", [
        intro(
          "Olive & Ember",
          "A seasonal, wood-fired neighbourhood kitchen. Sample copy: replace the name, dishes and details with your own.",
        ),
        list("features", "Why guests come back", [
          {
            body: "Vegetables and fish from a short list of growers, changed with the seasons.",
            icon: "sparkles",
            title: "Seasonal menu",
          },
          {
            body: "Small plates for sharing, then a short list of wood-fired mains.",
            icon: "check",
            title: "Shared plates",
          },
          {
            body: "Ask the team about allergies and dietary needs before you order.",
            icon: "star",
            title: "Dietary care",
          },
        ]),
        copy("Opening hours", "Tuesday to Sunday, 12:00 to 22:00. Closed Monday. Sample hours."),
        copy(
          "Find us",
          "Sample address: 12 Example Street. Ask about private dining for groups of up to twelve.",
        ),
        link("View the menu", { pageId: fixtureId(41), type: "page" }),
        link("Open sample booking", { type: "external", url: "https://example.com/booking" }),
      ]),
      starterPage(41, "menu", "Menu", "flow", [
        {
          body: "Prices in euros. Ask the team about allergies before ordering.",
          heading: "Seasonal menu",
          kind: "text",
          menu: {
            categories: [
              {
                items: [
                  { dietary: "Vegan", name: "Marinated olives", price: 4.5 },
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
              {
                items: [
                  { dietary: "Vegetarian", name: "Olive oil cake", price: 6 },
                  { dietary: "Vegan", name: "Dark chocolate sorbet", price: 5.5 },
                ],
                name: "Desserts",
              },
            ],
            currency: "EUR",
          },
          schemaVersion: 1,
        },
      ]),
    ],
    version: 2,
  },
];

const expansionStarters: readonly Starter[] = [
  {
    category: "Business",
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
    category: "Personal and creative",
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
    category: "Business",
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
    category: "Business",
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
    category: "Business",
    id: "service-event",
    label: "Service and Event",
    pages: [
      starterPage(90, "intro", "Home", "flow", [
        intro(
          "Gather Studio",
          "Planning and facilitation for workshops, team days and small private events. Sample copy: replace with your own details.",
        ),
        list("steps", "How we work", [
          { body: "Tell us the group, the goal and the date you have in mind.", title: "Brief" },
          { body: "We agree the format, venue and running order together.", title: "Plan" },
          { body: "We facilitate the day and send written notes within a week.", title: "Run" },
        ]),
        copy("Events we support", "Team workshops, community gatherings and small private events."),
        link("See services", { pageId: fixtureId(91), type: "page" }),
      ]),
      starterPage(91, "services", "Services", "flow", [
        list("features", "Services", [
          {
            body: "Half or full-day sessions for up to 30 people.",
            icon: "sparkles",
            meta: "Sample length",
            title: "Workshop facilitation",
          },
          {
            body: "Away days with agendas, breaks and follow-up notes.",
            icon: "check",
            meta: "Half or full day",
            title: "Team days",
          },
          {
            body: "Small celebrations and private gatherings, planned from start to finish.",
            icon: "star",
            meta: "By request",
            title: "Private events",
          },
        ]),
        copy(
          "Dates",
          "No dates are listed yet. Send a date inquiry and wait for confirmation before making arrangements.",
        ),
        link("Open sample availability inquiry", {
          type: "external",
          url: "https://example.com/availability",
        }),
      ]),
    ],
    version: 2,
  },
];

export const pageForgeStarters: readonly Starter[] = [
  ...pageForgeBlockStarters,
  editorialPortfolioStarter,
  ...pageForgePilotStarters,
  ...expansionStarters,
  pageForgeStarter,
];

export { type PageForgeLookId, pageForgeLookSchema, pageForgeLooks } from "./looks";

/** Every version the server accepts: the gallery's current versions plus retired ones for retries. */
export const pageForgeAcceptedStarters: readonly Starter[] = [
  ...pageForgeStarters,
  ...pageForgeRetiredStarters,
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
  /** Closed colour choice stored as the site appearance. */
  look?: PageForgeLookId;
  /** Stable destination for a retried one-page allocation. */
  singlePageId?: string;
}) {
  const starter = pageForgeAcceptedStarters.find(
    (entry) => pageForgeTemplateKey(entry) === input.key,
  );
  if (!starter) throw new Error("Unknown starter version");
  const appearance = input.look === undefined ? undefined : pageForgeLookAppearance(input.look);
  if (input.look !== undefined && !appearance) throw new Error("Unknown look");
  const selected = starter.pages.filter(({ key }) => input.choices.includes(key));
  if (
    !selected.length ||
    selected.length !== input.choices.length ||
    !selected.some(({ key }) => key === input.home) ||
    ((input.slug !== undefined || input.singlePageId !== undefined) && selected.length !== 1)
  )
    throw new Error("Choose a valid page selection and homepage");

  const pageIds = new Map(
    selected.map(({ id }) => [id as string, input.singlePageId ?? crypto.randomUUID()]),
  );
  const home = selected.find(({ key }) => key === input.home);
  if (!home) throw new Error("Invalid homepage");

  const document = {
    pages: selected.map((page) => remapPage(page, pageIds, input.slug)),
    settings: {
      homePageId: pageIds.get(home.id),
      language: "en",
      navigation: selected.map(({ id }) => pageIds.get(id)),
      schemaVersion: 1,
      ...(appearance && { appearance }),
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
