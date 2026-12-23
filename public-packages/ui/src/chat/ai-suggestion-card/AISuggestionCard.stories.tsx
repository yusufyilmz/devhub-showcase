import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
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
  title: "UI/Chat/AI Suggestion Card",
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

export const Hover: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: /Refine my summary/ }));
  },
};

export const Focus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: /Refine my summary/ })).toHaveFocus();
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ Default, Disabled, default: meta, Focus, Hover, Selected }} />
  ),
};
