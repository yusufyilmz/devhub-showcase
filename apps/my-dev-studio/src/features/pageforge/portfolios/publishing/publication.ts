import { managedPortfolioWorkspace } from "@internal/lib/services/managed-portfolios";
import { createPublicationHandlers } from "@internal/lib/services/portfolio-publication";

import { requireWorkspace } from "@/features/auth/services/get-auth";
import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

export const { publicationStatus, changePublication } = createPublicationHandlers({
  portfolioAccessConfiguration,
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
