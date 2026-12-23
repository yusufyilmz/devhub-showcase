import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor } from "storybook/test";

import { figmaDesign } from "../../story-helpers/figmaDesign";
import { StoryGallery } from "../../story-helpers/StoryGallery";
import {
  ReviewCommentRetry,
  SocialActivityReview,
  SocialThemeReview,
} from "../SocialsReview.examples";
import { CommentComposer } from "./CommentComposer";
import { CommentItem } from "./CommentItem";
import { type CommentReaction, CommentReactions } from "./CommentReactions";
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
  component: Comments,
  parameters: { design: figmaDesign("714:6527"), layout: "padded" },
  subcomponents: { CommentComposer, CommentItem, CommentReactions },
  tags: ["autodocs"],
  title: "UI/Socials/Comment/Comments",
} satisfies Meta<typeof Comments>;

export default meta;

const threadStory = {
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
  render: (args) => (
    <div className="w-[752px] max-w-full">
      <Comments {...args} />
    </div>
  ),
} satisfies Meta<typeof Comments>;

type ThreadStory = StoryObj<typeof threadStory & { component: typeof Comments }>;

export const Default: ThreadStory = { ...threadStory };

export const Empty: ThreadStory = {
  ...threadStory,
  args: { ...threadStory.args, comments: [] },
};

export const Expanded: ThreadStory = {
  ...threadStory,
  args: { ...threadStory.args, defaultExpanded: true },
  play: async ({ canvas }) => {
    const row = (author: string) => canvas.getByText(author).closest("li");
    await expect(row("Alex Rivera")).not.toHaveClass("border-t");
    await expect(row("Sam Lee")).not.toHaveClass("border-t");
    await expect(row("Jordan Kim")).toHaveClass("border-t");
  },
};

export const Compact: ThreadStory = {
  ...threadStory,
  args: { ...threadStory.args, compact: true, defaultExpanded: true },
  render: (args) => (
    <div className="w-[375px] max-w-full">
      <Comments {...args} />
    </div>
  ),
};

export const DeepReplies: ThreadStory = {
  ...Compact,
  args: {
    ...Compact.args,
    comments: [
      {
        author: "Alex Rivera",
        body: "How does the navigation fit on a small screen?",
        id: "root",
        replies: [1, 2, 3, 4].reduceRight<CommentThreadEntry[]>(
          (replies, depth) => [
            {
              author: "AlexandraFernándezGarcíaWatanabe",
              body: "Please check the narrow preview at https://example.com/averylongunbrokenpathforasmallviewport.",
              id: String(depth),
              replies,
              time: "2h ago",
            },
          ],
          [],
        ),
        time: "Yesterday",
      },
    ],
  },
  play: async ({ canvas }) => {
    const panel = canvas.getByRole("region", { name: "Comments" });
    await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    const rows = canvas.getAllByRole("article");
    await expect(rows).toHaveLength(5);
    if (!rows[0] || !rows[1]) throw new Error("Missing parent or reply");
    await expect(rows[1].getBoundingClientRect().left - rows[0].getBoundingClientRect().left).toBe(
      20,
    );
  },
};

export const CompactPreview: ThreadStory = {
  ...Compact,
  args: { ...threadStory.args, compact: true },
};

export const Loading: ThreadStory = {
  ...threadStory,
  args: { ...threadStory.args, state: "loading" },
};

export const LoadFailed: ThreadStory = {
  ...threadStory,
  args: { ...threadStory.args, state: "error" },
};

export const CompactEmpty: ThreadStory = {
  ...CompactPreview,
  args: { ...CompactPreview.args, comments: [] },
  parameters: { design: figmaDesign("714:6828") },
};

export const CompactLoading: ThreadStory = {
  ...CompactPreview,
  args: { ...CompactPreview.args, state: "loading" },
  parameters: { design: figmaDesign("714:7032") },
};

export const CompactLoadFailed: ThreadStory = {
  ...CompactPreview,
  args: { ...CompactPreview.args, state: "error" },
  parameters: { design: figmaDesign("714:7067") },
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

export const Interaction: ThreadStory = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Write a comment" });
    await userEvent.type(input, "Thanks for the feedback");
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByText("Comment posted.")).toBeInTheDocument();
    await expect(await canvas.findByText("Thanks for the feedback")).toBeInTheDocument();
  },
  render: () => <PostingComments />,
};

