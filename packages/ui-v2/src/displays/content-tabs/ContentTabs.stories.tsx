import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContentTabs } from "./ContentTabs";

const items = [
  {
    content:
      "Understand the people you are designing for, test the important assumptions and agree what to build next.",
    id: "research",
    title: "Research",
  },
  {
    content: "Shape the product flow around one measurable outcome and a clear first release.",
    id: "product",
    title: "Product",
  },
  {
    content: "Build reusable components and tokens so every page follows the same rules.",
    id: "systems",
    title: "Systems",
  },
];

const meta = {
  args: {
    defaultSelectedId: "research",
    items,
    label: "Work areas",
  },
  component: ContentTabs,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[1080px]">
      <ContentTabs {...args} />
    </div>
  ),
  title: "UI V2/Displays/Content Tabs",
} satisfies Meta<typeof ContentTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SecondSelected: Story = {
  args: { defaultSelectedId: "product" },
};

export const Narrow: Story = {
  render: (args) => (
    <div className="max-w-[320px]">
      <ContentTabs {...args} />
    </div>
  ),
};
