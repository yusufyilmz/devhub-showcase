import type { Meta, StoryObj } from "@storybook/react-vite";

import { SiteAppsView } from "./site-apps-view";

const meta = {
  args: {
    back: "/studio/sites/10000000-0000-4000-8000-000000000001",
    siteTitle: "Fictional studio",
  },
  component: SiteAppsView,
  title: "Packages/Pageforge/Reference/Studio/Views/Site Apps View",
} satisfies Meta<typeof SiteAppsView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ComingSoon: Story = {};
