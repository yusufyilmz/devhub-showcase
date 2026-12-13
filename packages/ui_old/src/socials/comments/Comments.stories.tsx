import type { Meta, StoryObj } from "@storybook/react-vite";

import { CommentComposer, CommentItem, CommentReactions, Comments } from "./Comments";

const comments = [
  {
    author: "Alex Rivera",
    body: "Really like this new design. The layout feels so much clearer.",
    id: "1",
    likes: 3,
    replies: [
      {
        author: "Sam Lee",
        body: "Agreed, the new navigation works well.",
        id: "1-1",
        time: "2h ago",
      },
    ],
    time: "3h ago",
  },
  {
    author: "Jordan Kim",
    body: "The mobile layout looks great too.",
    id: "2",
    likes: 3,
    time: "1h ago",
  },
  { author: "Taylor Morgan", body: "Thanks for the feedback!", id: "3", time: "30m ago" },
];

const meta = {
  args: { author: "You", comments, state: "ready" },
  component: Comments,
  decorators: [
    (Story) => (
      <div className="w-[752px]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Socials/Comments",
} satisfies Meta<typeof Comments>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Thread: Story = {};
export const Empty: Story = { args: { comments: [] } };
export const Loading: Story = { args: { state: "loading" } };
export const ErrorState: Story = { args: { state: "error" } };

export const Item: StoryObj<typeof CommentItem> = {
  render: () => (
    <CommentItem
      comment={{
        author: "Alex Rivera",
        body: "Really like this new design.",
        likes: 3,
        time: "3h ago",
      }}
      onLike={() => undefined}
      onReply={() => undefined}
    />
  ),
};

export const Composer: StoryObj<typeof CommentComposer> = {
  render: () => <CommentComposer author="Alex Rivera" placeholder="Write a comment..." />,
};

export const Reactions: StoryObj<typeof CommentReactions> = {
  render: () => (
    <CommentReactions
      reactions={[
        { actor: "Alex Rivera", id: "1" },
        { actor: "Sam Lee", id: "2" },
        { actor: "Jordan Kim", id: "3" },
      ]}
    />
  ),
};
