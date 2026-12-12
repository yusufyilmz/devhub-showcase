import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@shared/ui/button";

import { StudioPageHeading } from "./studio-page-heading";

const meta = {
  component: StudioPageHeading,
  title: "Apps/My Dev Studio/Views/Studio/Page Heading",
} satisfies Meta<typeof StudioPageHeading>;

export default meta;

export const Workspace: StoryObj<typeof meta> = {
  args: {
    actions: (
      <Button href="/studio/sites" presentation="expressive">
        Open sites
      </Button>
    ),
    description: "Manage your site pages and published settings.",
    eyebrow: "Studio",
    title: "Your workspace",
  },
};
