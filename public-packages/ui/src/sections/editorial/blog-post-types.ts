import type { PortfolioLanguage } from "../../portfolio/languages";
import type { CustomSection } from "../types";

export type PostOptions = {
  item: CustomSection["items"][number];
  language?: PortfolioLanguage;
};
