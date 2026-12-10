import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { type NotificationItem, Notifications } from "./Notifications";

const items: NotificationItem[] = [
  {
    id: "published",
    initials: "PF",
    read: false,
    time: "Just now",
    title: "Your portfolio was published",
  },
  {
    id: "comment",
    initials: "AR",
    read: false,
    time: "12 minutes ago",
    title: "Alex Rivera commented on your project",
  },
  {
    id: "member",
    initials: "SL",
    read: true,
    time: "2 hours ago",
    title: "A new member joined your workspace",
  },
  {
    id: "summary",
    initials: "WS",
    read: true,
    time: "Yesterday",
    title: "Your weekly summary is ready",
  },
];

const meta = {
  args: {
    defaultOpen: true,
    items,
    onItemClick: fn(),
    onRetry: fn(),
    onSeeAll: fn(),
    onSettings: fn(),
  },
  component: Notifications,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Socials/Notifications",
} satisfies Meta<typeof Notifications>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultOpen: false },
};

export const Open: Story = {
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Notifications {...args} />
    </div>
  ),
};

export const Loading: Story = {
  args: { state: "loading", unreadCount: 0 },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Notifications {...args} />
    </div>
  ),
};

export const Empty: Story = {
  args: { items: [], unreadCount: 0 },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Notifications {...args} />
    </div>
  ),
};

export const LoadFailed: Story = {
  args: { items: [], state: "error", unreadCount: 0 },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Notifications {...args} />
    </div>
  ),
};

export const Interaction: Story = {
  args: { defaultOpen: false },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Notifications, 2 unread" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("button", { name: /Your portfolio was published/ }));
    await expect(args.onItemClick).toHaveBeenCalledWith("published");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveFocus();
  },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Notifications {...args} />
    </div>
  ),
};
