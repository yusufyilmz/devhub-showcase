import type { Meta, StoryObj } from "@storybook/react-vite";

import { AgentAvatar, type AgentAvatarActivity, type AgentAvatarAgent } from "./AgentAvatar";

const agents: readonly AgentAvatarAgent[] = ["studio", "portfolio", "fitness"];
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
  title: "UI V2/Chat/Agent Avatar",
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
  render: () => (
    <div className="grid grid-cols-6 gap-3">
      {agents.flatMap((agent) =>
        activities.map((activity) => (
          <div className="flex flex-col items-center gap-1" key={`${agent}-${activity}`}>
            <div className="size-16">
              <AgentAvatar activity={activity} agent={agent} />
            </div>
            <span className="text-xs text-muted-foreground">{activity}</span>
          </div>
        )),
      )}
    </div>
  ),
};
