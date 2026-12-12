import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bookmark, Briefcase, CreditCard, Folders, LogOut, Pencil } from "lucide-react";
import { expect } from "storybook/test";

import { MenuItem } from "../../overlays/menu-item";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ProfileMenu } from "./ProfileMenu";
import { ProfileMenuGroup } from "./ProfileMenuGroup";

const meta = {
  args: { handle: "@yusufyilmz", initials: "YY", name: "Yusuf Yılmaz" },
  component: ProfileMenu,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Profile Menu",
} satisfies Meta<typeof ProfileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const accountActions = (
  <>
    <ProfileMenuGroup>
      <MenuItem href="#" icon={<CreditCard />} presentation="rounded">
        Plan and billing
      </MenuItem>
    </ProfileMenuGroup>
    <ProfileMenuGroup>
      <MenuItem icon={<LogOut />} presentation="rounded" state="destructive">
        Sign out
      </MenuItem>
    </ProfileMenuGroup>
  </>
);

export const Desktop: Story = {
  args: {
    children: (
      <>
        <ProfileMenuGroup label="Portfolio">
          <MenuItem href="#" icon={<Folders />} presentation="rounded">
            My portfolio
          </MenuItem>
          <MenuItem href="#" icon={<Pencil />} presentation="rounded">
            Edit profile
          </MenuItem>
        </ProfileMenuGroup>
        <ProfileMenuGroup label="Jobs">
          <MenuItem href="#" icon={<Briefcase />} presentation="rounded">
            Job Hunter
          </MenuItem>
          <MenuItem href="#" icon={<Bookmark />} presentation="rounded">
            Saved jobs
          </MenuItem>
        </ProfileMenuGroup>
      </>
    ),
    footer: accountActions,
  },
};

export const Mobile: Story = {
  args: { ...Desktop.args, className: "max-w-72", viewport: "mobile" },
};

export const MobileConstrained: Story = {
  args: { ...Mobile.args, className: "h-72 max-w-72" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Saved jobs" });
    const body = link.closest('[data-slot="profile-menu-body"]');
    if (!body) throw new Error("Missing scrollable menu");
    await expect(body.clientHeight).toBeGreaterThanOrEqual(44);
    const footer = canvas.getByText("Sign out");
    const top = footer.getBoundingClientRect().top;
    link.focus();
    await expect(link).toHaveFocus();
    await expect(link.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      body.getBoundingClientRect().bottom + 1,
    );
    await expect(footer.getBoundingClientRect().top).toBe(top);
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Desktop",
          <ProfileMenu
            key="desktop"
            {...args}
            {...Desktop.args}
            aria-label="Desktop profile menu"
          />,
        ],
        [
          "Mobile",
          <ProfileMenu
            key="mobile"
            {...args}
            {...Desktop.args}
            aria-label="Mobile profile menu"
            className="max-w-80"
            viewport="mobile"
          />,
        ],
        [
          "Constrained mobile",
          <ProfileMenu
            key="constrained-mobile"
            {...args}
            {...Desktop.args}
            aria-label="Constrained mobile profile menu"
            className="h-72 max-w-72"
            viewport="mobile"
          />,
        ],
      ]}
    />
  ),
};
