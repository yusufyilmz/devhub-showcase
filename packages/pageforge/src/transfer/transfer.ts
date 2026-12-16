import { z } from "zod";

import {
  type CustomSection,
  type PageForgeSection,
  pageForgeSiteSchema,
  pageLimits,
} from "@shared/types";

import { importPageForge, parseSectionFile } from "../portfolio/import-sections";
import { localIds, type Slot, singlePage } from "./single-page";

type Site = z.output<typeof pageForgeSiteSchema>;
export const pageForgeTransferByteLimit = 500_000;
export const pageForgeTransferSchema = z.strictObject({
  format: z.literal("mydevstudio.pageforge-site"),
  includesContent: z.boolean(),
  site: pageForgeSiteSchema,
  version: z.literal(1),
});
export type PageForgeTransfer = z.output<typeof pageForgeTransferSchema>;

const transferWarnings = [
  "Site images, uploaded assets, collection entries, and publication history stay with their original site.",
];
function rekey(site: Site, nextId: () => string): Site {
  const pageIds = new Map(site.pages.map(({ id }) => [id, nextId()]));
  const pages = site.pages.map((page) => {
    const ids = new Map(page.sections.map(({ id }) => [id, nextId()]));
    return {
      ...page,
      document: {
        ...page.document,
        placements: page.document.placements.map((placement) => ({
          ...placement,
          id: nextId(),
          sectionId: ids.get(placement.sectionId),
        })),
      },
      id: pageIds.get(page.id),
      sections: page.sections.map(({ id, document }) => ({
        document:
          document.kind === "cta" && document.destination.type === "page"
            ? {
                ...document,
                destination: { pageId: pageIds.get(document.destination.pageId), type: "page" },
              }
            : document,
        id: ids.get(id),
      })),
    };
  });
  return pageForgeSiteSchema.parse({
    pages,
    settings: {
      ...site.settings,
      homePageId: site.settings.homePageId ? pageIds.get(site.settings.homePageId) : null,
      navigation: site.settings.navigation.map((id) => pageIds.get(id)),
    },
  });
}

export function clonePageForgeDraft(draft: Site) {
  return rekey(pageForgeSiteSchema.parse(draft), () => crypto.randomUUID());
}

function portableSection(section: PageForgeSection, content: boolean): PageForgeSection {
  const { kind, schemaVersion } = section;
  if (kind === "hero") {
    return content
      ? { body: section.body, heading: section.heading, kind, schemaVersion }
      : { heading: "Hero", kind, schemaVersion };
  }
  // Site images belong to the source site and never travel in a transfer file.
  if (kind === "gallery") {
    return content
      ? { body: section.body, heading: section.heading, images: [], kind, schemaVersion }
      : { heading: "Gallery", images: [], kind, schemaVersion };
  }
  if (content) return section;
  if (kind === "text") return { body: "", heading: "Text", kind, schemaVersion };
  if (kind === "list") {
    // Structure only: keep the item count and icons, drop copy and links.
    return {
      heading: "List",
      items: section.items.map(({ icon }, index) => ({ icon, title: `Item ${index + 1}` })),
      kind,
      schemaVersion,
    };
  }
  return {
    destination:
      section.destination.type === "page"
        ? section.destination
        : { type: "external", url: "https://example.com/" },
    kind,
    label: "Configure link",
    schemaVersion,
  };
}

export function createPageForgeTransfer(site: Site, includesContent: boolean) {
  const source = rekey(pageForgeSiteSchema.parse(site), localIds());
  const pages = source.pages.map((page, index) => ({
    ...page,
    document: includesContent
      ? page.document
      : {
          ...page.document,
          seo: undefined,
          title: `Page ${index + 1}`,
        },
    sections: page.sections.map(({ id, document }) => ({
      document: portableSection(document, includesContent),
      id,
    })),
    slug: includesContent ? page.slug : `page-${index + 1}`,
  }));
  return pageForgeTransferSchema.parse({
    format: "mydevstudio.pageforge-site",
    includesContent,
    site: {
      pages,
      settings: includesContent
        ? source.settings
        : {
            ...source.settings,
            footer: undefined,
            title: "Imported site",
          },
    },
    version: 1,
  });
}

const regions = {
  footer: "footer",
  header: "header",
  hero: "hero",
  main: "main",
  sections: "main",
  sidebar: "aside",
} as const;

function legacySection(block: CustomSection, region: Slot["region"]): Slot {
  const body = [
    block.options?.description,
    ...block.items.map(({ title, body }) => [title, body].filter(Boolean).join("\n")),
  ]
    .filter(Boolean)
    .join("\n\n");
  return {
    region,
    section:
      region === "hero" || block.sectionType === "hero"
        ? {
            body: body.slice(0, 3000),
            heading: block.title.slice(0, 120),
            kind: "hero",
            schemaVersion: 1,
          }
        : {
            body: body.slice(0, 12_000),
            heading: block.title.slice(0, 120),
            kind: "text",
            schemaVersion: 1,
          },
    visible: block.visible,
  };
}

function importLegacy(input: unknown) {
  const raw = z.record(z.string(), z.unknown()).safeParse(input);
  const source = raw.success ? raw.data : {};
  const groups = Object.entries(regions).flatMap(([key, region]) =>
    source[key] === undefined ? [] : [{ input: source[key], region }],
  );
  const slots: Slot[] = [];
  const warnings = [
    "Legacy regions map to one editable page. Rich blocks become plain text or a hero. Links, media, styles and executable content are omitted.",
  ];
  for (const group of groups.length ? groups : [{ input, region: "main" as const }]) {
    if (Array.isArray(group.input) && !group.input.length) continue;
    const result = importPageForge(group.input, localIds());
    slots.push(...result.document.sections.map((block) => legacySection(block, group.region)));
  }
  if (!slots.length || slots.length > pageLimits.placementsPerPage)
    throw new Error("Unsupported legacy PageForge content");
  return { draft: singlePage("Imported PageForge site", slots), warnings };
}

export function readPageForgeTransfer(raw: string) {
  const input = parseSectionFile(raw);
  if (input && typeof input === "object" && "format" in input) {
    const parsed = pageForgeTransferSchema.parse(input);
    const { site } = createPageForgeTransfer(parsed.site, parsed.includesContent);
    if (!site.pages.length) throw new Error("The transfer has no pages");
    return { draft: site, warnings: [...transferWarnings] };
  }
  return importLegacy(input);
}
