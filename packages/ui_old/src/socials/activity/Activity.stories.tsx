import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActivityItem, ActivityItemLoading, ActivityPanel } from "./Activity";

const items = [
  {
    id: "1",
    initials: "AR",
    read: false,
    time: "Just now",
    title: "Alex Rivera shared a new update",
  },
  {
    id: "2",
    initials: "AR",
    read: true,
    time: "12 minutes ago",
    title: "Alex Rivera commented on your project",
  },
  { id: "3", initials: "SL", read: true, time: "Yesterday", title: "Your weekly summary is ready" },
];

const itemMeta = {
  args: { initials: "AR", time: "Just now", title: "Alex Rivera shared a new update" },
  component: ActivityItem,
  tags: ["autodocs"],
  title: "UI Old/Socials/ActivityItem",
} satisfies Meta<typeof ActivityItem>;
export default itemMeta;
type ItemStory = StoryObj<typeof itemMeta>;

export const Unread: ItemStory = {};
export const Read: ItemStory = { args: { read: true } };
export const Loading: StoryObj<typeof ActivityItemLoading> = {
  render: () => <ActivityItemLoading />,
};

const panelMeta = {
  args: { defaultOpen: true, items, kind: "notifications", state: "ready" },
  component: ActivityPanel,
  tags: ["autodocs"],
  title: "UI Old/Socials/ActivityPanel",
} satisfies Meta<typeof ActivityPanel>;
export const Notifications: StoryObj<typeof panelMeta> = { ...panelMeta };
export const Messages: StoryObj<typeof panelMeta> = {
  ...panelMeta,
  args: { ...panelMeta.args, kind: "messages" },
};
export const LoadingState: StoryObj<typeof panelMeta> = {
  ...panelMeta,
  args: { ...panelMeta.args, state: "loading" },
};
export const Empty: StoryObj<typeof panelMeta> = {
  ...panelMeta,
  args: { ...panelMeta.args, items: [], state: "empty" },
};
export const ErrorState: StoryObj<typeof panelMeta> = {
  ...panelMeta,
  args: { ...panelMeta.args, state: "error" },
};
