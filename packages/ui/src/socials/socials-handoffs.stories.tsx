import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import {
  ActivityItem,
  ActivityItemLoading,
  ActivityPanel,
  type ActivityPanelState,
} from "./activity/Activity";
import { CommentComposer, CommentItem, CommentReactions, Comments } from "./comments/Comments";

const meta = { title: "UI/Socials/Approved States" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const photo = new URL(
  "../../../../apps/my-dev-studio/public/android_icon_yusuf.png",
  import.meta.url,
).href;
const comment = {
  author: "Alex Rivera",
  avatarSrc: photo,
  body: "The updated design is easier to read.",
  id: "review",
  time: "3h ago",
};
const moreComments = [
  comment,
  { author: "Sam Lee", body: "I agree.", id: "second", time: "2h ago" },
  { author: "Jordan Kim", body: "Thank you for reviewing.", id: "third", time: "1h ago" },
];

export const ActivityRows: Story = {
  render: () => (
    <div className="grid w-[328px] max-w-full gap-sm">
      <ActivityItem
        avatarSrc={photo}
        initials="AR"
        time="Just now"
        title="Alex Rivera shared an update"
      />
      <ActivityItem initials="SL" read time="Yesterday" title="Sam Lee replied to a comment" />
      <ActivityItemLoading className="[&_[data-slot=skeleton]]:animate-none" />
    </div>
  ),
};

const retry = fn();
function panelStory(kind: "notifications" | "messages"): Story {
  const states: ActivityPanelState[] = ["ready", "loading", "empty", "error"];
  return {
    play: async ({ canvas, userEvent }) => {
      await expect(canvas.getByRole("status")).toHaveTextContent(`Loading ${kind}…`);
      await expect(canvas.getByRole("alert")).toHaveTextContent(`Could not load ${kind}.`);
      await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
      await expect(retry).toHaveBeenCalled();
    },
    render: () => (
      <div className="flex flex-wrap gap-md">
        {states.map((state) => (
          <ActivityPanel
            defaultOpen
            items={
              state === "ready"
                ? [
                    {
                      id: "update",
                      initials: "AR",
                      time: "Just now",
                      title: "Alex Rivera shared an update",
                    },
                  ]
                : []
            }
            key={state}
            kind={kind}
            onRetry={retry}
            state={state}
          />
        ))}
      </div>
    ),
  };
}

export const Notifications: Story = panelStory("notifications");
export const Messages: Story = panelStory("messages");

const send = fn();
const emoji = fn();
export const Composers: Story = {
  play: async ({ canvas, userEvent }) => {
    const desktop = within(canvas.getByRole("region", { name: "Desktop composer" }));
    const field = desktop.getByRole("textbox", { name: "Comment" });
    await expect(desktop.getByRole("button", { name: "Send comment" })).toBeDisabled();
    await userEvent.type(field, "  Great work  ");
    await userEvent.click(desktop.getByRole("button", { name: "Add emoji" }));
    await expect(emoji).toHaveBeenCalled();
    await expect(send).not.toHaveBeenCalled();
    await userEvent.click(desktop.getByRole("button", { name: "Send comment" }));
    await expect(send).toHaveBeenCalledWith("Great work");
    await expect(field).toHaveValue("");
  },
  render: () => (
    <div className="grid gap-md">
      <section aria-label="Desktop composer" className="w-[720px] max-w-full">
        <CommentComposer onEmoji={emoji} onSubmit={send} />
      </section>
      <section aria-label="Mobile composer" className="w-[343px] max-w-full">
        <CommentComposer onSubmit={send} />
      </section>
    </div>
  ),
};

export const CommentRows: Story = {
  render: () => (
    <div className="grid gap-md">
      {[672, 343].map((width) => (
        <div className="max-w-full" key={width} style={{ width }}>
          <CommentItem
            className="rounded-lg border"
            comment={comment}
            onLike={fn()}
            onReply={fn()}
          />
        </div>
      ))}
    </div>
  ),
};

export const Threads: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("button", { name: "Show fewer comments" })).toHaveLength(2);
    for (const collapse of canvas.getAllByRole("button", { name: "Show fewer comments" })) {
      await userEvent.click(collapse);
    }
    await expect(canvas.getAllByRole("button", { name: "Show 1 more comment" })).toHaveLength(2);
    await expect(canvas.getByText("No comments yet")).toBeVisible();
    await expect(canvas.getByRole("alert")).toHaveTextContent("Could not load comments.");
  },
  render: () => (
    <div className="grid gap-md">
      <Comments
        className="w-[752px] max-w-full"
        comments={moreComments}
        defaultExpanded
        onSubmit={fn()}
      />
      <Comments
        className="w-[375px] max-w-full"
        comments={moreComments}
        defaultExpanded
        onSubmit={fn()}
      />
      <Comments className="w-[752px] max-w-full" onSubmit={fn()} state="loading" />
      <Comments className="w-[375px] max-w-full" onSubmit={fn()} />
      <Comments className="w-[375px] max-w-full" onRetry={fn()} onSubmit={fn()} state="error" />
    </div>
  ),
};

export const Reactions: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "All 3" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    const likes = canvas.getByRole("button", { name: "Likes 3" });
    await userEvent.click(likes);
    await expect(likes).toHaveAttribute("aria-pressed", "true");
  },
  render: () => (
    <CommentReactions
      reactions={[
        { actor: "Alex Rivera", id: "alex" },
        { actor: "Sam Lee", id: "sam" },
        { actor: "Jordan Kim", id: "jordan" },
      ]}
    />
  ),
};
