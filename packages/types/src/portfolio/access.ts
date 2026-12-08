import type { ProfileSnapshot } from "../profile/profile-snapshot";

export type PortfolioWorkspace = {
  readProfile: () => Promise<ProfileSnapshot | null>;
};
