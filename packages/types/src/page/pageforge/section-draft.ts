import { z } from "zod";

import { pageLimits } from "../document/types";
import { pageForgeCollectionKindSchema } from "./collections";
import {
  pageForgeIdSchema as id,
  pageForgeGalleryImageSchema,
  pageForgeGalleryLimits,
  pageForgeLinkSchema,
  pageForgeListItemSchema,
  pageForgeListLimits,
  pageForgeSlugSchema,
} from "./schema";
import { pageForgeSectionGroupLayouts } from "./section-composition";
import {
  pageForgeDeviceVisibilitySchema,
  pageForgeSectionBackgroundSchema,
  pageForgeSectionCardSchema,
  pageForgeSectionThemeSchema,
} from "./section-presentation";

export const pageForgeSectionLimits = {
  actions: pageForgeListLimits.items,
  bytes: pageLimits.bytes,
  children: pageForgeListLimits.items,
  depth: 2,
  images: pageForgeGalleryLimits.images,
  nodes: 2 * pageForgeListLimits.items,
} as const;

const title = pageForgeListItemSchema.shape.title;
const description = z.string().max(3000);
const body = z.string().max(12000);
const alignment = z.enum(["left", "center", "right"]);
const media = pageForgeGalleryImageSchema.extend({
  aspect: z.enum(["1:1", "3:2", "16:9"]).optional(),
  crop: z.enum(["fill", "fit"]).optional(),
});
const destination = z.discriminatedUnion("type", [
  ...pageForgeLinkSchema.options,
  z.strictObject({ nodeId: id, type: z.literal("node") }),
  z.strictObject({ anchor: pageForgeSlugSchema, type: z.literal("anchor") }),
]);
const link = z.strictObject({ destination, id, label: title, newTab: z.boolean().optional() });
const links = z.array(link).max(pageForgeSectionLimits.actions);
const button = link.extend({
  disabled: z.boolean().optional(),
  kind: z.enum(["button", "studio-button"]),
  size: z.enum(["sm", "md", "lg", "xl"]).optional(),
  style: z
    .enum([
      "primary",
      "subtle",
      "default",
      "outline",
      "secondary",
      "ghost",
      "text",
      "link",
      "destructive",
      "unstyled",
    ])
    .optional(),
});
const action = z.discriminatedUnion("kind", [
  button,
  z.strictObject({ id, items: links, kind: z.literal("quick-links") }),
  z.strictObject({ id, items: z.array(button).max(2), kind: z.literal("action-group") }),
]);
const actionRegion = {
  actions: z.array(action).max(pageForgeSectionLimits.actions).optional(),
  arrangement: z.enum(["row", "stack"]).optional(),
  enabled: z.boolean().optional(),
  showActions: z.boolean().optional(),
  wrap: z.boolean().optional(),
};
const header = z.strictObject({
  ...actionRegion,
  accent: title.optional(),
  description: description.optional(),
  eyebrow: title.optional(),
  layout: z.enum(["standalone", "responsive"]).optional(),
  level: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  stat: z
    .strictObject({
      caption: title.optional(),
      description: description.optional(),
      label: title,
      value: title,
    })
    .optional(),
  textEffect: z.enum(["none", "gradient"]).optional(),
  title: title.optional(),
  variant: z
    .enum([
      "standard",
      "display-sm",
      "display",
      "display-lg",
      "theme-accent",
      "library",
      "library-stat",
    ])
    .optional(),
});
const linksLayout = z.enum(["row", "grid", "stack"]).optional();
const footer = z.strictObject({
  ...actionRegion,
  layout: z.enum(["inline", "stacked"]).optional(),
  links: links.optional(),
  linksLayout,
  showDivider: z.boolean().optional(),
  supportingText: description.optional(),
});
// A label for an authored recipe. It cannot register new executable component kinds.
export const pageForgeBuilderTypeSchema = z.strictObject({
  key: pageForgeSlugSchema,
  source: z.enum(["built-in", "custom"]),
  version: z.number().int().positive(),
});
export type PageForgeBuilderType = z.output<typeof pageForgeBuilderTypeSchema>;
export const pageForgeBindingSchema = z.strictObject({
  collection: pageForgeSlugSchema,
  entry: pageForgeSlugSchema,
  field: z.enum(["title", "summary", "body"]),
  kind: pageForgeCollectionKindSchema,
});
export type PageForgeBinding = z.output<typeof pageForgeBindingSchema>;
export const canvasHeight = z.number().int().min(48).max(2000).optional();
const block = {
  enabled: z.boolean().optional(),
  id,
  minHeight: canvasHeight,
  theme: pageForgeSectionThemeSchema.optional(),
  visibility: pageForgeDeviceVisibilitySchema.optional(),
};
const card = {
  actions: actionRegion.actions,
  card: pageForgeSectionCardSchema.optional(),
  media: media.optional(),
};
const question = z.strictObject({
  answer: body,
  id,
  links: links.optional(),
  media: media.optional(),
  question: title,
});
const galleryImage = media.extend({ id });
export const pageForgeSectionItemSchema = z.union([action, link, question, galleryImage]);
export type PageForgeSectionItem = z.output<typeof pageForgeSectionItemSchema>;

