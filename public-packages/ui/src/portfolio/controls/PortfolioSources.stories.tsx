import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioSources } from "./PortfolioSources";

const meta = {
  component: PortfolioSources,
  id: "apps-my-dev-studio-views-porfolio-portfolio-chat-portfolio-sources",
  title: "PageForge/Portfolio/Portfolio Sources",
} satisfies Meta<typeof PortfolioSources>;

export default meta;

export const PublishedSections: StoryObj<typeof meta> = {
  args: {
    sources: [
      { href: "/alex#work", label: "Selected work" },
      { href: "/alex#experience", label: "Experience" },
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("navigation", { name: "Published portfolio sources" }),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Selected work" })).toHaveAttribute(
      "href",
      "/alex#work",
    );
  },
};
