import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar/Team Switcher",
} satisfies Meta<typeof TeamSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
  play: async () => {
    const menu = await screen.findByRole("menu");
    await expect(getComputedStyle(menu).boxShadow).toContain("8px 16px");
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["With plan", <TeamSwitcher key="with-plan" {...args} />],
        [
          "Without plan",
          <TeamSwitcher key="without-plan" {...args} logo="S" name="Studio" plan={undefined} />,
        ],
      ]}
    />
  ),
};
