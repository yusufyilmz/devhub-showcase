import type { Meta, StoryObj } from "@storybook/react-vite";

import { DisclosureItem } from "./DisclosureItem";

const meta = {
  args: {
    children:
      "Yes. Start with one clear goal, such as a research sprint or a key product flow. We can agree the scope and deliverables before expanding the work.",
    title: "Can we start with a small project?",
  },
  component: DisclosureItem,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[720px]">
      <DisclosureItem {...args} />
    </div>
  ),
  title: "UI V2/Displays/Disclosure Item",
} satisfies Meta<typeof DisclosureItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
};
