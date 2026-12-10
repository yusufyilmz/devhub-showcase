import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AISuggestionCard } from "./AISuggestionCard";

const meta = {
  args: {
    description: "Find the right words",
    icon: "pen",
    onClick: fn(),
    title: "Refine my summary",
  },
  component: AISuggestionCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Chat/AISuggestionCard",
} satisfies Meta<typeof AISuggestionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[320px]">
        <Story />
      </div>
    ),
  ],
};

export const Selected: Story = {
  args: { selected: true },
  decorators: [
    (Story) => (
      <div className="w-[320px]">
        <Story />
      </div>
    ),
  ],
};