export const pageForgeSectionBlocks = {
  card: z.strictObject({
    ...block,
    binding: pageForgeBindingSchema.optional(),
    body: body.optional(),
    current: z.boolean().optional(),
    description: description.optional(),
    kind: z.literal("card"),
    title,
    // Keep the nested binding key so SQL and transfer validation check the title's source too.
    titleSource: z
      .strictObject({
        binding: pageForgeBindingSchema.extend({ field: z.literal("title") }),
      })
      .optional(),
    ...card,
  }),
  faq: z.strictObject({
    ...block,
    items: z.array(question).max(pageForgeListLimits.items),
    kind: z.literal("faq"),
    layout: z.enum(["accordion", "tabs", "carousel"]),
  }),
  gallery: z.strictObject({
    ...block,
    images: z.array(galleryImage).max(pageForgeSectionLimits.images),
    kind: z.literal("gallery"),
    layout: z.enum(["grid", "masonry", "featured", "cards", "carousel"]),
  }),
  links: z.strictObject({ ...block, items: links, kind: z.literal("links"), layout: linksLayout }),
  media: z.strictObject({ ...block, kind: z.literal("media"), media }),
  service: z.strictObject({
    ...block,
    details: z
      .array(z.string().max(pageForgeListLimits.body))
      .max(pageForgeListLimits.items)
      .optional(),
    item: pageForgeListItemSchema,
    kind: z.literal("service"),
    ...card,
  }),
  text: z.strictObject({
    ...block,
    binding: pageForgeBindingSchema.optional(),
    body,
    countdown: z
      .strictObject({
        completion: title,
        target: z.iso
          .datetime({ precision: 0 })
          .refine((value) => !value.startsWith("0000-"), "Invalid year"),
        timeZone: z
          .string()
          .max(100)
          .regex(/^(UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/)
          .refine((timeZone) => {
            try {
              new Intl.DateTimeFormat("en", { timeZone });
              return true;
            } catch {
              return false;
            }
          }, "Unknown time zone"),
      })
      .optional(),
    format: z.literal("markdown").optional(),
    heading: title.optional(),
    // No implicit account address. An empty inquiry stays a disabled preview.
    inquiry: z.strictObject({ recipient: z.email().max(254).optional() }).optional(),
    kind: z.literal("text"),
  }),
  video: z.strictObject({
    ...block,
    kind: z.literal("video"),
    poster: media.optional(),
    title,
    youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
  }),
  widget: z.strictObject({ ...block, collectionId: id, kind: z.literal("widget") }),
};
const cardCollections = [
  "bento",
  "walkthrough",
  "quotes",
  "facts",
  "metrics",
  "steps",
  "timeline",
  "filtered-index",
  "filtered-grid",
  "search-hero",
  "search-listings",
  "basket",
] as const;
export const pageForgeGroupSettingsSchema = z.strictObject({
  alignment: alignment.optional(),
  collection: z
    .enum([
      "list",
      "gallery",
      "carousel",
      "accordion",
      "tabs",
      "numbered",
      "packages",
      "comparison",
      "index",
      ...cardCollections,
    ])
    .optional(),
  gap: z.union([z.literal(8), z.literal(16), z.literal(24), z.literal(32)]).optional(),
  layout: z.enum(pageForgeSectionGroupLayouts),
  leftPercent: z.number().int().min(25).max(75).optional(),
  smallScreens: z.enum(["stack", "keep"]).optional(),
});
const group = z.strictObject({
  ...block,
  kind: z.literal("group"),
  ...pageForgeGroupSettingsSchema.shape,
});
const { text, ...otherBlocks } = pageForgeSectionBlocks;
// Public projection replaces the body and removes the binding. Enforce plain text
// on complete nodes while keeping the base shape available for partial updates.
const textNode = text.refine((node) => !node.binding || !node.format, {
  message: "Collection text cannot use Markdown",
  path: ["format"],
});
const leaves = [textNode, ...Object.values(otherBlocks)] as const;
const leaf = z.discriminatedUnion("kind", leaves);
const innerGroup = group.extend({ children: z.array(leaf).max(pageForgeSectionLimits.children) });
const inner = z.discriminatedUnion("kind", [...leaves, innerGroup]);
const outerGroup = group.extend({ children: z.array(inner).max(pageForgeSectionLimits.children) });

// The finite union also bounds decoding of untrusted trees before refinements run.
export const pageForgeSectionNodeSchema = z.discriminatedUnion("kind", [...leaves, outerGroup]);
export type PageForgeSectionNode = z.output<typeof pageForgeSectionNodeSchema>;
export const pageForgeSectionFieldsSchema = z
  .strictObject({
    alignment,
    anchor: pageForgeSlugSchema,
    background: pageForgeSectionBackgroundSchema,
    cover: media.extend({ enabled: z.boolean() }),
    footer,
    header,
    name: title,
    preset: z.strictObject({ key: pageForgeSlugSchema, version: z.number().int().positive() }),
    sectionType: pageForgeBuilderTypeSchema,
    theme: pageForgeSectionThemeSchema,
    width: z.enum(["contained", "full"]),
  })
  .partial();

const draft = z.strictObject({
  document: pageForgeSectionFieldsSchema.extend({
    content: z.array(pageForgeSectionNodeSchema).max(pageForgeSectionLimits.children),
    kind: z.literal("composition"),
    schemaVersion: z.literal(2),
  }),
  id,
});

export type PageForgeSectionDraft = z.output<typeof draft>;
export type PageForgeSectionReference = "id" | "assetId" | "nodeId" | "pageId" | "collectionId";

/** Walk only a validated section or subtree. Item IDs and hidden fields are included. */
export function visitPageForgeSectionIds(
  input: PageForgeSectionDraft | PageForgeSectionNode | PageForgeSectionItem,
  visit: (key: PageForgeSectionReference, value: string, path: (string | number)[]) => void,
) {
  function walk(value: unknown, path: (string | number)[]) {
    if (Array.isArray(value)) {
      value.forEach((v, i) => walk(v, [...path, i]));
    } else if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) {
        if (
          typeof child === "string" &&
          (key === "id" ||
            key === "assetId" ||
            key === "nodeId" ||
            key === "pageId" ||
            key === "collectionId")
        )
          visit(key, child, [...path, key]);
        else walk(child, [...path, key]);
      }
    }
  }
  walk(input, []);
}

