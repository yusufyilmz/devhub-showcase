import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudioHome } from "./studio-home";

const meta = {
  args: { builderEnabled: true, sites: [] },
  component: StudioHome,
  title: "Apps/My Dev Studio/Views/Studio/Studio Home",
} satisfies Meta<typeof StudioHome>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoSites: Story = {};
export const Turkish: Story = { args: { locale: "tr" } };
export const TwoSites: Story = {
  args: {
    portfolioHref: "/yusuf/edit",
    sites: [
      { handle: "olive-kitchen", id: "olive", settings: { title: "Olive Kitchen" } },
      { handle: null, id: "second", settings: { title: "My next site" } },
    ],
  },
};
