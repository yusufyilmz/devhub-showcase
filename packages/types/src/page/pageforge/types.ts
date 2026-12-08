import type { z } from "zod";

import type {
  pageForgePageContentSchema,
  pageForgePageSchema,
  pageForgePlacementSchema,
  pageForgeSectionSchema,
  pageForgeSettingsSchema,
} from "./schema";

export type PageForgeSettings = z.output<typeof pageForgeSettingsSchema>;
export type PageForgePage = z.output<typeof pageForgePageSchema>;
export type PageForgePlacement = z.output<typeof pageForgePlacementSchema>;
export type PageForgeSection = z.output<typeof pageForgeSectionSchema>;
export type PageForgeListSection = Extract<PageForgeSection, { kind: "list" }>;
export type PageForgeListItem = PageForgeListSection["items"][number];
export type PageForgeGallerySection = Extract<PageForgeSection, { kind: "gallery" }>;
export type PageForgeGalleryImage = PageForgeGallerySection["images"][number];
export type PageForgePageContent = z.output<typeof pageForgePageContentSchema>;
