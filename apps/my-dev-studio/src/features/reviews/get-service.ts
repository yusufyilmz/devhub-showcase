import { createPortfolioReviewService } from "@shared/lib/services/portfolio-reviews";
import { logger } from "@shared/utils/logger";

import { requireAdmin } from "@/features/auth/get-auth";
import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

export const {
  decidePortfolioReview,
  getModeratedPortfolioUsername,
  loadPendingPortfolioReviews,
  savePortfolioReferral,
} = createPortfolioReviewService({ logger, portfolioAccessConfiguration, requireAdmin });
