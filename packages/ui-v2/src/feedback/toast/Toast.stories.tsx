import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { Toast } from "./Toast";

const meta = {
  args: { message: "Draft update", onDismiss: fn(), severity: "info" },
  argTypes: {
    severity: { control: "select", options: ["info", "success", "error"] },
  },
  component: Toast,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Toast",
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Severities: Story = {
  render: () => (
    <div className="flex w-[360px] flex-col gap-3">
      <Toast message="Draft update" severity="info" />
      <Toast message="Changes published" severity="success" />
      <Toast message="Publish failed" severity="error" />
    </div>
  ),
};
