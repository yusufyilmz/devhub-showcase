import { z } from "zod";

import {
  type CustomSection,
  type PageForgeSection,
  pageForgeDesignDraftSchema,
  pageForgeSiteSchema,
  pageForgeTransferDraftSchema,
  pageForgeTransferResourcesSchema,
  pageLimits,
} from "@internal/types";

import { importPageForge, parseSectionFile } from "../portfolio/import-sections";
import { transferDesign } from "./design";
import { remapResources } from "./resources";

export { pageForgeTransferAssetIds } from "./resources";

import { localIds, type Slot, singlePage } from "./single-page";

type Site = z.output<typeof pageForgeTransferDraftSchema>;
function hasDesign(site: Site) {
  return !!site.builderTheme || site.pages.some((page) => !!page.design);
}
// Leave room for multipart fields below Studio's 4 MB server action limit.
export const pageForgeTransferByteLimit = 3_900_000;
const original = z.strictObject({
  format: z.literal("mydevstudio.pageforge-site"),
  includesContent: z.boolean(),
  site: pageForgeSiteSchema,
  version: z.literal(1),
});
export const pageForgeTransferSchema = z.discriminatedUnion("version", [
  original,
  original.extend({
    site: pageForgeDesignDraftSchema.refine(hasDesign, "Missing site or page design"),
    version: z.literal(2),
  }),
  original.extend({
    includesContent: z.literal(true),
    site: pageForgeDesignDraftSchema.safeExtend({ resources: pageForgeTransferResourcesSchema }),
    version: z.literal(3),
  }),
]);
export type PageForgeTransfer = z.output<typeof pageForgeTransferSchema>;

const transferWarnings = [
  "Site images, uploaded assets, collection entries, and publication history stay with their original site.",
];
function rekey(site: Site, nextId: () => string, content = true): Site {
  const resources = content ? site.resources : undefined;
  const pageIds = new Map(site.pages.map(({ id }) => [id, nextId()]));
  const pages = site.pages.map((page, index) => {
    if (page.design) {
      const design = transferDesign(
        page.design,
        pageIds,
        nextId,
        content,
        resources ? "png" : "omit",
      );
      if (!content) design.document.title = `Page ${index + 1}`;
      design.sections = design.sections.map((section) =>
        resources || section.document.kind === "composition"
          ? section
          : { document: portableSection(section.document, content), id: section.id },
      );
      return {
        design,
        document: {
          layout: "flow",
          placements: [],
          schemaVersion: 1,
          title: design.document.title,
        },
        id: pageIds.get(page.id),
        sections: [],
        slug: page.slug,
      };
    }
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
  const parsed = pageForgeDesignDraftSchema.parse({
    builderTheme: site.builderTheme,
    pages,
    settings: {
      ...site.settings,
      homePageId: site.settings.homePageId ? pageIds.get(site.settings.homePageId) : null,
      navigation: site.settings.navigation.map((id) => pageIds.get(id)),
      translations: site.settings.translations?.map((t) => ({
        ...t,
        pageId: pageIds.get(t.pageId),
        sourcePageId: pageIds.get(t.sourcePageId),
      })),
    },
  });
  return resources
    ? { ...parsed, ...remapResources(resources, parsed.pages, pageIds, nextId) }
    : parsed;
}

export function clonePageForgeDraft(draft: Site) {
  return rekey(pageForgeTransferDraftSchema.parse(draft), () => crypto.randomUUID());
}

function portableSection(section: PageForgeSection, content: boolean): PageForgeSection {
  const { kind, schemaVersion } = section;
  if (kind === "hero") {
    return content
      ? { body: section.body, heading: section.heading, kind, schemaVersion }
      : { heading: "Hero", kind, schemaVersion };
  }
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
  const source = rekey(pageForgeTransferDraftSchema.parse(site), localIds(), includesContent);
  const resources =
    source.resources?.assets.length || source.resources?.collections.length
      ? source.resources
      : undefined;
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
      document: source.resources ? document : portableSection(document, includesContent),
      id,
    })),
    slug: includesContent ? page.slug : `page-${index + 1}`,
  }));
  return pageForgeTransferSchema.parse({
    format: "mydevstudio.pageforge-site",
    includesContent,
    site: {
      ...(resources && { resources }),
      ...(source.builderTheme && { builderTheme: source.builderTheme }),
      pages,
      settings: includesContent
        ? source.settings
        : {
            ...source.settings,
            footer: undefined,
            title: "Imported site",
          },
    },
    version: resources ? 3 : hasDesign(source) ? 2 : 1,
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

export function readPageForgeTransfer(raw: string): { draft: Site; warnings: string[] } {
  const input = parseSectionFile(raw, pageForgeTransferByteLimit);
  if (input && typeof input === "object" && "format" in input) {
    const parsed = pageForgeTransferSchema.parse(input);
    const { site } = createPageForgeTransfer(parsed.site, parsed.includesContent);
    if (!site.pages.length) throw new Error("The transfer has no pages");
    return {
      draft: site,
      warnings:
        parsed.version === 3
          ? [
              "The copy starts private without publication history. Approve any imported images before publishing.",
              "Entry statuses are preserved. Published entries can become visible when you publish this site.",
            ]
          : [
              ...transferWarnings,
              ...(parsed.version === 2
                ? [
                    "The saved design replaces the original editor content. Collection fields use fallback text. Reconnect site media after import.",
                  ]
                : []),
            ],
    };
  }
  if (new TextEncoder().encode(raw).length > 500_000)
    throw new RangeError("Legacy file exceeds 500 KB");
  return importLegacy(input);
}
