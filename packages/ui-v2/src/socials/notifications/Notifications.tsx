"use client";

import { Bell } from "lucide-react";

import {
  ActivityPanel,
  type ActivityPanelCopy,
  type ActivityPanelItem,
  type ActivityPanelProps,
  type ActivityPanelState,
} from "../activity-panel/ActivityPanel";

export type NotificationItem = ActivityPanelItem;
export type NotificationsState = ActivityPanelState;
export type NotificationsProps = Omit<ActivityPanelProps, "copy" | "icon">;

const copy: ActivityPanelCopy = {
  emptyDescription: "You are all caught up. New activity will appear here.",
  emptyTitle: "No notifications yet",
  errorDescription: "We could not load your activity. Please try again.",
  heading: "Notifications",
  loading: "Loading notifications",
  seeAll: "See all notifications",
  settings: "Notification settings",
  triggerLabel: "Notifications",
};

/**
 * A bell trigger and its panel of recent notifications. The unread dot and the
 * trigger's label both state the unread count.
 */
export function Notifications(props: NotificationsProps) {
  return <ActivityPanel {...props} copy={copy} icon={<Bell />} />;
}
