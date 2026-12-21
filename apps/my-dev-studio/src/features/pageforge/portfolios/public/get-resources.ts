import { createPortfolioResourceLoader } from "@internal/lib/services/portfolio-resources";
import { logger } from "@internal/utils/logger";

import { env } from "@/env";
import { getPublishedProfile } from "@/features/cv/services/get-published-profile";
import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

export const loadPageResources = createPortfolioResourceLoader({
  configured: () => Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY),
  getPublishedProfile,
  logger,
  portfolioAccessConfiguration,
});
