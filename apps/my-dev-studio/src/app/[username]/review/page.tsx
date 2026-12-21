import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { StudioPageHeading } from "@mydevstudio/ui/studio";

import { ReviewSection } from "@/features/pageforge/portfolios/review-section";
import {
  getModeratedPortfolioUsername,
  loadPendingPortfolioReviews,
} from "@/features/reviews/services/get-service";

import { handleSubmitReviewAction } from "../../actions";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Portfolio reviews",
};

export default async function PortfolioReviewPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const moderatedUsername = await getModeratedPortfolioUsername().catch(() => redirect("/login"));
  if (!moderatedUsername || moderatedUsername !== username) notFound();

  const reviews = await loadPendingPortfolioReviews();

  return (
    <main
      className="studio [max-width:1160px] [padding:var(--studio-top,_36px)_40px_var(--studio-bottom,_80px)] [margin:auto] max-[767px]:[padding:var(--studio-top,_20px)_18px_var(--studio-bottom,_50px)] [&.studio-editor]:[max-width:none] [padding:0_32px_96px_0] max-[767px]:[&.studio-editor]:[padding:20px_16px_104px] [--studio-bottom:0px]"
      id="admin-content"
    >
      <StudioPageHeading
        description="Review referrals submitted for your portfolio."
        eyebrow="Portfolio moderation"
        title="Pending reviews"
      />
      {reviews ? (
        <ReviewSection
          handleReview={async (reviewId, status, updatedAt) => {
            "use server";
            const result = await handleSubmitReviewAction(reviewId, status, updatedAt);
            return result ? "saved" : "error";
          }}
          reviews={reviews}
        />
      ) : (
        <p
          className="editor-card mb-[18px] rounded-[14px] border border-border bg-card p-7 max-[767px]:p-[18px]"
          role="alert"
        >
          Couldn’t load your reviews. Refresh to try again.
        </p>
      )}
    </main>
  );
}
