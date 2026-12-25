import { getPortfolioResources } from "@internal/pageforge/portfolio";
import type { PageResources, PortfolioWorkspace } from "@internal/types";
import type { Logger } from "@internal/utils/logger";

import {
  createPortfolioAccessServer,
  type PortfolioAccessConfiguration,
} from "../../../db/portfolio-access";
import { ReferralService } from "../../../repositories/pageforge/portfolio/referral";

/** Published resources and optional testimonials */
export function createPortfolioResourceLoader({
  getPublishedProfile,
  portfolioAccessConfiguration,
  configured,
  logger,
}: {
  getPublishedProfile: PortfolioWorkspace["readProfile"];
  portfolioAccessConfiguration: () => PortfolioAccessConfiguration;
  configured: () => boolean;
  logger: Logger;
}) {
  const loadPageResources = async (): Promise<PageResources> => {
    const snapshot = await getPublishedProfile();
    if (!snapshot) throw new Error("Profile unavailable.");
    const { profile } = snapshot;
    const resources = getPortfolioResources(profile);
    if (!configured()) return resources;
    try {
      const { client } = createPortfolioAccessServer(portfolioAccessConfiguration());
      resources.referrals = await new ReferralService(logger, client).getAll();
    } catch (error) {
      logger.warn({ error }, "Testimonials are temporarily unavailable");
    }
    return resources;
  };

  return loadPageResources;
}
