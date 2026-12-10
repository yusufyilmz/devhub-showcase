import type { Meta, StoryObj } from "@storybook/react-vite";

import { UserMenuTrigger } from "./UserMenuTrigger";

const meta = {
  args: { initials: "AR", name: "Alex Rivera", subtitle: "Pro plan" },
  component: UserMenuTrigger,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/UserMenuTrigger",
} satisfies Meta<typeof UserMenuTrigger>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const Compact: Story = { args: { layout: "compact" } };

export const Centered: Story = { args: { layout: "centered" } };
