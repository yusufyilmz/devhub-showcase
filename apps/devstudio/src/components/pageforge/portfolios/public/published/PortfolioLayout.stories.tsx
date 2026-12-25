import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioLayout } from "@internal/pageforge/portfolio/ui";

import { pageProfile } from "@/lib/pageforge/portfolios/public/__mocks__/page-profile";

const meta = {
  args: { profile: pageProfile, username: "alex-morgan" },
  component: PortfolioLayout,
  decorators: [(Story) => <Story />],
  id: "apps-devstudio-views-published-portfolio-layout",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Portfolios/Public/Published/Portfolio Layout",
} satisfies Meta<typeof PortfolioLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Designer: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /AM.*Alex Morgan/ })).toHaveAttribute(
      "href",
      "#main-content",
    );
    await expect(canvas.getByRole("link", { name: /Download CV/i })).toHaveAttribute(
      "href",
      "/alex-morgan/cv.pdf",
    );
    await expect(canvas.getByRole("link", { name: /Explore.*work/i })).toHaveAttribute(
      "href",
      "#work",
    );
  },
};
export const Consultant: Story = {
  args: { profile: { ...pageProfile, portfolioType: "consultant" } },
};
export const Minimal: Story = {
  args: { profile: { ...pageProfile, portfolioType: "minimal" } },
};
