import { managedPortfolioWorkspace } from "@shared/lib/services/managed-portfolios";
import { createPublicationHandlers } from "@shared/lib/services/portfolio-publication";

import { requireWorkspace } from "@/services/admin/get-auth";
import { portfolioAccessConfiguration } from "@/services/portfolio/get-access-session";

export const { publicationStatus, changePublication } = createPublicationHandlers({
  portfolioAccessConfiguration,
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
