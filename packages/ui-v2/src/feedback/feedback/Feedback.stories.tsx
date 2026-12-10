import type { Meta, StoryObj } from "@storybook/react-vite";

import { Feedback } from "./Feedback";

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
  title: "UI v2/Feedback/Feedback",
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
