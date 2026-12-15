import type { Meta, StoryObj } from "@storybook/react-vite";

import { SiteAppsView } from "./SiteAppsView";

const meta = {
  args: {
    back: "/studio/sites/10000000-0000-4000-8000-000000000001",
    siteTitle: "Fictional studio",
  },
  component: SiteAppsView,
  id: "apps-my-dev-studio-views-pageforge-site-apps-view",
  title: "PageForge/Site/Apps",
} satisfies Meta<typeof SiteAppsView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ComingSoon: Story = {};
