import type { PortfolioLanguage } from "@shared/types";
import type { Referral } from "@shared/types/portfolio";

export interface ReferralItemProps {
  children?: React.ReactElement;
  referral: Pick<Referral, "name" | "feedback" | "recommendation" | "relationship">;
}
export interface ReferralSectionProps {
  language?: PortfolioLanguage;
  referrals: Referral[];
}
