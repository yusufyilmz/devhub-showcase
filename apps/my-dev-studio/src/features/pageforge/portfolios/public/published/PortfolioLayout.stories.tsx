import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageProfile } from "@shared/test-fixtures/page-profile";
import { PortfolioStoryFrame } from "@shared/ui_old/storybook";

import { PortfolioLayoutView } from "@/features/pageforge/portfolios/public/published/PortfolioLayoutView";

const meta = {
  args: { profile: pageProfile, username: "alex-morgan" },
  component: PortfolioLayoutView,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "apps-my-dev-studio-views-published-portfolio-layout",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Portfolio/Published/Portfolio Layout",
} satisfies Meta<typeof PortfolioLayoutView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Designer: Story = {};
export const Consultant: Story = {
  args: { profile: { ...pageProfile, portfolioType: "consultant" } },
};
export const Minimal: Story = {
  args: { profile: { ...pageProfile, portfolioType: "minimal" } },
};
