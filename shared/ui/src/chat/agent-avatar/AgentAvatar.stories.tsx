import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { AgentAvatar, type AgentAvatarActivity, type AgentAvatarAgent } from "./AgentAvatar";

const agents: readonly AgentAvatarAgent[] = ["studio", "portfolio", "fitness", "neutral"];
const activities: readonly AgentAvatarActivity[] = [
  "idle",
  "listening",
  "thinking",
  "writing",
  "happy",
  "error",
];

const meta = {
  args: { activity: "idle", agent: "studio" },
  argTypes: {
    activity: { control: "select", options: activities },
    agent: { control: "select", options: agents },
  },
  component: AgentAvatar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Chat/Agent Avatar",
} satisfies Meta<typeof AgentAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="size-22">
      <AgentAvatar {...args} />
    </div>
  ),
};

export const Variants: Story = {
  play: async ({ canvasElement }) => {
    for (const activity of ["thinking", "writing", "happy"]) {
      const avatar = canvasElement.querySelector(`[data-activity="${activity}"]`);
      await expect(avatar?.getAttribute("class")).toContain(
        activity === "happy" ? "--shadow-sm" : "--shadow-md",
      );
    }
  },
  render: () => (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {agents.flatMap((agent) =>
        activities.map((activity) => (
          <div className="flex flex-col items-center gap-1" key={`${agent}-${activity}`}>
            <div className="size-16">
              <AgentAvatar activity={activity} agent={agent} />
            </div>
            <span className="text-center text-xs text-muted-foreground">
              {agent} · {activity}
            </span>
          </div>
        )),
      )}
    </div>
  ),
};
