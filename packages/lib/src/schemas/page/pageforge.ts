import { z } from "zod";

import {
  layoutSupportsRegion,
  pageLimits,
  pageRegionIds,
  placementSurfaces,
  placementWidths,
} from "@shared/config";

import { usernameSchema } from "../profile/username";

export const pageForgeLayouts = ["flow", "split-scroll", "cover", "gallery"] as const;
export const pageForgeSectionRegistry = {
  cta: ["button", "link"],
  gallery: ["grid", "masonry", "featured"],
  hero: ["stacked", "centered"],
  list: ["features", "pricing", "testimonials", "stats", "faq", "links", "logos", "steps"],
  text: ["prose"],
} as const;

const variants = [
  "prose",
  "stacked",
  "centered",
  "button",
  "link",
  ...pageForgeSectionRegistry.list,
  ...pageForgeSectionRegistry.gallery,
] as const;

/** Generic glyph names; the renderer maps each to an icon. Platform names render as labels. */
export const pageForgeListIcons = [
  "instagram",
  "tiktok",
  "youtube",
  "x",
  "facebook",
  "linkedin",
  "github",
  "whatsapp",
  "telegram",
  "spotify",
  "onlyfans",
  "patreon",
  "email",
  "website",
  "phone",
  "calendar",
  "shop",
  "location",
  "podcast",
  "tip",
  "star",
  "check",
  "sparkles",
  "zap",
  "shield",
  "heart",
  "chart",
  "clock",
  "users",
  "palette",
  "code",
  "camera",
  "music",
] as const;
export const pageForgeListLimits = { body: 600, items: 24, meta: 120 } as const;
export const pageForgeGalleryLimits = { alt: 240, caption: 300, images: 48 } as const;
const routeKey = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const pageForgeHandleSchema = usernameSchema;
export const pageForgeSlugSchema = routeKey.pipe(z.string().min(1).max(64));
export const reservedPagePaths = [
  "en",
  "tr",
  "access",
  "chat",
  "cv.pdf",
  "icon.svg",
  "share.png",
  "edit",
  "homepage",
  "review",
  "studio",
] as const;
/** Use for authoring; readers also accept locale and compatibility path segments. */
export const pageForgeAuthoringSlugSchema = pageForgeSlugSchema.refine(
  (slug) => !reservedPagePaths.includes(slug as (typeof reservedPagePaths)[number]),
  "This page path is reserved",
);
export const pageForgeIdSchema = z.uuid().transform((id) => id.toLowerCase());
const title = z.string().trim().min(1).max(120);

const httpsUrl = z
  .url({ normalize: true, protocol: /^https$/ })
  .max(2000)
  .refine((value) => {
    const url = URL.parse(value);
    return url && !url.username && !url.password;
  }, "Use an HTTPS URL without credentials");

const linkSchema = z.discriminatedUnion("type", [
  z.strictObject({ pageId: pageForgeIdSchema, type: z.literal("page") }),
  z.strictObject({ type: z.literal("external"), url: httpsUrl }),
]);

const settingsV1 = z.strictObject({
  footer: z.string().max(300).optional(),
  homePageId: pageForgeIdSchema.nullable(),
  language: z
    .string()
    .max(35)
    .regex(/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/)
    .optional(),
  navigation: z.array(pageForgeIdSchema).max(50),
  schemaVersion: z.literal(1),
  theme: z.enum(["system", "light", "dark"]),
  title,
  translations: z
    .array(
      z.strictObject({
        locale: z.enum(["en", "tr"]),
        pageId: pageForgeIdSchema,
        sourcePageId: pageForgeIdSchema,
      }),
    )
    .max(50)
    .optional(),
});

export const pageForgePlacementSchema = z.strictObject({
  id: pageForgeIdSchema,
  presentation: z.strictObject({
    surface: z.enum(placementSurfaces),
    variant: z.enum(variants),
    width: z.enum(placementWidths),
  }),
  region: z.enum(pageRegionIds),
  sectionId: pageForgeIdSchema,
  visible: z.boolean(),
});

const pageV1 = z.strictObject({
  layout: z.enum(pageForgeLayouts),
  placements: z.array(pageForgePlacementSchema).max(pageLimits.placementsPerPage),
  schemaVersion: z.literal(1),
  seo: z
    .strictObject({ description: z.string().max(300).optional(), title: title.optional() })
    .optional(),
  title,
});

