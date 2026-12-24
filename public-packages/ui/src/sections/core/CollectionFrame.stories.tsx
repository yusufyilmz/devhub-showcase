import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { CollectionFrame } from "./CollectionFrame";
import { SectionGrid } from "./SectionGrid";
import { research } from "./SectionViews.fixtures";

const meta = {
  args: {
    children: <SectionGrid {...research} />,
    section: {
      id: "custom-library",
      options: { alignment: "left", columns: 3, description: "A simpler way to reserve a book." },
      title: "Library research",
    },
    type: "projects",
    view: "projects",
  },
  component: CollectionFrame,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Collection Frame",
} satisfies Meta<typeof CollectionFrame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutDescription: Story = {
  args: { section: { ...meta.args.section, options: undefined } },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, WithoutDescription }} wide />,
};
