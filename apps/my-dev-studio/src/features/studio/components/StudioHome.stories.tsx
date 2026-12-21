import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudioHome } from "./StudioHome";

const meta = {
  args: { builderEnabled: true, sites: [] },
  component: StudioHome,
  title: "App/Studio/Studio Home",
} satisfies Meta<typeof StudioHome>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NoSites: Story = {};
export const BuilderDisabled: Story = {
  args: { builderEnabled: false, portfolioHref: "/owner/edit" },
};
export const Turkish: Story = { args: { locale: "tr" } };
export const TwoSites: Story = {
  args: {
    portfolioHref: "/yusuf/edit",
    sites: [
      {
        handle: "olive-kitchen",
        id: "olive",
        published: true,
        settings: { title: "Olive Kitchen" },
      },
      { handle: null, id: "second", settings: { title: "My next site" } },
    ],
  },
  play: async ({ canvas }) => {
    const open = canvas.getByRole("link", { name: "Open site · Olive Kitchen" });
    if (open.getAttribute("href") !== "/studio/sites/olive")
      throw new Error("Open site should enter the selected Site Builder.");
  },
};
