import NextLink from "next/link";
import type { MouseEvent, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { Button } from "../../actions/button";
import { Avatar } from "../../feedback/avatar";
import { cn } from "../../styles/cn";

export const activityItemVariants = cva(
  "flex w-full min-w-0 items-center gap-sm rounded-md p-s text-left transition-colors motion-duration-fast",
  {
    defaultVariants: { state: "unread" },
    variants: {
      state: {
        read: "bg-transparent",
        unread: "bg-primary/10",
      },
    },
  },
);

export type ActivityItemVariants = VariantProps<typeof activityItemVariants>;

export type ActivityItemProps = ActivityItemVariants & {
  className?: string;
  /** Names the activity, such as "Alex Rivera shared a new update". */
  title: ReactNode;
  /** Relative time, such as "Just now" or "5m ago". */
  time: string;
  /** Unread items show a tint and a marker, and say "Unread" to assistive tech. */
  state?: "read" | "unread";
  /** Profile image. Initials show when it is missing. */
  avatarSrc?: string;
  /** Short initials for the avatar fallback. The avatar is decorative. */
  initials?: string;
  /** Opt-in entrance for a newly received item. Existing history stays still. */
  isNew?: boolean;
  /** Makes the item a button. Leave it out for a static row. */
  onClick?: (event?: MouseEvent) => void;
  /** Makes the item a link. `onClick` still runs. */
  href?: string;
  /** Announced for unread items. */
  unreadLabel?: string;
};

/**
 * One notification or message row. Unread state is shown by a tint and a dot, and
 * the dot is also announced as "Unread" so meaning does not rely on colour alone.
 */
export function ActivityItem({
  className,
  title,
  time,
  state = "unread",
  avatarSrc,
  initials = "",
  isNew = false,
  onClick,
  href,
  unreadLabel = "Unread",
}: ActivityItemProps) {
  const isUnread = state === "unread";
  const content = (
    <>
      <Avatar alt="" initials={initials} src={avatarSrc} />
      <span className="flex min-w-0 flex-1 flex-col gap-xs">
        <span className="text-sm leading-[21px] text-foreground wrap-anywhere">{title}</span>
        <span className="text-xs leading-[18px] text-muted-foreground">{time}</span>
      </span>
      {isUnread ? (
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-primary"
          data-slot="activity-item-marker"
        />
      ) : null}
      {isUnread ? <span className="sr-only">{unreadLabel}</span> : null}
    </>
  );

  const base = cn(
    activityItemVariants({ state }),
    isNew &&
      "motion-slide [--motion-y:6px] [animation-duration:calc(var(--transition-base)*var(--motion-scale,1))]",
    className,
  );

  const interactive = cn(
    base,
    "motion-press outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
  );

  if (href) {
    return (
      <NextLink
        className={interactive}
        data-slot="activity-item"
        data-state={state}
        href={href}
        onClick={onClick}
      >
        {content}
      </NextLink>
    );
  }

  if (onClick) {
    return (
      <Button
        className={interactive}
        data-slot="activity-item"
        data-state={state}
        onClick={onClick}
        type="button"
        unstyled
      >
        {content}
      </Button>
    );
  }

  return (
    <div className={base} data-slot="activity-item" data-state={state}>
      {content}
    </div>
  );
}
