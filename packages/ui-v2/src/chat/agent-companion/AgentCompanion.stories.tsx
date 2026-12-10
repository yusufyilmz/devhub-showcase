import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AgentNotice } from "../agent-notice";
import { AgentCompanion } from "./AgentCompanion";

const meta = {
  args: { agent: "studio", onOpen: fn(), placement: "inline" },
  component: AgentCompanion,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Chat/AgentCompanion",
} satisfies Meta<typeof AgentCompanion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Placements: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <AgentCompanion {...args} placement="inline" />
      <AgentCompanion {...args} placement="composer" />
    </div>
  ),
};

export const WithNotice: Story = {
  args: {
    agent: "studio",
    notice: (
      <AgentNotice
        actionLabel="Open workspace"
        message="Open your workspace to edit your profile and CV in one place."
        title="Your private workspace"
      />
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-[280px]">
        <Story />
      </div>
    ),
  ],
};
