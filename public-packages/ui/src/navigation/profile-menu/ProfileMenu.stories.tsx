import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bookmark, Briefcase, CreditCard, Folders, LogOut, Pencil } from "lucide-react";
import { expect, fn, within } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { MenuItem } from "../../overlays/menu-item";
import { ThemeScopeProvider } from "../../theme/providers/theme-scope";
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

const dropdownArgs = {
  groups: [
    {
      id: "portfolio",
      items: [
        { href: "#portfolio", icon: Folders, label: "My portfolio" },
        { href: "#edit", icon: Pencil, label: "Edit profile" },
      ],
      label: "Portfolio",
    },
    {
      id: "jobs",
      items: [
        { href: "#jobs", icon: Briefcase, label: "Job Hunter" },
        { href: "#saved", icon: Bookmark, label: "Saved jobs" },
      ],
      label: "Jobs",
    },
    { id: "billing", items: [{ href: "#billing", icon: CreditCard, label: "Plan and billing" }] },
  ],
  handle: "@alex",
  initials: "AR",
  name: "Alex Rivera",
};

export const Dropdown: ProfileMenuStory = {
  ...profileMenuStory,
  args: { ...dropdownArgs, signOut: { label: "Sign out", onSelect: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Profile menu, AR" });
    await userEvent.click(trigger);
    const portal = within(document.body);
    await expect(await portal.findByRole("menuitem", { name: "Saved jobs" })).toHaveAttribute(
      "href",
      "#saved",
    );
    await userEvent.click(portal.getByRole("menuitem", { name: "Sign out" }));
    await expect(args.signOut?.onSelect).toHaveBeenCalledTimes(1);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const SigningOut: ProfileMenuStory = {
  ...profileMenuStory,
  args: { ...dropdownArgs, signOut: { disabled: true, label: "Signing out…", onSelect: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Profile menu, AR" }));
    const item = await within(document.body).findByRole("menuitem", { name: "Signing out…" });
    await expect(item).toHaveAttribute("aria-disabled", "true");
    await expect(args.signOut?.onSelect).not.toHaveBeenCalled();
  },
};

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

export const Desktop = {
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
    presentation: "panel",
  },
  play: async ({ canvas }) => {
    const rows = [...canvas.getAllByRole("link"), canvas.getByRole("button", { name: "Sign out" })];
    for (const row of rows) {
      const style = getComputedStyle(row);
      await expect(style.borderWidth).toBe("0px");
      await expect(style.boxShadow).not.toMatch(/[1-9]\d*px/);
    }
  },
} satisfies ProfileMenuStory;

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
  render: () => (
    <VariantGallery
      variants={[
        [
          "Desktop",
          <ProfileMenu key="desktop" {...Desktop.args} aria-label="Desktop profile menu" />,
        ],
        [
          "Mobile",
          <ProfileMenu
            key="mobile"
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
    <ThemeScopeProvider
      className="relative h-60 w-full max-w-80 overflow-hidden rounded-2xl border border-border bg-card"
      mode={mode}
    >
      <ProfileMenuBackdrop />
    </ThemeScopeProvider>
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
