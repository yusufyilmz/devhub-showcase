import { describe, expect, it } from "vitest";

import { evaluateSellerVerification, type SellerVerificationPolicy } from "./seller-verification";

const policy: SellerVerificationPolicy = {
  minAverageStars: 4.5,
  minCompletedSales: 20,
  minEligibleReviews: 10,
  version: 1,
};

const metrics = {
  eligibleCompletedSales: 20,
  eligibleReviews: 10,
  eligibleStarSum: 45,
  goodStanding: true,
};

describe("earned seller verification", () => {
  it("grants only when every configured threshold and good standing are met", () => {
    expect(evaluateSellerVerification(metrics, policy)).toEqual({
      averageStars: 4.5,
      policyVersion: 1,
      reasons: [],
      verified: true,
    });
  });

  it("rejects sellers who have only 19 qualifying sales", () => {
    expect(
      evaluateSellerVerification({ ...metrics, eligibleCompletedSales: 19 }, policy).reasons,
    ).toContain("sales");
  });

  it("does not round 4.49 up to the 4.5 threshold", () => {
    expect(
      evaluateSellerVerification(
        {
          ...metrics,
          eligibleCompletedSales: 100,
          eligibleReviews: 100,
          eligibleStarSum: 449,
        },
        policy,
      ).reasons,
    ).toContain("rating");
  });

  it("requires at least ten eligible verified-purchase reviews", () => {
    expect(
      evaluateSellerVerification(
        {
          ...metrics,
          eligibleReviews: 9,
          eligibleStarSum: 41,
        },
        policy,
      ).reasons,
    ).toContain("reviews");
  });

  it("never gives a badge to unrated sellers", () => {
    expect(
      evaluateSellerVerification(
        {
          ...metrics,
          eligibleReviews: 0,
          eligibleStarSum: 0,
        },
        policy,
      ),
    ).toMatchObject({ averageStars: null, verified: false });
  });

  it("removes privileges when an account is on hold", () => {
    expect(
      evaluateSellerVerification({ ...metrics, goodStanding: false }, policy).reasons,
    ).toContain("standing");
  });

  it("rejects invalid, impossible or client-forged metric combinations", () => {
    expect(() =>
      evaluateSellerVerification(
        {
          ...metrics,
          eligibleReviews: 21,
        },
        policy,
      ),
    ).toThrow("invalid_seller_verification_inputs");
    expect(() =>
      evaluateSellerVerification(
        {
          ...metrics,
          eligibleStarSum: 55,
        },
        policy,
      ),
    ).toThrow("invalid_seller_verification_inputs");
  });
});
