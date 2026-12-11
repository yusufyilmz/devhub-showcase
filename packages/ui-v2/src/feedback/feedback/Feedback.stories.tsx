import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Feedback } from "./Feedback";
import {
  FeedbackReviewExamples,
  FeedbackToastLifecycle,
  LoadingComparison,
  SelectionAndDismissal,
} from "./FeedbackReview.examples";

const meta = {
  args: {
    description: "Review your changes before publishing.",
    showClose: true,
    showDescription: true,
    title: "Heads up",
    type: "info",
  },
  argTypes: {
    presentation: { control: "select", options: ["inline", "toast"] },
    type: { control: "select", options: ["info", "success", "warning", "danger"] },
  },
  component: Feedback,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Feedback",
} satisfies Meta<typeof Feedback>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Types: Story = {
  render: () => (
    <div className="flex w-[360px] flex-col gap-3">
      <Feedback title="Heads up" type="info" />
      <Feedback title="Published" type="success" />
      <Feedback title="Check the domain" type="warning" />
      <Feedback title="Publish failed" type="danger" />
    </div>
  ),
};

export const Toast: Story = {
  args: { presentation: "toast" },
};

export const InteractionReview: Story = {
  parameters: { layout: "padded" },
  render: () => <FeedbackReviewExamples />,
};

export const ToastLifecycle: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Dismiss" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("button", { name: "Show notification" })).toHaveFocus();
    await waitFor(() => expect(canvas.queryByText("Draft saved")).not.toBeInTheDocument());
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText("Draft saved")).toBeInTheDocument();
  },
  render: () => <FeedbackToastLifecycle />,
};

export const ThemeComparison: Story = {
  parameters: { layout: "padded" },
  render: () => <SelectionAndDismissal />,
};

export const LoadingMotion: Story = {
  parameters: { layout: "padded" },
  render: () => <LoadingComparison />,
};
