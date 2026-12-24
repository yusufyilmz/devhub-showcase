"use client";

import NextLink from "next/link";
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from "react";

import { ExternalLink, Settings } from "lucide-react";
import { Popover } from "radix-ui";

import { Button } from "../../actions/button";
import { iconButtonVariants } from "../../actions/button/styles";
import { usePortalScope } from "../../overlays/usePortalScope";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { ActivityItem } from "./ActivityItem";
import { ActivityItemLoading } from "./ActivityItemLoading";

export type ActivityPanelItem = {
  id: string;
  /** What happened, such as "Your portfolio was published". */
  title: ReactNode;
  /** Relative time, such as "Just now". */
  time: string;
  read?: boolean;
  /** Plays an entrance only when the host marks a newly received item. */
  isNew?: boolean;
  avatarSrc?: string;
  /** Short initials for the avatar fallback. */
  initials?: string;
  /** Makes the item a link. */
  href?: string;
};

export type ActivityPanelState = "ready" | "loading" | "error";

/** Visible and announced copy for one kind of panel. */
export type ActivityPanelCopy = {
  heading: string;
  /** Accessible name of the trigger, before the unread count. */
  triggerLabel: string;
  loading: string;
  emptyTitle: string;
  emptyDescription: string;
  errorDescription: string;
  seeAll: string;
  settings: string;
  /** Follows the trigger label, such as "{count} unread". */
  unreadCount?: string;
  unreadItem?: string;
  errorTitle?: string;
  retry?: string;
};

export type ActivityPanelProps = {
  className?: string;
  icon: ReactNode;
  copy: ActivityPanelCopy;
  /** Distinguishes this panel when several appear together. Defaults to its heading. */
  label?: string;
  /** Items from saved data, newest first. */
  items?: ActivityPanelItem[];
  /** Unread count shown on the trigger. Defaults to the unread items in `items`. */
  unreadCount?: number;
  /** Mark the trigger with a dot, or with the number (up to 99+). */
  unreadBadge?: "dot" | "count";
  state?: ActivityPanelState;
  /** Panel visibility. Leave out to let the component keep its own state. */
  open?: boolean;
  defaultOpen?: boolean;
  /** Anchored in headers by default. Inline is for embedded panels and previews. */
  presentation?: "popover" | "inline";
  onOpenChange?: (open: boolean) => void;
  onItemClick?: (id: string) => void;
  /** Shows the "See all" action in the panel header when given. */
  onSeeAll?: () => void;
  /** Makes "See all" a link. `onSeeAll` still runs. */
  seeAllHref?: string;
  /**
   * A short message under the header, such as being offline, announced politely. Pass `null`
   * while there is nothing to say so that later messages are announced.
   */
  notice?: ReactNode;
  /** Shows the settings action in the panel header when given. */
  onSettings?: () => void;
  onRetry?: () => void;
};

/**
 * A bell-style trigger and its panel of recent items. The unread dot and the
 * trigger's label both state the unread count, so status is not shown by colour alone.
 */
export function ActivityPanel({
  className,
  icon,
  copy,
  label,
  items = [],
  unreadCount,
  unreadBadge = "dot",
  state = "ready",
  open: controlledOpen,
  defaultOpen = false,
  presentation = "popover",
  onOpenChange,
  onItemClick,
  onSeeAll,
  seeAllHref,
  notice,
  onSettings,
  onRetry,
}: ActivityPanelProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;
  const panelId = useId();
  const headingId = useId();
  const portal = usePortalScope();
  const inline = presentation === "inline";
  const triggerRef = useRef<HTMLButtonElement>(null);
  const unread = unreadCount ?? items.filter((item) => !item.read).length;
  const unreadText = (copy.unreadCount ?? "{count} unread").replace("{count}", `${unread}`);
  const triggerLabel = unread > 0 ? `${copy.triggerLabel}, ${unreadText}` : copy.triggerLabel;

  function setOpen(next: boolean) {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  // Client-side navigation keeps the page, so close the panel unless the link opens elsewhere.
  function followLink(event?: MouseEvent) {
    if (!event || event.metaKey || event.ctrlKey || event.shiftKey) return;
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    setOpen(false);
    triggerRef.current?.focus();
  }

  const trigger = (
    <Button
      presentation="icon"
      {...(inline
        ? {
            "aria-controls": open ? panelId : undefined,
            "aria-expanded": open,
            onClick: () => setOpen(!open),
          }
        : {})}
      aria-label={triggerLabel}
      className="relative"
      ref={triggerRef}
      variant="outline"
    >
      {icon}
      {unread > 0 ? <UnreadMark count={unread} variant={unreadBadge} /> : null}
    </Button>
  );

  const surface = (
    <>
      <ActivityPanelHeader
        copy={copy}
        headingId={headingId}
        onFollow={followLink}
        onSeeAll={onSeeAll}
        onSettings={onSettings}
        seeAllHref={seeAllHref}
      />
      {notice !== undefined && (
        // Stays in the accessibility tree while empty without taking a gap.
        <div className="text-sm text-muted-foreground empty:absolute" role="status">
          {notice}
        </div>
      )}
      <ActivityPanelBody
        copy={copy}
        icon={icon}
        items={items}
        onFollow={followLink}
        onItemClick={onItemClick}
        onRetry={onRetry}
        state={state}
      />
    </>
  );

  const panelClass =
    "flex flex-col gap-md rounded-xl border border-border bg-card p-md text-card-foreground shadow-md";

  return (
    <div
      className={cn(inline && "flex w-[360px] max-w-full flex-col items-end gap-xs", className)}
      data-presentation={presentation}
      data-slot="activity-panel"
      data-state={state}
      onKeyDown={inline ? handleKeyDown : undefined}
    >
      {inline ? (
        <>
          {trigger}
          {open ? (
            <section
              aria-label={label}
              aria-labelledby={label ? undefined : headingId}
              className={cn(panelClass, "w-full")}
              id={panelId}
            >
              {surface}
            </section>
          ) : null}
        </>
      ) : (
        <Popover.Root onOpenChange={setOpen} open={open}>
          <Popover.Trigger asChild>{trigger}</Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              align="end"
              aria-label={label}
              aria-labelledby={label ? undefined : headingId}
              className={cn(
                panelClass,
                "motion-anchored z-50 max-h-(--radix-popper-available-height) w-[360px] max-w-(--radix-popper-available-width) overflow-y-auto outline-none",
                portal.className,
              )}
              collisionPadding={12}
              data-slot="activity-panel-popover"
              sideOffset={6}
              {...portal.attributes}
            >
              {surface}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      )}
    </div>
  );
}

// Decorative: the trigger's label states the count.
function UnreadMark({ count, variant }: { count: number; variant: "dot" | "count" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full bg-primary",
        variant === "dot"
          ? "top-0 right-0 size-2 border border-card"
          : "-top-1 -right-1 grid h-5 min-w-5 place-items-center px-1 text-[10px] text-primary-foreground",
      )}
      data-slot="activity-panel-unread"
    >
      {variant === "count" && (count > 99 ? "99+" : count)}
    </span>
  );
}

