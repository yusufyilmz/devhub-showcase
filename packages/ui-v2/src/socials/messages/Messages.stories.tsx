import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { type MessageItem, Messages } from "./Messages";

const items: MessageItem[] = [
  {
    id: "alex",
    initials: "AR",
    read: false,
    time: "Just now",
    title: "Alex Rivera · Great work on the new page!",
  },
  {
    id: "jordan",
    initials: "JK",
    read: false,
    time: "25 minutes ago",
    title: "Jordan Kim · Thanks for sharing",
  },
  {
    id: "sam",
    initials: "SL",
    read: true,
    time: "Yesterday",
    title: "Sam Lee · Can we review the proposal?",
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
  component: Messages,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Socials/Messages",
} satisfies Meta<typeof Messages>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultOpen: false },
};

export const Open: Story = {
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Messages {...args} />
    </div>
  ),
};

export const Loading: Story = {
  args: { state: "loading", unreadCount: 0 },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Messages {...args} />
    </div>
  ),
};

export const Empty: Story = {
  args: { items: [], unreadCount: 0 },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Messages {...args} />
    </div>
  ),
};

export const LoadFailed: Story = {
  args: { items: [], state: "error", unreadCount: 0 },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Messages {...args} />
    </div>
  ),
};

export const Interaction: Story = {
  args: { defaultOpen: false },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Messages, 2 unread" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("button", { name: /Great work on the new page/ }));
    await expect(args.onItemClick).toHaveBeenCalledWith("alex");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveFocus();
  },
  render: (args) => (
    <div className="flex w-[360px] max-w-full justify-end">
      <Messages {...args} />
    </div>
  ),
};
