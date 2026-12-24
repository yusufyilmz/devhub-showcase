import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { Button } from "../../actions/button";
import { NotificationProvider } from "./NotificationProvider";
import { NotificationViewport } from "./NotificationViewport";
import { useNotification } from "./notification-context";

function Actions() {
  const { close, notification, showError, showInfo, showSuccess, showWarning } = useNotification();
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
      <NotificationViewport notification={notification} onDismiss={close} />
    </>
  );
}

const meta = {
  args: { children: <Actions /> },
  component: NotificationProvider,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Feedback/Toast/Notification Provider",
} satisfies Meta<typeof NotificationProvider>;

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
        <NotificationViewport
          className="static p-0"
          key={severity}
          notification={{ message, open: true, severity }}
          onDismiss={() => {}}
        />,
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
