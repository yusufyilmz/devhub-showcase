import { managedPortfolioWorkspace } from "@shared/lib/services/managed-portfolios";
import { createPublicationHandlers } from "@shared/lib/services/portfolio-publication";

import { requireWorkspace } from "@/features/auth/get-auth";
import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

export const { publicationStatus, changePublication } = createPublicationHandlers({
  portfolioAccessConfiguration,
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
