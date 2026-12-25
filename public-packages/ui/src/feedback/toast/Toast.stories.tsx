import { useEffect } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Toast } from "./Toast";
import { ToastProvider } from "./ToastProvider";
import {
  LoadingComparison,
  SelectionAndDismissal,
  ToastLifecycleExample,
  ToastReviewExamples,
} from "./ToastReview.fixtures";
import { ToastViewport } from "./ToastViewport";
import { useToast } from "./toast-context";

function SavedNotification() {
  const { showSuccess } = useToast();
  useEffect(() => showSuccess("Changes saved"), [showSuccess]);
  return <ToastViewport />;
}

const meta = {
  args: {
    description: "Review your changes before publishing.",
    showClose: true,
    showDescription: true,
    title: "Heads up",
    type: "info",
  },
  argTypes: {
    presentation: { control: "select", options: ["inline", "toast", "compact"] },
    type: { control: "select", options: ["info", "success", "warning", "danger"] },
  },
  component: Toast,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Toast",
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Types: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="mx-auto flex w-90 max-w-full flex-col gap-sm">
      <Toast title="Heads up" type="info" />
      <Toast title="Published" type="success" />
      <Toast title="Check the domain" type="warning" />
      <Toast title="Publish failed" type="danger" />
    </div>
  ),
};

export const Floating: Story = {
  args: { presentation: "toast" },
  play: async ({ canvas }) => {
    const toast = canvas.getByRole("status");
    await expect(getComputedStyle(toast).boxShadow).toContain("0px 5px 10px 0px");
  },
};

export const Compact: Story = {
  args: { onClose: fn(), presentation: "compact" },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByText("Review your changes before publishing.")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
  render: (args) => (
    <div className="grid w-full max-w-60 gap-s">
      <Toast {...args} title="Draft is still private" type="info" />
      <Toast {...args} showClose={false} title="Draft saved" type="success" />
      <Toast {...args} showClose={false} title="Could not save your draft" type="danger" />
    </div>
  ),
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Info",
          <Toast
            description="Review your changes before publishing."
            key="Info"
            title="Heads up"
            type="info"
          />,
        ],
        [
          "Success",
          <Toast description="Your site is live." key="Success" title="Published" type="success" />,
        ],
        [
          "Warning",
          <Toast
            description="Verify the DNS settings before publishing."
            key="Warning"
            title="Check the domain"
            type="warning"
          />,
        ],
        [
          "Danger",
          <Toast
            description="Your changes are still here."
            key="Danger"
            title="Publish failed"
            type="danger"
          />,
        ],
        ["Floating · dismissible", <ToastLifecycleExample key="Floating · dismissible" />],
        [
          "Compact",
          <Toast key="Compact" presentation="compact" title="Draft saved" type="success" />,
        ],
        [
          "Without description",
          <Toast
            description="Review your changes before publishing."
            key="Without description"
            showDescription={false}
            title="Draft saved"
          />,
        ],
      ]}
    />
  ),
};

export const ControlledNotification: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await waitFor(() => expect(canvas.queryByRole("status")).toBeNull());
  },
  render: () => (
    <ToastProvider>
      <SavedNotification />
    </ToastProvider>
  ),
};