function RetryPost() {
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [posted, setPosted] = useState<CommentThreadEntry[]>([]);
  async function post(body: string) {
    setPending(true);
    try {
      await new Promise<void>((resolve, reject) =>
        window.setTimeout(() => (failed ? resolve() : reject(new Error("Offline"))), 150),
      );
      setPosted((previous) => [
        { author: "You", body, id: `new-${previous.length}`, isNew: true, time: "Just now" },
        ...previous,
      ]);
      setDraft("");
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }
  return (
    <Comments
      announcement={posted.length ? "Comment posted." : undefined}
      comments={[...posted, ...thread]}
      draft={draft}
      onDraftChange={setDraft}
      onSubmit={post}
      submitError={failed && !pending ? "Could not post. Try again." : undefined}
      submitting={pending}
    />
  );
}

export const PostFailureRecovery: ThreadStory = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Write a comment" });
    const draft = "The navigation still works when the section title wraps onto a second line.";
    await userEvent.type(input, draft);
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Could not post");
    await expect(input).toHaveFocus();
    await expect(input).toHaveValue(draft);
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByText("Comment posted.")).toBeInTheDocument();
    await expect(input).toHaveValue("");
    await expect(canvas.getByText(draft).closest("article")).toHaveAttribute("data-new", "true");
    await expect(canvas.queryByRole("alert")).toBeNull();
  },
  render: () => <RetryPost />,
};

export const Disclosure: ThreadStory = {
  ...threadStory,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "View more comments" });
    toggle.focus();
    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveFocus();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Jordan Kim").closest("article")).not.toHaveAttribute("data-new");
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.queryByText("Jordan Kim")).toBeNull());
    await expect(toggle).toHaveFocus();
  },
};

export const ActivityReview: ThreadStory = {
  parameters: { layout: "padded" },
  render: () => <SocialActivityReview />,
};

export const ThemeReview: ThreadStory = {
  parameters: { layout: "padded" },
  render: () => <SocialThemeReview />,
};

export const RetryWithDraft: ThreadStory = {
  play: async ({ canvas, userEvent }) => {
    const draft = canvas.getByRole("textbox", { name: "Write a comment" });
    await userEvent.type(draft, "Keep this draft");
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(await canvas.findByText("Loading comments")).toBeInTheDocument();
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Could not load comments");
    await expect(draft).toHaveValue("Keep this draft");
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(canvas.getAllByRole("article").length).toBeGreaterThan(0));
    await expect(draft).toHaveValue("Keep this draft");
    await expect(canvas.getByRole("region", { name: "Comments" })).toHaveFocus();
  },
  render: () => <ReviewCommentRetry />,
};

const itemStory = {
  args: {
    author: "Alex Rivera",
    body: "Really like this new design. The layout feels so much clearer.",
    initials: "AR",
    time: "3h ago",
  },
} satisfies Meta<typeof CommentItem>;

type ItemStory = StoryObj<typeof itemStory & { component: typeof CommentItem }>;

export const Item: ItemStory = {
  ...itemStory,
  args: { ...itemStory.args, likeCount: 3, onLike: fn(), onReply: fn(), onShowReactions: fn() },
  render: (args) => (
    <div className="w-[672px] max-w-full">
      <CommentItem {...args} />
    </div>
  ),
};

export const ItemVariants: ItemStory = {
  ...itemStory,
  render: (args) => (
    <div className="flex w-[672px] max-w-full flex-col gap-md">
      <p className="text-xs text-muted-foreground">Text only</p>
      <CommentItem {...args} />
      <p className="text-xs text-muted-foreground">With like count and actions</p>
      <CommentItem {...args} likeCount={3} onLike={fn()} onReply={fn()} onShowReactions={fn()} />
      <p className="text-xs text-muted-foreground">Liked by you</p>
      <CommentItem {...args} likeCount={4} liked onLike={fn()} onReply={fn()} />
    </div>
  ),
};

