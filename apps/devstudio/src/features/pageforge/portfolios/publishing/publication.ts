import { managedPortfolioWorkspace } from "@internal/lib/services/managed-portfolios";
import { createPublicationHandlers } from "@internal/lib/services/portfolio-publication";

import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

import { requireWorkspace } from "../../../auth/services/get-auth";

export const { publicationStatus, changePublication } = createPublicationHandlers({
  portfolioAccessConfiguration,
  workspace: (id) => (id ? managedPortfolioWorkspace(id) : requireWorkspace()),
});
