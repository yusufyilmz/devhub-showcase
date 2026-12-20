import type { PortfolioSummary } from "./types";

export type SummarySectionOptions = {
  profile: PortfolioSummary;
  featured?: boolean;
  variant?: "plain" | "framed";
};