function ActivityPanelHeader({
  copy,
  headingId,
  onSeeAll,
  onSettings,
  seeAllHref,
  onFollow,
}: Pick<ActivityPanelProps, "copy" | "onSeeAll" | "onSettings" | "seeAllHref"> & {
  headingId: string;
  onFollow: (event?: MouseEvent) => void;
}) {
  return (
    <header className="flex items-center justify-between gap-s">
      <Typography
        as="h2"
        className="text-2xl leading-[29px] font-semibold text-foreground"
        id={headingId}
        variant="inherit"
      >
        {copy.heading}
      </Typography>
      {onSeeAll || seeAllHref || onSettings ? (
        <div className="flex items-center gap-xs">
          {seeAllHref ? (
            <NextLink
              aria-label={copy.seeAll}
              className={cn(iconButtonVariants({ size: "sm", variant: "ghost" }), "motion-press")}
              href={seeAllHref}
              onClick={(event) => {
                onSeeAll?.();
                onFollow(event);
              }}
            >
              <ExternalLink className="size-4" />
            </NextLink>
          ) : onSeeAll ? (
            <Button
              aria-label={copy.seeAll}
              onClick={onSeeAll}
              presentation="icon"
              size="sm"
              variant="ghost"
            >
              <ExternalLink />
            </Button>
          ) : null}
          {onSettings ? (
            <Button
              aria-label={copy.settings}
              onClick={onSettings}
              presentation="icon"
              size="sm"
              variant="ghost"
            >
              <Settings />
            </Button>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}

function ActivityPanelBody({
  copy,
  icon,
  items,
  state,
  onItemClick,
  onRetry,
  onFollow,
}: Pick<ActivityPanelProps, "copy" | "icon" | "items" | "state" | "onItemClick" | "onRetry"> & {
  onFollow: (event?: MouseEvent) => void;
}) {
  if (state === "loading") {
    return (
      <div role="status">
        <span className="sr-only">{copy.loading}</span>
        <div aria-hidden="true" className="flex flex-col gap-xs">
          <ActivityItemLoading />
          <ActivityItemLoading />
          <ActivityItemLoading />
        </div>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="flex flex-col items-center gap-sm py-lg text-center" role="alert">
        <Typography as="p" className="text-base font-medium text-foreground" variant="inherit">
          {copy.errorTitle ?? "Something went wrong"}
        </Typography>
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {copy.errorDescription}
        </Typography>
        {onRetry ? (
          <Button onClick={onRetry} size="default" variant="outline">
            {copy.retry ?? "Try again"}
          </Button>
        ) : null}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="flex min-h-56 flex-col items-center justify-center gap-sm px-sm text-center">
        <span aria-hidden="true" className="grid place-items-center text-foreground [&_svg]:size-5">
          {icon}
        </span>
        <Typography as="p" className="text-base font-medium text-foreground" variant="inherit">
          {copy.emptyTitle}
        </Typography>
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {copy.emptyDescription}
        </Typography>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-xs">
      {items.map((item) => (
        <li key={item.id}>
          <ActivityItem
            avatarSrc={item.avatarSrc}
            href={item.href}
            initials={item.initials}
            isNew={item.isNew}
            onClick={
              onItemClick || item.href
                ? (event) => {
                    onItemClick?.(item.id);
                    if (item.href) onFollow(event);
                  }
                : undefined
            }
            state={item.read ? "read" : "unread"}
            time={item.time}
            title={item.title}
            unreadLabel={copy.unreadItem}
          />
        </li>
      ))}
    </ul>
  );
}
