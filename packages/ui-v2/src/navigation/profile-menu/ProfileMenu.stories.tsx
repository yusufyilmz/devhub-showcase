import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bookmark, Briefcase, CreditCard, Folders, LogOut, Pencil } from "lucide-react";

import { ProfileMenuItem } from "../profile-menu-item";
import { ProfileMenu } from "./ProfileMenu";
import { ProfileMenuGroup } from "./ProfileMenuGroup";

const meta = {
  args: { handle: "@yusufyilmz", initials: "YY", name: "Yusuf Yılmaz" },
  component: ProfileMenu,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Profile Menu",
} satisfies Meta<typeof ProfileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const accountActions = (
  <>
    <ProfileMenuGroup>
      <ProfileMenuItem href="#" icon={<CreditCard />}>
        Plan and billing
      </ProfileMenuItem>
    </ProfileMenuGroup>
    <ProfileMenuGroup>
      <ProfileMenuItem icon={<LogOut />} state="destructive">
        Sign out
      </ProfileMenuItem>
    </ProfileMenuGroup>
  </>
);

export const Desktop: Story = {
  args: {
    children: (
      <>
        <ProfileMenuGroup label="Portfolio">
          <ProfileMenuItem href="#" icon={<Folders />}>
            My portfolio
          </ProfileMenuItem>
          <ProfileMenuItem href="#" icon={<Pencil />}>
            Edit profile
          </ProfileMenuItem>
        </ProfileMenuGroup>
        <ProfileMenuGroup label="Jobs">
          <ProfileMenuItem href="#" icon={<Briefcase />}>
            Job Hunter
          </ProfileMenuItem>
          <ProfileMenuItem href="#" icon={<Bookmark />}>
            Saved jobs
          </ProfileMenuItem>
        </ProfileMenuGroup>
      </>
    ),
    footer: accountActions,
  },
};

export const Mobile: Story = { args: { ...Desktop.args, viewport: "mobile" } };

export const MobileConstrained: Story = {
  args: { ...Mobile.args, className: "h-72 max-w-72" },
};
