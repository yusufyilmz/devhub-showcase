import { createPortfolioReviewService } from "@internal/lib/services/portfolio-reviews";
import { logger } from "@internal/utils/logger";

import { requireAdmin } from "@/features/auth/services/get-auth";
import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

export const {
  decidePortfolioReview,
  getModeratedPortfolioUsername,
  loadPendingPortfolioReviews,
  savePortfolioReferral,
} = createPortfolioReviewService({ logger, portfolioAccessConfiguration, requireAdmin });
