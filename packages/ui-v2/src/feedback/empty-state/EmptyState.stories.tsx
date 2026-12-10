import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderOpen } from "lucide-react";

import { Button } from "../../actions/button";
import { EmptyState } from "./EmptyState";

const meta = {
  args: {
    description: "Add a project to start your portfolio.",
    title: "No projects yet",
  },
  component: EmptyState,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Feedback/EmptyState",
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIconAndAction: Story = {
  args: {
    actions: <Button size="sm">Add project</Button>,
    icon: <FolderOpen />,
  },
};
