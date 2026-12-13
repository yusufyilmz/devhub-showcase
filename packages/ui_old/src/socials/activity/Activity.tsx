"use client";

import { useId, useState } from "react";

import { cn } from "cn";
import { Bell, Mail } from "lucide-react";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import { Avatar, AvatarFallback, AvatarImage } from "../../core/avatar";
import { Skeleton } from "../../core/skeleton";

export type ActivityItemProps = {
  avatarSrc?: string;
  className?: string;
  initials?: string;
  onClick?: () => void;
  read?: boolean;
  time: string;
  title: string;
};

/** Shared notification / message list item. */
export function ActivityItem({
  avatarSrc,
  className,
  initials,
  onClick,
  read = false,
  time,
  title,
}: ActivityItemProps) {
  return (
    <StudioButton
      className={cn(
        "flex w-full items-center gap-(--spacing-sm) rounded-md p-(--spacing-s) text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        !read && "bg-primary/10",
        className,
      )}
      data-slot="social-activity-item"
      data-state={read ? "read" : "unread"}
      onClick={onClick}
      type="button"
      variant="unstyled"
    >
      <Avatar>
        {avatarSrc ? <AvatarImage alt="" src={avatarSrc} /> : null}
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <span className="flex min-w-0 flex-1 flex-col gap-(--spacing-xs)">
        <span className="text-sm text-foreground">{title}</span>
        <span className="text-xs text-muted-foreground">{time}</span>
      </span>
      {read ? null : (
        <span aria-label="Unread" className="size-2 shrink-0 rounded-full bg-primary" role="img" />
      )}
    </StudioButton>
  );
}

export function ActivityItemLoading({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex min-h-[64px] items-center gap-(--spacing-sm) p-(--spacing-s)", className)}
      data-slot="social-activity-item-loading"
    >
      <Skeleton className="size-8 rounded-full" />
      <div className="flex flex-1 flex-col gap-(--spacing-xs)">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export type ActivityEntry = ActivityItemProps & { id: string };

export type ActivityPanelState = "ready" | "loading" | "empty" | "error";

export type ActivityPanelProps = {
  className?: string;
  defaultOpen?: boolean;
  items?: ActivityEntry[];
  kind?: "notifications" | "messages";
  onItemClick?: (id: string) => void;
  onRetry?: () => void;
  state?: ActivityPanelState;
};

const COPY = {
  messages: { empty: "No messages yet", icon: Mail, title: "Messages" },
  notifications: { empty: "You're all caught up", icon: Bell, title: "Notifications" },
} as const;

export function ActivityPanelContent({
  kind = "notifications",
  items = [],
  onItemClick,
  onRetry,
  state = "ready",
}: Pick<ActivityPanelProps, "items" | "kind" | "onItemClick" | "onRetry" | "state">) {
  const copy = COPY[kind];
  return (
    <>
      {state === "loading" ? (
        <div className="flex flex-col gap-(--spacing-xs)">
          <p className="sr-only" role="status">
            Loading {copy.title.toLowerCase()}…
          </p>
          {[0, 1, 2].map((key) => (
            <ActivityItemLoading key={key} />
          ))}
        </div>
      ) : state === "empty" || (state === "ready" && items.length === 0) ? (
        <p className="py-(--spacing-lg) text-center text-sm text-muted-foreground">{copy.empty}</p>
      ) : state === "error" ? (
        <div
          className="flex flex-col items-center gap-(--spacing-s) py-(--spacing-lg) text-center"
          role="alert"
        >
          <p className="text-sm text-muted-foreground">
            Could not load {copy.title.toLowerCase()}.
          </p>
          {onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              Try again
            </Button>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-col gap-(--spacing-xs)">
          {items.map(({ id, ...item }) => (
            <ActivityItem key={id} onClick={onItemClick && (() => onItemClick(id))} {...item} />
          ))}
        </div>
      )}
    </>
  );
}

/** Header trigger with unread dot plus a popover-style panel. Used for notifications and messages. */
export function ActivityPanel({
  className,
  defaultOpen = false,
  items = [],
  kind = "notifications",
  onItemClick,
  onRetry,
  state = "ready",
}: ActivityPanelProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const copy = COPY[kind];
  const Icon = copy.icon;
  const unread = items.some((item) => !item.read);

  return (
    <div
      className={cn("flex w-[360px] max-w-full flex-col gap-(--spacing-xs)", className)}
      data-slot="social-activity-panel"
      data-state={state}
    >
      <div className="flex justify-end">
        <Button
          aria-controls={open ? panelId : undefined}
          aria-expanded={open}
          aria-label={copy.title}
          className="relative size-11"
          onClick={() => setOpen((value) => !value)}
          size="icon"
          variant="outline"
        >
          <Icon />
          {unread ? (
            <span className="absolute top-[3px] right-[6px] size-2 rounded-full bg-primary" />
          ) : null}
        </Button>
      </div>
      {open ? (
        <section
          aria-label={copy.title}
          className="flex flex-col gap-(--spacing-md) rounded-xl border border-border bg-card p-(--spacing-md)"
          id={panelId}
        >
          <h2 className="text-2xl leading-tight font-semibold tracking-tight text-foreground">
            {copy.title}
          </h2>
          <ActivityPanelContent
            items={items}
            kind={kind}
            onItemClick={onItemClick}
            onRetry={onRetry}
            state={state}
          />
        </section>
      ) : null}
    </div>
  );
}
