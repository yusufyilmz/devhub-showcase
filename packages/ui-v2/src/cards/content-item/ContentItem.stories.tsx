import type { Meta, StoryObj } from "@storybook/react-vite";

import { ContentItem } from "./ContentItem";

const meta = {
  args: {
    children: "Interviews, synthesis and usability testing notes from the research sprint.",
    layout: "stack",
  },
  component: ContentItem,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Content Item",
} satisfies Meta<typeof ContentItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stack: Story = {};
export const Row: Story = {
  args: {
    layout: "row",
    leading: <span aria-hidden="true" className="block size-12 rounded-md bg-muted" />,
  },
};
export const WithActions: Story = {
  args: {
    actions: (
      <button className="text-sm underline" type="button">
        Read more
      </button>
    ),
  },
};
