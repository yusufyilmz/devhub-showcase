import { useState } from "react";

import { Button } from "../actions/button";
import { ThemeScopeProvider } from "../theme/providers/theme-scope";
import { Typography } from "../typography/typography";
import { ActivityItem, ActivityItemLoading } from "./activity";
import {
  type CommentReaction,
  CommentReactions,
  Comments,
  type CommentThreadEntry,
} from "./comment";
import { type MessageItem, Messages } from "./message";
import { type NotificationItem, Notifications } from "./notifications";

const avatarSrc = new URL(
  "../assets/artwork/social-links/social-review-avatar.png",
  import.meta.url,
).href;
const activity = { avatarSrc, time: "Just now", title: "Alex Rivera shared a new update" };

const notifications: NotificationItem[] = [
  { avatarSrc, id: "published", time: "Just now", title: "Your portfolio was published" },
  {
    avatarSrc,
    id: "comment",
    read: true,
    time: "12 minutes ago",
    title: "Alex Rivera commented on your project",
  },
  {
    avatarSrc,
    id: "member",
    read: true,
    time: "2 hours ago",
    title: "A new member joined your workspace",
  },
  {
    avatarSrc,
    id: "summary",
    read: true,
    time: "Yesterday",
    title: "Your weekly summary is ready",
  },
];

const messages: MessageItem[] = [
  { avatarSrc, id: "alex", time: "Just now", title: "Alex Rivera · Great work on the new page!" },
  {
    avatarSrc,
    id: "sam",
    read: true,
    time: "25 minutes ago",
    title: "Sam Lee · Can we review the proposal?",
  },
  {
    avatarSrc,
    id: "jordan",
    read: true,
    time: "Yesterday",
    title: "Jordan Kim · Thanks for sharing",
  },
];

const reply: CommentThreadEntry = {
  author: "Sam Lee",
  avatarSrc,
  body: "Agreed — the new navigation works well.",
  id: "sam",
  likeCount: 3,
  time: "2h ago",
};

const thread: CommentThreadEntry[] = [
  {
    author: "Alex Rivera",
    avatarSrc,
    body: "Really like this new design. The layout feels so much clearer.",
    id: "alex",
    likeCount: 3,
    replies: [reply],
    time: "3h ago",
  },
  {
    author: "Jordan Kim",
    avatarSrc,
    body: "Thanks for sharing the update!",
    id: "jordan",
    time: "1h ago",
  },
];

const reactions: CommentReaction[] = [
  { id: "alex", initials: "AR", kind: "like", name: "Alex Rivera" },
  { id: "sam", initials: "SL", kind: "like", name: "Sam Lee" },
  { id: "jordan", initials: "JK", kind: "like", name: "Jordan Kim" },
];

const currentUser = { avatarSrc, initials: "AR" };
const fixtureAction = () => undefined;

export function ActivityReadReview() {
  const [read, setRead] = useState(false);
  return (
    <div className="grid w-full max-w-[328px] gap-sm">
      <ActivityItem {...activity} state={read ? "read" : "unread"} />
      <Button className="w-fit" onClick={() => setRead(!read)} size="sm" variant="outline">
        {read ? "Restore unread specimen" : "Simulate mark read"}
      </Button>
    </div>
  );
}

export function SocialActivityReview() {
  return (
    <div className="grid max-w-6xl gap-lg lg:grid-cols-3">
      <section className="grid content-start gap-sm">
        <Typography as="h3" className="font-medium" variant="inherit">
          Read state
        </Typography>
        <ActivityReadReview />
      </section>
      <section className="grid content-start gap-sm">
        <Typography as="h3" className="font-medium" variant="inherit">
          Notifications panel
        </Typography>
        <div className="flex items-center justify-between gap-sm rounded-lg border bg-card p-sm">
          <span className="text-sm">Portfolio workspace</span>
          <Notifications
            items={notifications}
            onSeeAll={fixtureAction}
            onSettings={fixtureAction}
          />
        </div>
      </section>
      <section className="grid content-start gap-sm">
        <Typography as="h3" className="font-medium" variant="inherit">
          Messages panel
        </Typography>
        <div className="flex items-center justify-between gap-sm rounded-lg border bg-card p-sm">
          <span className="text-sm">Portfolio workspace</span>
          <Messages items={messages} onSeeAll={fixtureAction} onSettings={fixtureAction} />
        </div>
      </section>
    </div>
  );
}

