import type { CustomSection, PortfolioLanguage } from "@shared/types";

export type PostOptions = {
  item: CustomSection["items"][number];
  language?: PortfolioLanguage;
};
