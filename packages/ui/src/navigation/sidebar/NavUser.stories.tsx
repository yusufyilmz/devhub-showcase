import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell, CreditCard, LogOut, Settings, User } from "lucide-react";
import { expect, fn, screen, waitFor } from "storybook/test";

import { DropdownMenuItem, DropdownMenuSeparator } from "../../overlays/dropdown-menu";
import { VariantGallery } from "../../story-helpers/VariantGallery";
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
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar/Nav User",
} satisfies Meta<typeof NavUser>;

export default meta;
type Story = StoryObj<typeof meta>;

const signOut = fn();

const accountItems = (
  <>
    <DropdownMenuItem icon={<User />}>Profile</DropdownMenuItem>
    <DropdownMenuItem icon={<Settings />}>Account settings</DropdownMenuItem>
    <DropdownMenuItem icon={<CreditCard />}>Billing</DropdownMenuItem>
    <DropdownMenuItem icon={<Bell />}>Notifications</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive icon={<LogOut />} onSelect={signOut}>
      Sign out
    </DropdownMenuItem>
  </>
);

export const Closed: Story = {};

export const Open: Story = {
  args: { children: accountItems, defaultOpen: true },
  play: async () => {
    const menu = await screen.findByRole("menu");
    await expect(getComputedStyle(menu).boxShadow).toContain("8px 16px");
  },
};

export const KeyboardActions: Story = {
  args: { children: accountItems },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Ada Lovelace/ });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("menuitem", { name: "Profile" });
    await userEvent.keyboard("{End}");
    await expect(screen.getByRole("menuitem", { name: "Sign out" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(signOut).toHaveBeenCalledOnce();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "With presence badge",
          <NavUser key="with-presence-badge" {...args}>
            {accountItems}
          </NavUser>,
        ],
        [
          "Without presence badge",
          <NavUser
            key="without-presence-badge"
            {...args}
            email="alex@example.com"
            initials="AR"
            name="Alex Rivera"
            showBadge={false}
          >
            {accountItems}
          </NavUser>,
        ],
      ]}
    />
  ),
};