export const pageForgeSectionDraftSchema = draft.superRefine((section, ctx) => {
  const ids = new Set<string>();
  const targets = new Set<string>();
  function collect(node: PageForgeSectionNode) {
    targets.add(node.id);
    if (node.kind === "group") {
      if (node.collection) {
        const cardCollection = cardCollections.some((kind) => kind === node.collection);
        const expected = cardCollection ? "card" : "service";
        if (node.children.some((child) => child.kind !== expected))
          ctx.addIssue({
            code: "custom",
            message: `Expected ${expected} items in this collection`,
          });
      }
      node.children.forEach(collect);
    }
  }
  section.document.content.forEach(collect);
  visitPageForgeSectionIds(section, (key, value, path) => {
    if (key === "nodeId" && !targets.has(value))
      ctx.addIssue({ code: "custom", message: "Missing content target", path });
    if (key !== "id") return;
    if (ids.has(value)) ctx.addIssue({ code: "custom", message: "Duplicate ID", path });
    ids.add(value);
  });
  if (targets.size > pageForgeSectionLimits.nodes)
    ctx.addIssue({ code: "custom", message: "Too many content nodes" });
  if (new TextEncoder().encode(JSON.stringify(section)).length > pageForgeSectionLimits.bytes)
    ctx.addIssue({ code: "custom", message: "Section exceeds page byte limit" });
});
