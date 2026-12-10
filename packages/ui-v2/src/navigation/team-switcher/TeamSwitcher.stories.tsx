import type { Meta, StoryObj } from "@storybook/react-vite";

import { TeamSwitcher } from "./TeamSwitcher";

const meta = {
  args: {
    logo: "S",
    name: "Sathittham.com",
    plan: "Enterprise",
    teams: [
      { active: true, logo: "S", name: "Sathittham.com", plan: "Enterprise" },
      { logo: "A", name: "Acme", plan: "Team" },
    ],
  },
  component: TeamSwitcher,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Team Switcher",
} satisfies Meta<typeof TeamSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = { args: { defaultOpen: true } };
