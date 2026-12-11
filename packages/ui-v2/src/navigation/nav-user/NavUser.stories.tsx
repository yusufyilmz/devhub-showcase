import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavUser } from "./NavUser";

const meta = {
  args: {
    email: "hello@example.com",
    initials: "AL",
    name: "Ada Lovelace",
    showBadge: true,
  },
  component: NavUser,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Nav User",
} satisfies Meta<typeof NavUser>;

export default meta;
type Story = StoryObj<typeof meta>;

const accountItems = (
  <>
    <button
      className="flex w-full items-center rounded-md px-2 py-1.5 text-sm hover:bg-muted"
      role="menuitem"
      type="button"
    >
      Profile
    </button>
    <button
      className="flex w-full items-center rounded-md px-2 py-1.5 text-sm hover:bg-muted"
      role="menuitem"
      type="button"
    >
      Sign out
    </button>
  </>
);

export const Closed: Story = {};

export const Open: Story = { args: { children: accountItems, defaultOpen: true } };
