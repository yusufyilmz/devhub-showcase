import type { PortfolioProfile } from "@internal/types";

export type Props = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
