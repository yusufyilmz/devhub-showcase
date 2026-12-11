import type { Meta, StoryObj } from "@storybook/react-vite";
import { Briefcase } from "lucide-react";

import { ProfileMenuItem } from "./ProfileMenuItem";

const meta = {
  args: { children: "My portfolio", href: "#", icon: <Briefcase /> },
  component: ProfileMenuItem,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Profile Menu Item",
} satisfies Meta<typeof ProfileMenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Hover: Story = { args: { state: "hover" } };

export const Destructive: Story = {
  args: { children: "Sign out", href: undefined, state: "destructive" },
};

export const Comfortable: Story = { args: { density: "comfortable" } };

export const WrappedFocus: Story = {
  args: {
    children: "Manage portfolio visibility and account preferences",
    className: "w-56",
    state: "focus",
  },
};
