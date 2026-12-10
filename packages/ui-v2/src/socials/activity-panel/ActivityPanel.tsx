"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

import { cn } from "cn";
import { List, Settings } from "lucide-react";

import { Button } from "../../actions/button";
import { IconButton } from "../../actions/icon-button";
import { ActivityItem } from "../activity-item";
import { ActivityItemLoading } from "../activity-item-loading";

export type ActivityPanelItem = {
  id: string;
  /** What happened, such as "Your portfolio was published". */
  title: ReactNode;
  /** Relative time, such as "Just now". */
  time: string;
  read?: boolean;
  avatarSrc?: string;
  /** Short initials for the avatar fallback. */
  initials?: string;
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
};

export type ActivityPanelProps = {
  className?: string;
  icon: ReactNode;
  copy: ActivityPanelCopy;
  /** Items from saved data, newest first. */
  items?: ActivityPanelItem[];
  /** Unread count shown on the trigger. Defaults to the unread items in `items`. */
  unreadCount?: number;
  state?: ActivityPanelState;
  /** Panel visibility. Leave out to let the component keep its own state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onItemClick?: (id: string) => void;
  /** Shows the "See all" action in the panel header when given. */
  onSeeAll?: () => void;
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
  items = [],
  unreadCount,
  state = "ready",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onItemClick,
  onSeeAll,
  onSettings,
  onRetry,
}: ActivityPanelProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;
  const panelId = useId();
  const headingId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const unread = unreadCount ?? items.filter((item) => !item.read).length;
  const triggerLabel = unread > 0 ? `${copy.triggerLabel}, ${unread} unread` : copy.triggerLabel;

  function setOpen(next: boolean) {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !open) return;
    event.stopPropagation();
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      className={cn("flex w-[360px] max-w-full flex-col items-end gap-(--spacing-xs)", className)}
      data-slot="activity-panel"
      data-state={state}
      onKeyDown={handleKeyDown}
    >
      <div className="relative size-11">
        <IconButton
          aria-controls={open ? panelId : undefined}
          aria-expanded={open}
          aria-label={triggerLabel}
          onClick={() => setOpen(!open)}
          ref={triggerRef}
          variant="outline"
        >
          {icon}
        </IconButton>
        {unread > 0 ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[6px] right-[6px] size-2 rounded-full bg-primary ring-2 ring-card"
            data-slot="activity-panel-unread"
          />
        ) : null}
      </div>

      {open ? (
        <section
          aria-labelledby={headingId}
          className="motion-fade flex w-full flex-col gap-(--spacing-md) rounded-xl border border-border bg-card p-(--spacing-md) text-card-foreground shadow-sm"
          id={panelId}
        >
          <header className="flex items-center justify-between gap-(--spacing-s)">
            <h2 className="text-2xl leading-[29px] font-semibold text-foreground" id={headingId}>
              {copy.heading}
            </h2>
            {onSeeAll || onSettings ? (
              <div className="flex items-center gap-(--spacing-xs)">
                {onSeeAll ? (
                  <IconButton aria-label={copy.seeAll} onClick={onSeeAll} variant="ghost">
                    <List />
                  </IconButton>
                ) : null}
                {onSettings ? (
                  <IconButton aria-label={copy.settings} onClick={onSettings} variant="ghost">
                    <Settings />
                  </IconButton>
                ) : null}
              </div>
            ) : null}
          </header>

          <ActivityPanelBody
            copy={copy}
            icon={icon}
            items={items}
            onItemClick={onItemClick}
            onRetry={onRetry}
            state={state}
          />
        </section>
      ) : null}
    </div>
  );
}

function ActivityPanelBody({
  copy,
  icon,
  items,
  state,
  onItemClick,
  onRetry,
}: Pick<ActivityPanelProps, "copy" | "icon" | "items" | "state" | "onItemClick" | "onRetry">) {
  if (state === "loading") {
    return (
      <div role="status">
        <span className="sr-only">{copy.loading}</span>
        <div aria-hidden="true" className="flex flex-col gap-(--spacing-xs)">
          <ActivityItemLoading />
          <ActivityItemLoading />
          <ActivityItemLoading />
        </div>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div
        className="flex flex-col items-center gap-(--spacing-sm) py-(--spacing-lg) text-center"
        role="alert"
      >
        <p className="text-base font-medium text-foreground">Something went wrong</p>
        <p className="text-sm text-muted-foreground">{copy.errorDescription}</p>
        {onRetry ? (
          <Button onClick={onRetry} size="default" variant="outline">
            Try again
          </Button>
        ) : null}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-(--spacing-sm) py-(--spacing-lg) text-center">
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-2xl border border-border bg-primary/10 text-primary [&_svg]:size-6"
        >
          {icon}
        </span>
        <p className="text-base font-medium text-foreground">{copy.emptyTitle}</p>
        <p className="text-sm text-muted-foreground">{copy.emptyDescription}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-(--spacing-xs)">
      {items.map((item) => (
        <li key={item.id}>
          <ActivityItem
            avatarSrc={item.avatarSrc}
            initials={item.initials}
            onClick={onItemClick ? () => onItemClick(item.id) : undefined}
            state={item.read ? "read" : "unread"}
            time={item.time}
            title={item.title}
          />
        </li>
      ))}
    </ul>
  );
}