const menuItem = z.strictObject({
  dietary: z.string().max(120).optional(),
  name: z.string().trim().min(1).max(120),
  price: z.number().min(0).max(100_000).optional(),
});
const menu = z.strictObject({
  categories: z
    .array(
      z.strictObject({
        items: z.array(menuItem).max(30),
        name: z.string().trim().min(1).max(120),
      }),
    )
    .max(12),
  currency: z.enum(["EUR", "GBP", "USD", "TRY"]),
});

const listItem = z.strictObject({
  body: z.string().max(pageForgeListLimits.body).optional(),
  highlight: z.boolean().optional(),
  icon: z.enum(pageForgeListIcons).optional(),
  meta: z.string().max(pageForgeListLimits.meta).optional(),
  title,
  url: httpsUrl.optional(),
});

const galleryImage = z.strictObject({
  alt: z.string().max(pageForgeGalleryLimits.alt),
  assetId: pageForgeIdSchema,
  caption: z.string().max(pageForgeGalleryLimits.caption).optional(),
});

const sectionV1 = z.discriminatedUnion("kind", [
  z.strictObject({
    body: z.string().max(12_000),
    heading: title.optional(),
    kind: z.literal("text"),
    menu: menu.optional(),
    schemaVersion: z.literal(1),
  }),
  z.strictObject({
    body: z.string().max(3000).optional(),
    heading: title,
    image: z.strictObject({ alt: z.string().max(240), assetId: pageForgeIdSchema }).optional(),
    kind: z.literal("hero"),
    schemaVersion: z.literal(1),
  }),
  z.strictObject({
    destination: linkSchema,
    heading: title.optional(),
    kind: z.literal("cta"),
    label: title,
    schemaVersion: z.literal(1),
  }),
  z.strictObject({
    body: z.string().max(3000).optional(),
    heading: title.optional(),
    items: z.array(listItem).max(pageForgeListLimits.items),
    kind: z.literal("list"),
    schemaVersion: z.literal(1),
  }),
  z.strictObject({
    body: z.string().max(3000).optional(),
    heading: title.optional(),
    images: z.array(galleryImage).max(pageForgeGalleryLimits.images),
    kind: z.literal("gallery"),
    schemaVersion: z.literal(1),
  }),
]);

// The documented v0 import format upgrades at the read boundary. All writes persist v1.
export const pageForgeSettingsSchema = z.union([
  settingsV1,
  settingsV1
    .omit({ theme: true })
    .extend({ schemaVersion: z.literal(0) })
    .transform((value) => ({ ...value, schemaVersion: 1 as const, theme: "system" as const })),
]);

export const pageForgePageSchema = z
  .union([
    pageV1,
    pageV1
      .omit({ seo: true })
      .extend({ schemaVersion: z.literal(0) })
      .transform((value): z.output<typeof pageV1> => ({ ...value, schemaVersion: 1 })),
  ])
  .superRefine((page, ctx) => {
    const placements = new Set<string>();
    const sections = new Set<string>();
    page.placements.forEach((placement, index) => {
      const path = ["placements", index];
      if (placements.has(placement.id)) issue(ctx, [...path, "id"], "Duplicate placement ID");
      if (sections.has(placement.sectionId))
        issue(ctx, [...path, "sectionId"], "Section is already placed");
      if (!layoutSupportsRegion(page.layout, placement.region)) {
        issue(ctx, [...path, "region"], "Region is unavailable in this layout");
      }
      placements.add(placement.id);
      sections.add(placement.sectionId);
    });
  });

export const pageForgeSectionSchema = z.union([
  sectionV1,
  z
    .strictObject({
      heading: title.optional(),
      kind: z.literal("text"),
      schemaVersion: z.literal(0),
      text: z.string().max(12_000),
    })
    .transform(
      ({
        text,
        ...value
      }): {
        kind: "text";
        schemaVersion: 1;
        heading?: string;
        body: string;
        menu?: z.output<typeof menu>;
      } => ({ ...value, body: text, schemaVersion: 1 }),
    ),
]);

const sectionRecord = z.strictObject({ document: pageForgeSectionSchema, id: pageForgeIdSchema });

function issue(ctx: z.RefinementCtx, path: (string | number)[], message: string) {
  ctx.addIssue({ code: "custom", message, path });
}

