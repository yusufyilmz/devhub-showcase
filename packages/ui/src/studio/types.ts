import type { PortfolioProfile } from "@shared/types";

export type PortfolioEditorProps = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