export const ItemInteraction: ItemStory = {
  ...itemStory,
  play: async ({ canvas, userEvent }) => {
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

const composerStory = {
  args: {
    initials: "AR",
    onAddEmoji: fn(),
    onAddMedia: fn(),
    onSubmit: fn(),
    placeholder: "Write a comment...",
  },
  render: (args) => (
    <div className="w-[720px] max-w-full">
      <CommentComposer {...args} />
    </div>
  ),
} satisfies Meta<typeof CommentComposer>;

type ComposerStory = StoryObj<typeof composerStory & { component: typeof CommentComposer }>;

export const Composer: ComposerStory = {
  ...composerStory,
};

export const ComposerVariants: ComposerStory = {
  ...composerStory,
  render: (args) => (
    <div className="flex w-[720px] max-w-full flex-col gap-lg">
      <p className="text-xs text-muted-foreground">Desktop</p>
      <CommentComposer {...args} />
      <p className="text-xs text-muted-foreground">Compact (mobile)</p>
      <div className="w-[343px] max-w-full">
        <CommentComposer {...args} compact />
      </div>
    </div>
  ),
};

export const ComposerSubmitting: ComposerStory = {
  ...composerStory,
  args: { ...composerStory.args, defaultValue: "Really like this new design.", submitting: true },
};

export const ComposerWithError: ComposerStory = {
  ...composerStory,
  args: {
    ...composerStory.args,
    defaultValue: "Really like this new design.",
    error: "Could not post your comment. Try again.",
  },
};

function ControlledComposer() {
  const [value, setValue] = useState("");
  return (
    <div className="w-[720px] max-w-full">
      <CommentComposer onSubmit={() => setValue("")} onValueChange={setValue} value={value} />
    </div>
  );
}

export const ComposerInteraction: ComposerStory = {
  ...composerStory,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Write a comment" });
    const post = canvas.getByRole("button", { name: "Post comment" });
    await expect(post).toBeDisabled();
    await userEvent.type(input, "Thanks for sharing");
    await expect(post).toBeEnabled();
    await userEvent.keyboard("{Enter}");
    await expect(input).toHaveValue("");
  },
  render: () => <ControlledComposer />,
};

const reactions: CommentReaction[] = [
  { id: "alex", initials: "AR", kind: "like", name: "Alex Rivera" },
  { id: "sam", initials: "SL", kind: "like", name: "Sam Lee" },
  { id: "jordan", initials: "JK", kind: "like", name: "Jordan Kim" },
];

const reactionsStory = {
  args: {
    onClose: fn(),
    reactions,
    title: "Reactions",
  },
  argTypes: {
    state: { control: "inline-radio", options: ["ready", "loading", "error"] },
  },
  parameters: { layout: "centered" },
  render: (args) => <CommentReactions {...args} />,
} satisfies Meta<typeof CommentReactions>;

type ReactionsStory = StoryObj<typeof reactionsStory & { component: typeof CommentReactions }>;

export const Reactions: ReactionsStory = {
  ...reactionsStory,
};

export const ReactionsEmpty: ReactionsStory = {
  ...reactionsStory,
  args: { ...reactionsStory.args, reactions: [] },
};

export const ReactionsLoading: ReactionsStory = {
  ...reactionsStory,
  args: { ...reactionsStory.args, state: "loading" },
};

export const ReactionsLoadFailed: ReactionsStory = {
  ...reactionsStory,
  args: { ...reactionsStory.args, onRetry: fn(), state: "error" },
};

export const ReactionsInteraction: ReactionsStory = {
  ...reactionsStory,
  args: { ...reactionsStory.args, defaultFilter: "all" },
  play: async ({ args, canvas, userEvent }) => {
    const likes = canvas.getByRole("button", { name: "Likes 3" });
    await userEvent.click(likes);
    await expect(likes).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByText("Jordan Kim")).toBeInTheDocument();
    await expect(canvas.getByRole("status")).toHaveTextContent("3 reactions shown");
    await userEvent.keyboard("{Escape}");
    await expect(args.onClose).toHaveBeenCalled();
  },
};

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <StoryGallery
      stories={{
        ActivityReview,
        Compact,
        CompactEmpty,
        CompactLoading,
        CompactPreview,
        Composer,
        ComposerInteraction,
        ComposerSubmitting,
        ComposerVariants,
        Default,
        Disclosure,
        default: meta,
        Empty,
        Expanded,
        Item,
        ItemVariants,
        LoadFailed,
        Loading,
        PostFailureRecovery,
        Reactions,
        ReactionsEmpty,
        ReactionsInteraction,
        ReactionsLoadFailed,
        ReactionsLoading,
        RetryWithDraft,
        ThemeReview,
      }}
      wide
    />
  ),
};
