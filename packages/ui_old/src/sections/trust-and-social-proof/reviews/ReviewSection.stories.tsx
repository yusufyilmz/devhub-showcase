import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ReviewState } from "@shared/types/db";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { ReviewSection } from "./ReviewSection";
import type { ReviewSectionProps } from "./types";

const updatedAt = "2026-03-08T12:00:00.000Z";
const pending: NonNullable<ReviewSectionProps["reviews"]> = [
  {
    comment: null,
    createdAt: updatedAt,
    id: "pending-review",
    referral: {
      contactInfo: null,
      createdAt: updatedAt,
      feedback: "Alex made the archive easier for our team to use.",
      id: "feature-referral",
      name: "Morgan Lee",
      recommendation: null,
      relationship: "Project collaborator",
      sessionId: "fictional-session",
      updatedAt,
    },
    referralId: "feature-referral",
    state: ReviewState.PENDING,
    updatedAt,
  },
];

function reviewHandler() {
  return fn<ReviewSectionProps["handleReview"]>(async () => "saved");
}

const meta = {
  args: { handleReview: reviewHandler(), reviews: pending },
  component: ReviewSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-review-section",
  title: "UI Old/Sections/Trust And Social Proof/Reviews/Review Section",
} satisfies Meta<typeof ReviewSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PendingReviewQueue: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("1 pending")).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Morgan Lee" })).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Approve testimonial from Morgan Lee" }),
    ).toBeEnabled();
    await expect(
      canvas.getByRole("button", { name: "Reject testimonial from Morgan Lee" }),
    ).toBeEnabled();
  },
};

export const ApprovePendingReview: Story = {
  args: { handleReview: reviewHandler() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Approve testimonial from Morgan Lee" }),
    );
    await expect(args.handleReview).toHaveBeenCalledWith(
      "pending-review",
      ReviewState.APPROVED,
      updatedAt,
    );
  },
};

export const RejectPendingReview: Story = {
  args: { handleReview: reviewHandler() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Reject testimonial from Morgan Lee" }),
    );
    await expect(args.handleReview).toHaveBeenCalledWith(
      "pending-review",
      ReviewState.REJECTED,
      updatedAt,
    );
  },
};
