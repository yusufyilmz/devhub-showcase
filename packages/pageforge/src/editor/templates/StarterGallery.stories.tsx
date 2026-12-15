import type { Meta, StoryObj } from "@storybook/react-vite";

import { StarterApplyForm } from "./StarterApplyForm";
import { StarterGallery } from "./StarterGallery";

const meta = {
  args: { sitesPath: "/studio/sites" },
  component: StarterGallery,
  id: "apps-my-dev-studio-views-pageforge-starter-gallery",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-19743",
    },
    layout: "fullscreen",
  },
  title: "PageForge/Templates/Starter Gallery",
} satisfies Meta<typeof StarterGallery>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Browse: Story = {};
export const Configure: Story = {
  render: () => (
    <StarterGallery selected="studio-starter" sitesPath="/studio/sites">
      <StarterApplyForm
        action={async () => "duplicate"}
        pages={[
          { key: "intro", title: "Home" },
          { key: "about", title: "About" },
        ]}
        requestId="10000000-0000-4000-8000-000000000001"
      />
    </StarterGallery>
  ),
};

export const SaaSMinimal: Story = {
  name: "SaaS Minimal",
  render: () => (
    <StarterGallery selected="saas-minimal" sitesPath="/studio/sites">
      <StarterApplyForm
        action={async () => "duplicate"}
        pages={[{ key: "intro", title: "Home" }]}
        requestId="10000000-0000-4000-8000-000000000003"
      />
    </StarterGallery>
  ),
};
