import { useEffect } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { ToastProvider } from "./ToastProvider";
import { ToastViewport } from "./ToastViewport";
import { type ToastType, useToast } from "./toast-context";

function Actions() {
  const { showError, showInfo, showSuccess, showWarning } = useToast();
  return (
    <>
      <div className="flex flex-wrap justify-center gap-sm">
        <Button onClick={() => showSuccess("Changes saved")}>Save</Button>
        <Button onClick={() => showInfo("Draft is still private")} variant="secondary">
          Check draft
        </Button>
        <Button onClick={() => showWarning("Check the domain")} variant="secondary">
          Check domain
        </Button>
        <Button onClick={() => showError("Publish failed")} variant="secondary">
          Publish
        </Button>
      </div>
      <ToastViewport />
    </>
  );
}

function Shown({ severity, message }: { severity: ToastType; message: string }) {
  const { showError, showInfo, showSuccess, showWarning } = useToast();
  const show = { error: showError, info: showInfo, success: showSuccess, warning: showWarning }[
    severity
  ];
  useEffect(() => show(message), [show, message]);
  return <ToastViewport className="static p-0" />;
}

const meta = {
  args: { children: <Actions /> },
  component: ToastProvider,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Feedback/Toast/Toast Provider",
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("status")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Changes saved");
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await waitFor(() => expect(canvas.queryByRole("status")).toBeNull());
  },
};

/** The severities the provider can hand to the viewport. */
export const Variants: Story = {
  play: async ({ canvas }) => {
    // Each provider shows its message from an effect, which can run after play starts.
    await waitFor(() => expect(canvas.getAllByRole("button", { name: "Dismiss" })).toHaveLength(4));
  },
  render: () => (
    <VariantGallery
      variants={(
        [
          ["success", "Changes saved"],
          ["info", "Draft is still private"],
          ["warning", "Check the domain"],
          ["error", "Publish failed"],
        ] as const
      ).map(([severity, message]) => [
        severity,
        <ToastProvider key={severity}>
          <Shown message={message} severity={severity} />
        </ToastProvider>,
      ])}
    />
  ),
};

export const ReplacesMessage: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await userEvent.click(canvas.getByRole("button", { name: "Publish" }));
    await waitFor(() => expect(canvas.getByText("Publish failed")).toBeVisible());
    await expect(canvas.queryByText("Changes saved")).toBeNull();
  },
};
