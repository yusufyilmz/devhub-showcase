import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { ErrorPage } from "./ErrorPage";

const meta = {
  component: ErrorPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Layout/Page Variants/Error Page",
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Narrow: Story = {
  args: { homeHref: "/auctions" },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const InPageShell: Story = {
  decorators: [
    (Story) => (
      <main aria-label="Page recovery">
        <Story />
      </main>
    ),
  ],
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ Default, default: meta, InPageShell, Narrow }} wide />,
};
