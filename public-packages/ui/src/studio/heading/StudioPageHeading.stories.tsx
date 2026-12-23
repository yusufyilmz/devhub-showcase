import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { StoryGallery } from "../../story-helpers/StoryGallery";
import { StudioPageHeading } from "./StudioPageHeading";

const meta = {
  component: StudioPageHeading,
  title: "UI/Studio/Heading/Studio Page Heading",
} satisfies Meta<typeof StudioPageHeading>;

export default meta;

export const Workspace: StoryObj<typeof meta> = {
  args: {
    actions: <Button href="/studio/sites">Open sites</Button>,
    description: "Manage your site pages and published settings.",
    eyebrow: "Studio",
    title: "Your workspace",
  },
};

export const AllVariants: StoryObj = {
  render: () => <StoryGallery stories={{ default: meta, Workspace }} />,
};
