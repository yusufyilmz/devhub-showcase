/**
 * Earned seller verification is a reputation privilege, not KYC or item authenticity.
 * Always pass authoritative server-side metrics and a versioned policy from the database.
 * The client must never decide whether it can bypass auction moderation.
 */
export type SellerVerificationPolicy = {
  version: number;
  minCompletedSales: number;
  minAverageStars: number;
  minEligibleReviews: number;
};

export type SellerReputationMetrics = {
  eligibleCompletedSales: number;
  eligibleReviews: number;
  eligibleStarSum: number;
  goodStanding: boolean;
};

export type SellerVerificationDecision = {
  verified: boolean;
  averageStars: number | null;
  reasons: Array<"sales" | "rating" | "reviews" | "standing">;
  policyVersion: number;
};

export function evaluateSellerVerification(
  metrics: SellerReputationMetrics,
  policy: SellerVerificationPolicy,
): SellerVerificationDecision {
  const { eligibleCompletedSales, eligibleReviews, eligibleStarSum, goodStanding } = metrics;
  if (
    ![eligibleCompletedSales, eligibleReviews, eligibleStarSum].every(
      (value) => Number.isSafeInteger(value) && value >= 0,
    ) ||
    eligibleReviews > eligibleCompletedSales ||
    eligibleStarSum < eligibleReviews ||
    eligibleStarSum > eligibleReviews * 5 ||
    !Number.isSafeInteger(policy.version) ||
    policy.version < 1 ||
    !Number.isSafeInteger(policy.minCompletedSales) ||
    policy.minCompletedSales < 1 ||
    !Number.isSafeInteger(policy.minEligibleReviews) ||
    policy.minEligibleReviews < 1 ||
    !Number.isFinite(policy.minAverageStars) ||
    policy.minAverageStars < 1 ||
    policy.minAverageStars > 5
  ) {
    throw new Error("invalid_seller_verification_inputs");
  }

  const averageStars = eligibleReviews === 0 ? null : eligibleStarSum / eligibleReviews;
  const reasons: SellerVerificationDecision["reasons"] = [];
  if (eligibleCompletedSales < policy.minCompletedSales) reasons.push("sales");
  if (eligibleReviews < policy.minEligibleReviews) reasons.push("reviews");
  if (averageStars === null || averageStars < policy.minAverageStars) reasons.push("rating");
  if (!goodStanding) reasons.push("standing");

  return {
    averageStars,
    policyVersion: policy.version,
    reasons,
    verified: reasons.length === 0,
  };
}