export function ReviewCommentRetry({ label }: { label?: string }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("error");
  const [attempt, setAttempt] = useState(0);
  const [draft, setDraft] = useState("");
  async function retry() {
    setState("loading");
    try {
      await new Promise<void>((resolve, reject) => {
        window.setTimeout(() => (attempt === 0 ? reject(new Error("Offline")) : resolve()), 250);
      });
      setState("ready");
    } catch {
      setAttempt(attempt + 1);
      setState("error");
    }
  }
  return (
    <Comments
      comments={thread}
      compact
      currentUser={currentUser}
      draft={draft}
      label={label}
      onAddMedia={fixtureAction}
      onDraftChange={setDraft}
      onRetry={retry}
      state={state}
    />
  );
}

function ReviewThread({ mode }: { mode: "Light" | "Dark" }) {
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState("");
  const [posted, setPosted] = useState<CommentThreadEntry[]>([]);
  const [showReactions, setShowReactions] = useState(true);

  function applyLikes(entry: CommentThreadEntry): CommentThreadEntry {
    return {
      ...entry,
      likeCount: (entry.likeCount ?? 0) + (likes[entry.id] ? 1 : 0),
      liked: likes[entry.id],
      replies: entry.replies?.map(applyLikes),
    };
  }

  return (
    <>
      <Comments
        announcement={posted.length > 0 ? "Comment posted." : undefined}
        comments={[...posted, ...thread].map(applyLikes)}
        compact
        currentUser={currentUser}
        draft={draft}
        label={`${mode} comment thread`}
        onAddMedia={fixtureAction}
        onDraftChange={setDraft}
        onLike={(id) => setLikes((previous) => ({ ...previous, [id]: !previous[id] }))}
        onReply={(id) =>
          setDraft(
            `@${[...posted, ...thread, reply].find((item) => item.id === id)?.author ?? "Alex Rivera"} `,
          )
        }
        onShowReactions={() => setShowReactions(true)}
        onSubmit={(body) => {
          setPosted((previous) => [
            {
              author: "You",
              avatarSrc,
              body,
              id: `posted-${previous.length}`,
              isNew: true,
              time: "Just now",
            },
            ...previous,
          ]);
          setDraft("");
        }}
      />
      <ReviewCommentRetry label={`${mode} comment retry`} />
      <Notifications
        defaultOpen
        items={notifications}
        label={`${mode} notifications`}
        onSeeAll={fixtureAction}
        onSettings={fixtureAction}
        presentation="inline"
      />
      <Messages
        defaultOpen
        label={`${mode} empty messages`}
        onSeeAll={fixtureAction}
        onSettings={fixtureAction}
        presentation="inline"
      />
      {showReactions ? (
        <CommentReactions
          label={`${mode} reactions`}
          onClose={() => setShowReactions(false)}
          reactions={reactions}
        />
      ) : null}
    </>
  );
}

function ThemePanel({ reduced = false }: { reduced?: boolean }) {
  const [sequence, setSequence] = useState(0);
  return (
    <ThemeScopeProvider
      appearance={reduced ? { animation: "none", transition: "none" } : undefined}
      className="grid min-w-0 grid-cols-1 content-start gap-md rounded-xl border border-border bg-background p-md text-foreground"
      mode={reduced ? "dark" : "light"}
      theme="platform"
    >
      <div className="grid justify-items-start gap-s">
        <Typography as="h3" className="font-medium" variant="inherit">
          {reduced ? "Dark · static appearance" : "Light · motion enabled"}
        </Typography>
        <Button onClick={() => setSequence((value) => value + 1)} size="sm" variant="outline">
          Replay new activity
        </Button>
      </div>
      <ActivityItem {...activity} isNew={sequence > 0} key={sequence} />
      <ActivityItemLoading className="max-w-[328px]" />
      <ReviewThread mode={reduced ? "Dark" : "Light"} />
    </ThemeScopeProvider>
  );
}

export function SocialThemeReview() {
  return (
    <div className="grid max-w-[816px] gap-md md:grid-cols-2">
      <ThemePanel />
      <ThemePanel reduced />
    </div>
  );
}
