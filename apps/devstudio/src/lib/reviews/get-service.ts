import { createPortfolioReviewService } from "@internal/lib/services/portfolio-reviews";
import { logger } from "@internal/utils/logger";

import { requireAdmin } from "@/lib/auth/get-auth";
import { portfolioAccessConfiguration } from "@/lib/pageforge/portfolios/public/get-access-session";

export const {
  decidePortfolioReview,
  getModeratedPortfolioUsername,
  loadPendingPortfolioReviews,
  savePortfolioReferral,
} = createPortfolioReviewService({ logger, portfolioAccessConfiguration, requireAdmin });
