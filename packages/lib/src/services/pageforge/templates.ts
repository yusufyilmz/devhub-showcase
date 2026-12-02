import { z } from "zod";

import {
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
} as const;

export function instantiatePageForgeTemplate(input: {
  key: string;
  choices: string[];
  home: string;
  title: string;
  slug?: string;
}) {
  const starter = pageForgeStarter;
  if (input.key !== `${starter.id}@${starter.version}`) throw new Error("Unknown starter version");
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

type StarterPage = (typeof pageForgeStarter.pages)[number];

function remapPage(page: StarterPage, ids: ReadonlyMap<string, string>, slug?: string) {
  const sections = new Map<string, string>(
    page.sections.map(({ id }) => [id, crypto.randomUUID()]),
  );
  return {
    document: {
      ...page.document,
      placements: page.document.placements.map((placement) => ({
        ...placement,
        id: crypto.randomUUID(),
        sectionId: sections.get(placement.sectionId),
      })),
    },
    id: ids.get(page.id),
    sections: page.sections.map(({ id, document }) => ({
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
