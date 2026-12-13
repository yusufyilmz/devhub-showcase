import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bookmark, Briefcase, CreditCard, Folders, LogOut, Pencil } from "lucide-react";
import { expect } from "storybook/test";

import { MenuItem } from "../../overlays/menu-item";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ThemeScope } from "../../theme/theme-scope";
import { ProfileMenu } from "./ProfileMenu";
import { ProfileMenuBackdrop } from "./ProfileMenuBackdrop";
import { ProfileMenuGroup } from "./ProfileMenuGroup";
import { UserMenuTrigger } from "./UserMenuTrigger";

const profileMenuStory = {
  args: { handle: "@yusufyilmz", initials: "YY", name: "Yusuf Yılmaz" },
  parameters: { layout: "padded" },
} satisfies Meta<typeof ProfileMenu>;

const meta = {
  component: ProfileMenu,
  subcomponents: { ProfileMenuBackdrop, UserMenuTrigger },
  tags: ["autodocs"],
  title: "UI/Navigation/Profile Menu",
} satisfies Meta<typeof ProfileMenu>;

export default meta;

type ProfileMenuStory = StoryObj<typeof profileMenuStory & { component: typeof ProfileMenu }>;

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

export const Desktop: ProfileMenuStory = {
  ...profileMenuStory,
  args: {
    ...profileMenuStory.args,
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

export const Mobile: ProfileMenuStory = {
  ...profileMenuStory,
  args: { ...profileMenuStory.args, ...Desktop.args, className: "max-w-72", viewport: "mobile" },
};

export const MobileConstrained: ProfileMenuStory = {
  ...profileMenuStory,
  args: { ...profileMenuStory.args, ...Mobile.args, className: "h-72 max-w-72" },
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

export const AllVariants: ProfileMenuStory = {
  ...profileMenuStory,
  parameters: { ...profileMenuStory.parameters, layout: "padded" },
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

const profileMenuBackdropStory = {
  parameters: { layout: "padded" },
  render: (args) => <ProfileMenuBackdrop {...args} />,
} satisfies Meta<typeof ProfileMenuBackdrop>;

type ProfileMenuBackdropStory = StoryObj<
  typeof profileMenuBackdropStory & { component: typeof ProfileMenuBackdrop }
>;

export const ProfileMenuBackdropDefault: ProfileMenuBackdropStory = {
  ...profileMenuBackdropStory,
  render: (args) => (
    <div className="relative h-60 w-full max-w-80 overflow-hidden rounded-2xl border border-border bg-card">
      <ProfileMenuBackdrop {...args} />
    </div>
  ),
};

function BackdropExample({ mode }: { mode: "light" | "dark" }) {
  return (
    <ThemeScope
      className="relative h-60 w-full max-w-80 overflow-hidden rounded-2xl border border-border bg-card"
      mode={mode}
    >
      <ProfileMenuBackdrop />
    </ThemeScope>
  );
}

export const ProfileMenuBackdropAllVariants: ProfileMenuBackdropStory = {
  ...profileMenuBackdropStory,
  parameters: { ...profileMenuBackdropStory.parameters, layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Light", <BackdropExample key="light" mode="light" />],
        ["Dark", <BackdropExample key="dark" mode="dark" />],
      ]}
    />
  ),
};

const userMenuTriggerStory = {
  args: { initials: "AR", name: "Alex Rivera", subtitle: "Pro plan" },
  parameters: { layout: "centered" },
  render: (args) => <UserMenuTrigger {...args} />,
} satisfies Meta<typeof UserMenuTrigger>;

type UserMenuTriggerStory = StoryObj<
  typeof userMenuTriggerStory & { component: typeof UserMenuTrigger }
>;

export const UserMenuTriggerFull: UserMenuTriggerStory = {
  ...userMenuTriggerStory,
};

export const UserMenuTriggerCompact: UserMenuTriggerStory = {
  ...userMenuTriggerStory,
  args: { ...userMenuTriggerStory.args, layout: "compact" },
};

export const UserMenuTriggerCentered: UserMenuTriggerStory = {
  ...userMenuTriggerStory,
  args: { ...userMenuTriggerStory.args, layout: "centered" },
};

export const UserMenuTriggerAllVariants: UserMenuTriggerStory = {
  ...userMenuTriggerStory,
  parameters: { ...userMenuTriggerStory.parameters, layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Full", <UserMenuTrigger key="full" {...args} layout="full" />],
        ["Compact", <UserMenuTrigger key="compact" {...args} layout="compact" />],
        ["Centered", <UserMenuTrigger key="centered" {...args} layout="centered" />],
        [
          "Without subtitle",
          <UserMenuTrigger key="without-subtitle" {...args} showSubtitle={false} />,
        ],
        ["Disabled", <UserMenuTrigger key="disabled" {...args} disabled />],
      ]}
    />
  ),
};
