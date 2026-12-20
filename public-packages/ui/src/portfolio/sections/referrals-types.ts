import type { PortfolioLanguage } from "../languages";
import type { PortfolioReferral } from "./types";

export interface ReferralItemProps {
  children?: React.ReactElement;
  referral: Pick<PortfolioReferral, "name" | "feedback" | "recommendation" | "relationship">;
}
export interface ReferralSectionProps {
  language?: PortfolioLanguage;
  referrals: PortfolioReferral[];
}
