import { type PortfolioWorkspace, ReviewState } from "@internal/types";
import type { Logger } from "@internal/utils/logger";

import {
  createPortfolioAccessServer,
  type PortfolioAccessConfiguration,
} from "../../../db/portfolio-access";
import { ReferralService } from "../../../repositories/pageforge/portfolio/referral";
import { ReviewService } from "../../../repositories/pageforge/portfolio/review";
import { getProfileWorkspaceClient } from "../../profile/workspace-client";

/** Review queue, moderation and referral intake */
export function createPortfolioReviewService({
  requireAdmin,
  portfolioAccessConfiguration,
  logger,
}: {
  requireAdmin: () => Promise<PortfolioWorkspace>;
  portfolioAccessConfiguration: () => PortfolioAccessConfiguration;
  logger: Logger;
}) {
  async function getModeratedPortfolioUsername() {
    return (await (await requireAdmin()).readProfile())?.username ?? null;
  }

  async function loadPendingPortfolioReviews() {
    try {
      const client = getProfileWorkspaceClient(await requireAdmin());
      return await new ReviewService(logger, client).getPendingReviews();
    } catch {
      logger.error("Could not load the portfolio review queue");
      return null;
    }
  }

  async function decidePortfolioReview(id: string, state: ReviewState, updatedAt: string) {
    if (
      typeof id !== "string" ||
      !id.trim() ||
      typeof updatedAt !== "string" ||
      !Number.isFinite(Date.parse(updatedAt)) ||
      (state !== ReviewState.APPROVED && state !== ReviewState.REJECTED)
    ) {
      return "error";
    }

    try {
      const client = getProfileWorkspaceClient(await requireAdmin());
      const saved = await new ReviewService(logger, client).update(id, { state, updatedAt });
      return saved ? "saved" : "conflict";
    } catch {
      return "error";
    }
  }

  async function savePortfolioReferral(category: string, answer: string, sessionId: string) {
    const { client } = createPortfolioAccessServer(portfolioAccessConfiguration());
    await new ReferralService(logger, client).saveReferral(category, answer, sessionId);
  }

  return {
    decidePortfolioReview,
    getModeratedPortfolioUsername,
    loadPendingPortfolioReviews,
    savePortfolioReferral,
  };
}
