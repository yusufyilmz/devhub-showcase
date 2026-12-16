import { managedPortfolioWorkspace } from "@shared/lib/services/managed-portfolios";
import { createProfileHistory } from "@shared/lib/services/profile-history";

import { requireWorkspace } from "@/features/auth/get-auth";

export const { listProfileHistory, readProfileRevision } = createProfileHistory({
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
