import type { Meta, StoryObj } from "@storybook/react-vite";

import { Banner } from "./Banner";

const meta = {
  args: { children: "Your workspace is private until you publish.", tone: "default" },
  argTypes: {
    tone: { control: "select", options: ["default", "info", "success", "error"] },
  },
  component: Banner,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Feedback/Banner",
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-3">
      <Banner>Your workspace is private until you publish.</Banner>
      <Banner tone="info">A new version is ready to review.</Banner>
      <Banner tone="success">Your portfolio is live.</Banner>
      <Banner tone="error">Publishing failed. Try again.</Banner>
    </div>
  ),
};
