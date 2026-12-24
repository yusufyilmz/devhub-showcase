"use client";

import NextLink from "next/link";
import type { ReactNode } from "react";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";
import { Input } from "../../forms/input";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { FocusOnMount } from "./FocusOnMount";
import { PendingFieldset } from "./PendingFieldset";

export type NotificationInboxEntry = {
  id: string;
  title: string;
  href: string;
  /** Shown time, already formatted by the host. */
  time: string;
  /** Machine-readable time. */
  dateTime: string;
  unread?: boolean;
  /** Extra markers, such as "Important". */
  badges?: readonly string[];
  details?: ReactNode;
};

export type NotificationInboxGroup = {
  id: string;
  heading: string;
  entries: readonly NotificationInboxEntry[];
};

const defaultLabels = {
  archive: "Archive",
  empty: "You have no notifications.",
  loadFailed: "Your notifications could not be loaded.",
  markAllRead: "Mark all as read",
  markRead: "Mark as read",
  newest: "Back to newest",
  older: "Older notifications",
  pages: "Notification pages",
  unread: "Unread",
  unreadCount: "{count} unread",
  updateFailed: "The notification could not be updated.",
};

export type NotificationInboxLabels = Partial<typeof defaultLabels>;

/** A form action. It receives `id`, `operation` (`read`, `archive` or `readAll`) and any fields. */
export type NotificationInboxAction = (form: FormData) => void | Promise<void>;

type Fields = Readonly<Record<string, string>>;

function HiddenFields({ fields }: { fields: Fields }) {
  return Object.entries(fields).map(([name, value]) => (
    <Input key={name} name={name} type="hidden" unstyled value={value} />
  ));
}

/** Marks everything up to `through` as read, so a later notification stays unread. */
export function NotificationMarkAll({
  action,
  through,
  fields = {},
  label = defaultLabels.markAllRead,
}: {
  action: NotificationInboxAction;
  through: string;
  fields?: Fields;
  label?: string;
}) {
  return (
    <form action={action}>
      <HiddenFields fields={{ ...fields, id: through }} />
      <PendingFieldset>
        <Button className="min-h-11" name="operation" type="submit" value="readAll">
          {label}
        </Button>
      </PendingFieldset>
    </form>
  );
}

function Entry({
  action,
  entry,
  fields,
  labels,
}: {
  action: NotificationInboxAction;
  entry: NotificationInboxEntry;
  fields: Fields;
  labels: typeof defaultLabels;
}) {
  // Repeated buttons need the title in their name; the visible label stays first for voice control.
  const context = <span className="sr-only">: {entry.title}</span>;
  return (
    <li
      className={cn(
        "grid gap-3 rounded-xl border p-4",
        entry.unread ? "bg-secondary/40" : "bg-card",
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        {entry.unread && <Badge variant="secondary">{labels.unread}</Badge>}
        {entry.badges?.map((badge) => (
          <Badge key={badge} variant="outline">
            {badge}
          </Badge>
        ))}
        <time className="text-sm text-muted-foreground" dateTime={entry.dateTime}>
          {entry.time}
        </time>
      </div>
      <NextLink
        className={cn(
          "rounded-sm underline-offset-4 wrap-anywhere hover:underline",
          entry.unread && "font-semibold",
        )}
        href={entry.href}
      >
        {entry.title}
      </NextLink>
      {entry.details && (
        <div className="grid gap-1 text-sm text-muted-foreground">{entry.details}</div>
      )}
      <form action={action}>
        <HiddenFields fields={{ ...fields, id: entry.id }} />
        <PendingFieldset>
          {entry.unread && (
            <Button
              className="min-h-11"
              name="operation"
              type="submit"
              value="read"
              variant="outline"
            >
              {labels.markRead}
              {context}
            </Button>
          )}
          <Button
            className="min-h-11"
            name="operation"
            type="submit"
            value="archive"
            variant="ghost"
          >
            {labels.archive}
            {context}
          </Button>
        </PendingFieldset>
      </form>
    </li>
  );
}

function Failure({ children }: { children: ReactNode }) {
  return (
    <FocusOnMount>
      <p
        aria-live="assertive"
        className="rounded-lg border border-destructive p-4 text-sm text-destructive-text"
        role="alert"
      >
        {children}
      </p>
    </FocusOnMount>
  );
}

function PageLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <NextLink
      className="inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
      href={href}
    >
      {children}
    </NextLink>
  );
}

export type NotificationInboxProps = {
  action: NotificationInboxAction;
  groups: readonly NotificationInboxGroup[];
  labels?: NotificationInboxLabels;
  /** Hidden fields sent with every entry action, such as the locale and page cursor. */
  fields?: Fields;
  unreadCount?: number | null;
  loadFailed?: boolean;
  updateFailed?: boolean;
  newestHref?: string;
  olderHref?: string;
};

/** A full list of notifications, grouped by the host, with read and archive form actions. */
export function NotificationInbox({
  action,
  groups,
  labels,
  fields = {},
  unreadCount,
  loadFailed,
  updateFailed,
  newestHref,
  olderHref,
}: NotificationInboxProps) {
  const copy = { ...defaultLabels, ...labels };
  return (
    <div className="grid gap-4" data-slot="notification-inbox">
      {loadFailed && <Failure>{copy.loadFailed}</Failure>}
      {updateFailed && <Failure>{copy.updateFailed}</Failure>}
      {!!unreadCount && (
        <p className="text-sm text-muted-foreground">
          {copy.unreadCount.replace("{count}", `${unreadCount}`)}
        </p>
      )}
      {!loadFailed && groups.every((group) => !group.entries.length) && <p>{copy.empty}</p>}
      {groups.map((group) => (
        <section
          aria-labelledby={`notifications-${group.id}`}
          className="grid gap-3"
          key={group.id}
        >
          <Typography
            as="h2"
            className="text-lg font-semibold"
            id={`notifications-${group.id}`}
            variant="inherit"
          >
            {group.heading}
          </Typography>
          <ol className="grid gap-3">
            {group.entries.map((entry) => (
              <Entry action={action} entry={entry} fields={fields} key={entry.id} labels={copy} />
            ))}
          </ol>
        </section>
      ))}
      {(newestHref || olderHref) && (
        <nav aria-label={copy.pages} className="flex flex-wrap justify-between gap-2">
          {newestHref ? <PageLink href={newestHref}>{copy.newest}</PageLink> : <span />}
          {olderHref && <PageLink href={olderHref}>{copy.older}</PageLink>}
        </nav>
      )}
    </div>
  );
}
