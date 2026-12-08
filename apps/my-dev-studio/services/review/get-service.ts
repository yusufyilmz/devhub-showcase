import { createPortfolioReviewService } from "@shared/lib/services/portfolio-reviews";
import { logger } from "@shared/utils/logger";

import { requireAdmin } from "@/services/admin/get-auth";
import { portfolioAccessConfiguration } from "@/services/portfolio/get-access-session";

export const {
  decidePortfolioReview,
  getModeratedPortfolioUsername,
  loadPendingPortfolioReviews,
  savePortfolioReferral,
} = createPortfolioReviewService({ logger, portfolioAccessConfiguration, requireAdmin });
