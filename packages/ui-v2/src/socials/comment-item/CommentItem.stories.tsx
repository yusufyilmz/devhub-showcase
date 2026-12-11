import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { CommentItem } from "./CommentItem";

const meta = {
  args: {
    author: "Alex Rivera",
    body: "Really like this new design. The layout feels so much clearer.",
    initials: "AR",
    time: "3h ago",
  },
  component: CommentItem,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Socials/Comment Item",
} satisfies Meta<typeof CommentItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { likeCount: 3, onLike: fn(), onReply: fn(), onShowReactions: fn() },
  render: (args) => (
    <div className="w-[672px] max-w-full">
      <CommentItem {...args} />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[672px] max-w-full flex-col gap-(--spacing-md)">
      <p className="text-xs text-muted-foreground">Text only</p>
      <CommentItem {...args} />
      <p className="text-xs text-muted-foreground">With like count and actions</p>
      <CommentItem {...args} likeCount={3} onLike={fn()} onReply={fn()} onShowReactions={fn()} />
      <p className="text-xs text-muted-foreground">Liked by you</p>
      <CommentItem {...args} likeCount={4} liked onLike={fn()} onReply={fn()} />
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const like = canvas.getByRole("button", { name: "Like" });
    await expect(like).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(like);
    await expect(like).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("4 likes")).toBeInTheDocument();
  },
  render: (args) => {
    const [liked, setLiked] = useState(false);
    const [count, setCount] = useState(3);
    return (
      <div className="w-[672px] max-w-full">
        <CommentItem
          {...args}
          likeCount={count}
          liked={liked}
          onLike={() => {
            setLiked((value) => !value);
            setCount((value) => (liked ? value - 1 : value + 1));
          }}
          onReply={fn()}
        />
      </div>
    );
  },
};
