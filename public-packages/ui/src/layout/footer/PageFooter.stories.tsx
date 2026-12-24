import type { Meta, StoryObj } from "@storybook/react-vite";

import { exampleFooter, turkishLayout } from "../../__mocks__/layout";
import { StoryGallery } from "../../__mocks__/StoryGallery";
import { PageFooter } from "./index";

const meta = {
  args: { footerGroups: exampleFooter("/login") },
  component: PageFooter,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Layout/Footer/Page Footer",
} satisfies Meta<typeof PageFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithCreateLink: Story = { args: { createHref: "/studio/sites/new" } };
export const Turkish: Story = {
  args: {
    createHref: "/studio/sites/new",
    footerGroups: turkishLayout.footerGroups,
    footerLabels: turkishLayout.footerLabels,
    homeHref: turkishLayout.homeHref,
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ Default, default: meta, Turkish, WithCreateLink }} wide />,
};
