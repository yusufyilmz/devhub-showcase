import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { NotificationProvider } from "@internal/runtime/notifications";
import { ReviewState } from "@internal/types/portfolio";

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

function reviewHandler(result: "saved" | "error" = "saved") {
  return fn<ReviewSectionProps["handleReview"]>(async () => result);
}

const meta = {
  args: { handleReview: reviewHandler(), reviews: pending },
  component: ReviewSection,
  decorators: [
    (Story) => (
      <NotificationProvider>
        <Story />
      </NotificationProvider>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  title: "UI/Sections/Review Section",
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
    await expect(
      canvas.getByRole("button", { name: "Approving… testimonial from Morgan Lee" }),
    ).toBeDisabled();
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
    await expect(
      canvas.getByRole("button", { name: "Rejecting… testimonial from Morgan Lee" }),
    ).toBeDisabled();
  },
};

export const SaveError: Story = {
  args: { handleReview: reviewHandler("error") },
  globals: { mode: "light" },
  play: async ({ args, canvas, userEvent }) => {
    const approve = canvas.getByRole("button", { name: "Approve testimonial from Morgan Lee" });
    await userEvent.click(approve);
    await expect(args.handleReview).toHaveBeenCalledWith(
      "pending-review",
      ReviewState.APPROVED,
      updatedAt,
    );
    const alert = await canvas.findByRole("alert");
    await expect(alert).toHaveTextContent("Couldn’t save your decision. Try again.");
    await expect(alert).toHaveClass("text-destructive-text");
    await expect(approve).toBeEnabled();
  },
};

export const EmptyQueue: Story = { args: { reviews: [] } };

export const QueueUnavailable: Story = { args: { reviews: null } };
