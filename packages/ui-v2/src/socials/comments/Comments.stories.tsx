import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import {
  ReviewCommentRetry,
  SocialActivityReview,
  SocialThemeReview,
} from "../SocialsReview.examples";
import { Comments, type CommentThreadEntry } from "./Comments";

const thread: CommentThreadEntry[] = [
  {
    author: "Alex Rivera",
    body: "Really like this new design. The layout feels so much clearer.",
    id: "alex",
    initials: "AR",
    likeCount: 3,
    replies: [
      {
        author: "Sam Lee",
        body: "Agreed, the spacing is easier to scan now.",
        id: "sam",
        initials: "SL",
        time: "1h ago",
      },
    ],
    time: "3h ago",
  },
  {
    author: "Jordan Kim",
    body: "The mobile layout looks great too.",
    id: "jordan",
    initials: "JK",
    time: "5h ago",
  },
];

const meta = {
  args: {
    comments: thread,
    currentUser: { initials: "YY" },
    onLike: fn(),
    onReply: fn(),
    onRetry: fn(),
    onSubmit: fn(),
  },
  argTypes: {
    state: { control: "inline-radio", options: ["ready", "loading", "error"] },
  },
  component: Comments,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Socials/Comments",
} satisfies Meta<typeof Comments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[752px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

export const Empty: Story = {
  args: { comments: [] },
  render: (args) => (
    <div className="w-[752px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

export const Expanded: Story = {
  args: { defaultExpanded: true },
  render: (args) => (
    <div className="w-[752px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

export const Compact: Story = {
  args: { compact: true, defaultExpanded: true },
  render: (args) => (
    <div className="w-[375px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

export const Loading: Story = {
  args: { state: "loading" },
  render: (args) => (
    <div className="w-[752px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

export const LoadFailed: Story = {
  args: { state: "error" },
  render: (args) => (
    <div className="w-[752px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

function PostingComments() {
  const [comments, setComments] = useState(thread);
  const [submitting, setSubmitting] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  return (
    <div className="w-[752px] max-w-full">
      <Comments
        announcement={announcement}
        comments={comments}
        currentUser={{ initials: "YY" }}
        onSubmit={(text) => {
          setSubmitting(true);
          window.setTimeout(() => {
            setComments((previous) => [
              {
                author: "You",
                body: text,
                id: `new-${previous.length}`,
                isNew: true,
                time: "Just now",
              },
              ...previous,
            ]);
            setSubmitting(false);
            setAnnouncement("Comment posted.");
          }, 400);
        }}
        submitting={submitting}
      />
    </div>
  );
}

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", { name: "Write a comment" });
    await userEvent.type(input, "Thanks for the feedback");
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByText("Comment posted.")).toBeInTheDocument();
    await expect(await canvas.findByText("Thanks for the feedback")).toBeInTheDocument();
  },
  render: () => <PostingComments />,
};

export const ActivityReview: Story = {
  parameters: { layout: "padded" },
  render: () => <SocialActivityReview />,
};

export const ThemeReview: Story = {
  parameters: { layout: "padded" },
  render: () => <SocialThemeReview />,
};

export const RetryWithDraft: Story = {
  play: async ({ canvas, userEvent }) => {
    const draft = canvas.getByRole("textbox", { name: "Write a comment" });
    await userEvent.type(draft, "Keep this draft");
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(canvas.getByText("Loading comments", { exact: true })).toBeInTheDocument();
    await expect(draft).toHaveValue("Keep this draft");
    await expect(canvas.getByRole("region", { name: "Comments" })).toHaveFocus();
  },
  render: () => <ReviewCommentRetry />,
};
