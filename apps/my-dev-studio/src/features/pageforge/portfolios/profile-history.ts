import { managedPortfolioWorkspace } from "@internal/lib/services/managed-portfolios";
import { createProfileHistory } from "@internal/lib/services/profile-history";

import { requireWorkspace } from "@/features/auth/services/get-auth";

export const { listProfileHistory, readProfileRevision } = createProfileHistory({
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
