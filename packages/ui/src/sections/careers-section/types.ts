import type { PortfolioProfile } from "@shared/types";

export type Props = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
