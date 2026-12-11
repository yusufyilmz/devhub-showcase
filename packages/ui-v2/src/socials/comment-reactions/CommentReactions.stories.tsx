import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { type CommentReaction, CommentReactions } from "./CommentReactions";

const reactions: CommentReaction[] = [
  { id: "alex", initials: "AR", kind: "like", name: "Alex Rivera" },
  { id: "sam", initials: "SL", kind: "like", name: "Sam Lee" },
  { id: "jordan", initials: "JK", kind: "like", name: "Jordan Kim" },
];

const meta = {
  args: {
    onClose: fn(),
    reactions,
    title: "Reactions",
  },
  argTypes: {
    state: { control: "inline-radio", options: ["ready", "loading", "error"] },
  },
  component: CommentReactions,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Socials/Comment Reactions",
} satisfies Meta<typeof CommentReactions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { reactions: [] },
};

export const Loading: Story = {
  args: { state: "loading" },
};

export const LoadFailed: Story = {
  args: { onRetry: fn(), state: "error" },
};

export const Interaction: Story = {
  args: { defaultFilter: "all" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const likes = canvas.getByRole("button", { name: "Likes 3" });
    await userEvent.click(likes);
    await expect(likes).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("Jordan Kim")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
  },
};
