import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProfileMenuBackdrop } from "./ProfileMenuBackdrop";

const meta = {
  component: ProfileMenuBackdrop,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Profile Menu Backdrop",
} satisfies Meta<typeof ProfileMenuBackdrop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="relative h-40 w-72 overflow-hidden rounded-lg border border-border bg-card">
      <ProfileMenuBackdrop {...args} />
    </div>
  ),
};
