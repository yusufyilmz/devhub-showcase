import type { z } from "zod";

import type { customSectionSchema, portfolioSectionSchema, sectionSettingsSchema } from "./schema";

export type PortfolioSectionDefinition = z.infer<typeof portfolioSectionSchema>;
export type SectionSettingsDefinition = z.infer<typeof sectionSettingsSchema>;
export type CustomSectionDefinition = z.infer<typeof customSectionSchema>;
