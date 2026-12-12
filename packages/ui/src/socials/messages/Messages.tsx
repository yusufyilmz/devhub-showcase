"use client";

import { MessageSquare } from "lucide-react";

import {
  ActivityPanel,
  type ActivityPanelCopy,
  type ActivityPanelItem,
  type ActivityPanelProps,
  type ActivityPanelState,
} from "../activity-panel/ActivityPanel";

export type MessageItem = ActivityPanelItem;
export type MessagesState = ActivityPanelState;
export type MessagesProps = Omit<ActivityPanelProps, "copy" | "icon">;

const copy: ActivityPanelCopy = {
  emptyDescription: "New conversations will appear here.",
  emptyTitle: "No messages yet",
  errorDescription: "We could not load your messages. Please try again.",
  heading: "Messages",
  loading: "Loading messages",
  seeAll: "See all messages",
  settings: "Message settings",
  triggerLabel: "Messages",
};

/**
 * A message trigger and its panel of recent conversations. The unread dot and the
 * trigger's label both state the unread count.
 */
export function Messages(props: MessagesProps) {
  return <ActivityPanel {...props} copy={copy} icon={<MessageSquare />} />;
}
