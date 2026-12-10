import type { Meta, StoryObj } from "@storybook/react-vite";

import { NumberedDisclosureItem } from "./NumberedDisclosureItem";

const meta = {
  args: {
    answer: "A focused design sprint usually takes two weeks.",
    number: "01",
    question: "How long does a project take?",
  },
  component: NumberedDisclosureItem,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[744px]">
      <NumberedDisclosureItem {...args} />
    </div>
  ),
  title: "UI V2/Displays/Numbered Disclosure Item",
} satisfies Meta<typeof NumberedDisclosureItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
};

export const Narrow: Story = {
  render: (args) => (
    <div className="max-w-[320px]">
      <NumberedDisclosureItem {...args} />
    </div>
  ),
};
