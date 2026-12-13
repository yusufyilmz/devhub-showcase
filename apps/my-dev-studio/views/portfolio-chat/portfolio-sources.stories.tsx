import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioSources } from "./portfolio-sources";

const meta = {
  component: PortfolioSources,
  title: "Apps/My Dev Studio/Views/Portfolio Chat/Portfolio Sources",
} satisfies Meta<typeof PortfolioSources>;

export default meta;

export const PublishedSections: StoryObj<typeof meta> = {
  args: {
    sources: [
      { href: "/alex#work", label: "Selected work" },
      { href: "/alex#experience", label: "Experience" },
    ],
  },
};