export const pageForgePageContentSchema = z
  .strictObject({
    document: pageForgePageSchema,
    sections: z.array(sectionRecord).max(pageLimits.placementsPerPage),
  })
  .superRefine((content, ctx) => {
    const sections = new Map(content.sections.map(({ id, document }) => [id, document]));
    if (sections.size !== content.sections.length) issue(ctx, ["sections"], "Duplicate section ID");
    if (sections.size !== content.document.placements.length) {
      issue(ctx, ["sections"], "Supply exactly the sections placed on this page");
    }
    content.document.placements.forEach((placement, index) => {
      const section = sections.get(placement.sectionId);
      const path = ["document", "placements", index];
      if (!section) issue(ctx, [...path, "sectionId"], "Section does not belong to this page");
      else if (
        !(pageForgeSectionRegistry[section.kind] as readonly string[]).includes(
          placement.presentation.variant,
        )
      ) {
        issue(
          ctx,
          [...path, "presentation", "variant"],
          "Variant does not support this section kind",
        );
      }
    });
    if (new TextEncoder().encode(JSON.stringify(content)).byteLength > pageLimits.bytes) {
      issue(ctx, ["document"], "Page and section content exceeds 250000 bytes");
    }
  });

export const pageForgeSiteSchema = z
  .strictObject({
    pages: z
      .array(
        z.strictObject({
          document: pageForgePageSchema,
          id: pageForgeIdSchema,
          sections: z.array(sectionRecord).max(pageLimits.placementsPerPage),
          slug: pageForgeSlugSchema,
        }),
      )
      .max(50),
    settings: pageForgeSettingsSchema,
  })
  .superRefine(({ settings, pages }, ctx) => {
    const ids = new Set(pages.map((page) => page.id));
    const slugs = new Set(pages.map((page) => page.slug));
    if (ids.size !== pages.length) issue(ctx, ["pages"], "Duplicate page ID");
    if (slugs.size !== pages.length) issue(ctx, ["pages"], "Duplicate page slug");
    if (settings.homePageId ? !ids.has(settings.homePageId) : pages.length > 0) {
      issue(ctx, ["settings", "homePageId"], "Choose a homepage within this site");
    }
    if (new Set(settings.navigation).size !== settings.navigation.length) {
      issue(ctx, ["settings", "navigation"], "Duplicate navigation page");
    }
    settings.navigation.forEach((id, index) => {
      if (!ids.has(id))
        issue(ctx, ["settings", "navigation", index], "Page does not belong to this site");
    });
    const sectionIds = new Set<string>();
    pages.forEach(({ document, sections }, pageIndex) => {
      const result = pageForgePageContentSchema.safeParse({ document, sections });
      if (!result.success) {
        for (const problem of result.error.issues) {
          ctx.addIssue({ ...problem, path: ["pages", pageIndex, ...problem.path] });
        }
      }
      sections.forEach((section, index) => {
        if (sectionIds.has(section.id))
          issue(ctx, ["pages", pageIndex, "sections", index, "id"], "Duplicate section ID");
        sectionIds.add(section.id);
        const content = section.document;
        if (
          content.kind === "cta" &&
          content.destination.type === "page" &&
          !ids.has(content.destination.pageId)
        ) {
          issue(
            ctx,
            ["pages", pageIndex, "sections", index, "document", "destination"],
            "Page does not belong to this site",
          );
        }
      });
    });
  });

export type PageForgeSettings = z.output<typeof pageForgeSettingsSchema>;
export type PageForgePage = z.output<typeof pageForgePageSchema>;
export type PageForgePlacement = z.output<typeof pageForgePlacementSchema>;
export type PageForgeSection = z.output<typeof pageForgeSectionSchema>;
export type PageForgeListSection = Extract<PageForgeSection, { kind: "list" }>;
export type PageForgeListItem = PageForgeListSection["items"][number];
export type PageForgeGallerySection = Extract<PageForgeSection, { kind: "gallery" }>;
export type PageForgeGalleryImage = PageForgeGallerySection["images"][number];
export type PageForgePageContent = z.output<typeof pageForgePageContentSchema>;

export function pageForgeLayoutMoves(page: PageForgePage, layout: PageForgePage["layout"]) {
  return page.placements.filter(({ region }) => !layoutSupportsRegion(layout, region));
}

/** Apply an already accepted layout move while preserving placement order and identity. */
export function movePageForgeLayout(
  page: PageForgePage,
  layout: PageForgePage["layout"],
): PageForgePage {
  return {
    ...page,
    layout,
    placements: page.placements.map((placement) =>
      layoutSupportsRegion(layout, placement.region) ? placement : { ...placement, region: "main" },
    ),
  };
}
