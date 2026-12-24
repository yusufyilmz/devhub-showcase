import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { FocusOnMount } from "./FocusOnMount";
import { NotificationInbox, NotificationMarkAll } from "./NotificationInbox";
import { PendingFieldset } from "./PendingFieldset";

const groups = [
  {
    entries: [
      {
        badges: ["Important"],
        dateTime: "2026-12-20T21:30:00Z",
        details: <p>Your bid is no longer the highest.</p>,
        href: "#outbid",
        id: "outbid",
        time: "21 Dec 2026, 00:30",
        title: "You were outbid",
        unread: true,
      },
      {
        dateTime: "2026-12-20T20:30:00Z",
        href: "#won",
        id: "won",
        time: "20 Dec 2026, 23:30",
        title: "You won the auction",
      },
    ],
    heading: "Today",
    id: "today",
  },
];

const meta = {
  args: { action: fn(), groups, newestHref: "#newest", olderHref: "#older", unreadCount: 1 },
  component: NotificationInbox,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Socials/Notification Inbox",
} satisfies Meta<typeof NotificationInbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: /Mark as read\s*: You were outbid/ }),
    ).toBeEnabled();
  },
};

export const Empty: Story = { args: { groups: [], unreadCount: 0 } };

export const Failed: Story = { args: { updateFailed: true } };

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-lg">
      <NotificationMarkAll action={args.action} through="outbid" />
      <NotificationInbox {...args} />
      <form>
        <PendingFieldset>
          <FocusOnMount>Focused after a redirect.</FocusOnMount>
        </PendingFieldset>
      </form>
    </div>
  ),
};
