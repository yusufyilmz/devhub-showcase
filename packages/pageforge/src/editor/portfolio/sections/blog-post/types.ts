import type { CustomSection, PortfolioLanguage } from "@internal/types";

export type PostOptions = {
  item: CustomSection["items"][number];
  language?: PortfolioLanguage;
};
