import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AssistantProposal } from "./AssistantProposal";

const meta = {
  args: {
    currentCopy: "Seasonal plates and a table worth lingering over.",
    draftNote: "Nothing is published or saved automatically.",
    facts: ["Business hours"],
    layout: "comparison",
    onApply: fn(),
    onDiscard: fn(),
    onEdit: fn(),
    suggestedCopy:
      "Pull up a chair. We cook what the season brings, and there is no rush to leave.",
    summary: "Review the proposed update before applying it.",
  },
  component: AssistantProposal,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Chat/Assistant Proposal",
} satisfies Meta<typeof AssistantProposal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const StackedComparison: Story = {
  args: { layout: "stacked-comparison" },
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const ReviewContent: Story = {
  args: {
    layout: "review-content",
    reviewContent: (
      <p className="text-sm text-muted-foreground">
        Move the warm-up before the first working set.
      </p>
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-[640px] max-w-full">
        <Story />
      </div>
    ),
  ],
};
