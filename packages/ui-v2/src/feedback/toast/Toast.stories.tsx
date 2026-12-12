import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Toast } from "./Toast";
import {
  LoadingComparison,
  SelectionAndDismissal,
  ToastLifecycleExample,
  ToastReviewExamples,
} from "./ToastReview.examples";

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
  component: Toast,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Toast",
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Types: Story = {
  render: () => (
    <div className="flex w-[360px] flex-col gap-3">
      <Toast title="Heads up" type="info" />
      <Toast title="Published" type="success" />
      <Toast title="Check the domain" type="warning" />
      <Toast title="Publish failed" type="danger" />
    </div>
  ),
};

export const Floating: Story = {
  args: { presentation: "toast" },
};

export const InteractionReview: Story = {
  parameters: { layout: "padded" },
  render: () => <ToastReviewExamples />,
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
  render: () => <ToastLifecycleExample />,
};

export const ThemeComparison: Story = {
  parameters: { layout: "padded" },
  render: () => <SelectionAndDismissal />,
};

export const LoadingMotion: Story = {
  parameters: { layout: "padded" },
  render: () => <LoadingComparison />,
};

export const WithoutDescription: Story = { args: { showDescription: false } };
