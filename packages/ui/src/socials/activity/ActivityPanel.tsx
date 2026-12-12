"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

import { cn } from "cn";
import { ExternalLink, Settings } from "lucide-react";
import { Popover } from "radix-ui";

import { Button } from "../../actions/button";
import { usePortalScope } from "../../overlays/portal-scope";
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
  /** Distinguishes this panel when several appear together. Defaults to its heading. */
  label?: string;
  /** Items from saved data, newest first. */
  items?: ActivityPanelItem[];
  /** Unread count shown on the trigger. Defaults to the unread items in `items`. */
  unreadCount?: number;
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
  state = "ready",
  open: controlledOpen,
  defaultOpen = false,
  presentation = "popover",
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
  const portal = usePortalScope();
  const inline = presentation === "inline";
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
      {unread > 0 ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 size-2 rounded-full bg-primary ring-2 ring-card"
          data-slot="activity-panel-unread"
        />
      ) : null}
    </Button>
  );

  const surface = (
    <>
      <ActivityPanelHeader
        copy={copy}
        headingId={headingId}
        onSeeAll={onSeeAll}
        onSettings={onSettings}
      />
      <ActivityPanelBody
        copy={copy}
        icon={icon}
        items={items}
        onItemClick={onItemClick}
        onRetry={onRetry}
        state={state}
      />
    </>
  );

  const panelClass =
    "flex flex-col gap-(--spacing-md) rounded-xl border border-border bg-card p-(--spacing-md) text-card-foreground shadow-md";

  return (
    <div
      className={cn(
        inline && "flex w-[360px] max-w-full flex-col items-end gap-(--spacing-xs)",
        className,
      )}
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

function ActivityPanelHeader({
  copy,
  headingId,
  onSeeAll,
  onSettings,
}: Pick<ActivityPanelProps, "copy" | "onSeeAll" | "onSettings"> & { headingId: string }) {
  return (
    <header className="flex items-center justify-between gap-(--spacing-s)">
      <Typography
        as="h2"
        className="text-2xl leading-[29px] font-semibold text-foreground"
        id={headingId}
        variant="inherit"
      >
        {copy.heading}
      </Typography>
      {onSeeAll || onSettings ? (
        <div className="flex items-center gap-(--spacing-xs)">
          {onSeeAll ? (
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
        <Typography as="p" className="text-base font-medium text-foreground" variant="inherit">
          Something went wrong
        </Typography>
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {copy.errorDescription}
        </Typography>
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
      <div className="flex min-h-56 flex-col items-center justify-center gap-(--spacing-sm) px-sm text-center">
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
    <ul className="flex flex-col gap-(--spacing-xs)">
      {items.map((item) => (
        <li key={item.id}>
          <ActivityItem
            avatarSrc={item.avatarSrc}
            initials={item.initials}
            isNew={item.isNew}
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
