import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageProfile } from "@shared/test-fixtures/page-profile";
import { PortfolioStoryFrame } from "@shared/ui_old/storybook";

import { PortfolioLayout } from "@/views/published/PortfolioLayout";

const meta = {
  args: { profile: pageProfile, username: "alex-morgan" },
  component: PortfolioLayout,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "Apps/My Dev Studio/Views/Published/Portfolio Layout",
} satisfies Meta<typeof PortfolioLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Designer: Story = {};
export const Consultant: Story = {
  args: { profile: { ...pageProfile, portfolioType: "consultant" } },
};
export const Minimal: Story = {
  args: { profile: { ...pageProfile, portfolioType: "minimal" } },
};
