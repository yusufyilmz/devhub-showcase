import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { PageBanner } from "./PageBanner";

const meta = {
  component: PageBanner,
  title: "UI/Blocks/Page Banner",
} satisfies Meta<typeof PageBanner>;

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
