import type { PortfolioProfile } from "@internal/types";

export type SummarySectionOptions = {
  profile?: PortfolioProfile;
  featured?: boolean;
  variant?: "plain" | "framed";
};
