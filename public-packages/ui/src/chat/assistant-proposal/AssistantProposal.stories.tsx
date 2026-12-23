import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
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
  title: "UI/Chat/Assistant Proposal",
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
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Apply to draft" }));
    await expect(args.onApply).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "Edit first" }));
    await expect(args.onEdit).toHaveBeenCalledOnce();
    await userEvent.click(canvas.getByRole("button", { name: "Discard" }));
    await expect(args.onDiscard).toHaveBeenCalledOnce();
  },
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

export const AllVariants: Story = {
  render: () => (
    <StoryGallery stories={{ Default, default: meta, ReviewContent, StackedComparison }} />
  ),
};
