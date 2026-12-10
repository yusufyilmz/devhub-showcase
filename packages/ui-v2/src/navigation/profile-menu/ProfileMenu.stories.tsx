import type { Meta, StoryObj } from "@storybook/react-vite";
import { Briefcase, LogOut, Pencil } from "lucide-react";

import { ProfileMenuItem } from "../profile-menu-item";
import { ProfileMenu } from "./ProfileMenu";

const meta = {
  args: { handle: "@yusufyilmz", initials: "YY", name: "Yusuf Yılmaz" },
  component: ProfileMenu,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/ProfileMenu",
} satisfies Meta<typeof ProfileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  args: {
    children: (
      <>
        <ProfileMenuItem href="#" icon={<Pencil />}>
          Edit profile
        </ProfileMenuItem>
        <ProfileMenuItem href="#" icon={<Briefcase />}>
          My portfolio
        </ProfileMenuItem>
        <ProfileMenuItem icon={<LogOut />} state="destructive">
          Sign out
        </ProfileMenuItem>
      </>
    ),
  },
};

export const Mobile: Story = { args: { ...Desktop.args, viewport: "mobile" } };
