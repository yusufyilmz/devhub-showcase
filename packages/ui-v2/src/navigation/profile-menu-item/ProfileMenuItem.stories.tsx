import type { Meta, StoryObj } from "@storybook/react-vite";
import { Briefcase } from "lucide-react";

import { ProfileMenuItem } from "./ProfileMenuItem";

const meta = {
  args: { children: "My portfolio", href: "#", icon: <Briefcase /> },
  component: ProfileMenuItem,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/ProfileMenuItem",
} satisfies Meta<typeof ProfileMenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Hover: Story = { args: { state: "hover" } };

export const Destructive: Story = {
  args: { children: "Sign out", href: undefined, state: "destructive" },
};

export const Comfortable: Story = { args: { density: "comfortable" } };
