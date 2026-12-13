import type { Meta, StoryObj } from "@storybook/react-vite";

import { SiteLanguages } from "./site-languages";

const meta = {
  args: {
    action: async () => {},
    pages: [
      { id: "about", slug: "about", title: "About" },
      { id: "hakkinda", slug: "hakkinda", title: "Hakkında" },
    ],
    settings: {
      homePageId: null,
      navigation: [],
      schemaVersion: 1,
      theme: "system",
      title: "Olive Kitchen",
    },
    siteId: "olive",
  },
  component: SiteLanguages,
  title: "Packages/Pageforge/Reference/Studio/Views/Site Languages",
} satisfies Meta<typeof SiteLanguages>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LinkTranslation: Story = {};
export const Turkish: Story = { args: { locale: "tr", saved: "1" } };
export const Empty: Story = { args: { pages: [] } };
