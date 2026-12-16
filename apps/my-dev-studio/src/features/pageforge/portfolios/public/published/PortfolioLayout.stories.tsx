import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioLayout } from "@shared/pageforge/portfolio/ui";
import { pageProfile } from "@shared/test-fixtures/page-profile";

const meta = {
  args: { profile: pageProfile, username: "alex-morgan" },
  component: PortfolioLayout,
  decorators: [(Story) => <Story />],
  id: "apps-my-dev-studio-views-published-portfolio-layout",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Portfolio/Published/Portfolio Layout",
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
