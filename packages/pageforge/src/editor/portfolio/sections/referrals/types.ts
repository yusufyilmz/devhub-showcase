import type { PortfolioLanguage } from "@internal/types";
import type { Referral } from "@internal/types/portfolio";

export interface ReferralItemProps {
  children?: React.ReactElement;
  referral: Pick<Referral, "name" | "feedback" | "recommendation" | "relationship">;
}
export interface ReferralSectionProps {
  language?: PortfolioLanguage;
  referrals: Referral[];
}
