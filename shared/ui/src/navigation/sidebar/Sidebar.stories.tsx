import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Bell,
  BookOpen,
  Bot,
  CreditCard,
  FileText,
  FolderOpen,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  Settings2,
  User,
} from "lucide-react";
import { expect, fn, screen, type UserEventObject, waitFor } from "storybook/test";

import { DropdownMenuItem, DropdownMenuSeparator } from "../../overlays/dropdown-menu";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import {
  NavigationDarkReview,
  NavigationInteractionReview,
  NavigationResponsiveSurfaces,
} from "./NavigationReview.examples";
import { NavMain } from "./NavMain";
import { NavUser } from "./NavUser";
import { Sidebar } from "./Sidebar";
import { SidebarNavigationList } from "./SidebarNavigationList";
import { SidebarNavRow } from "./SidebarNavRow";
import { TeamSwitcher } from "./TeamSwitcher";

const workspaceItems = [
  { active: true, href: "#projects", icon: <FolderOpen />, name: "Projects" },
  { href: "#settings", icon: <Settings />, name: "Settings" },
];

const sidebarStory = {
  args: {
    "aria-label": "Workspace navigation",
    children: <SidebarNavigationList items={workspaceItems} label="Workspace" />,
  },
} satisfies Meta<typeof Sidebar>;

const meta = {
  component: Sidebar,
  subcomponents: { NavMain, NavUser, SidebarNavigationList, SidebarNavRow, TeamSwitcher },
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar",
} satisfies Meta<typeof Sidebar>;

export default meta;

type SidebarStory = StoryObj<typeof sidebarStory & { component: typeof Sidebar }>;

export const Expanded: SidebarStory = {
  ...sidebarStory,
  decorators: [
    (Story) => (
      <div className="flex h-80">
        <Story />
      </div>
    ),
  ],
};

export const IconRail: SidebarStory = {
  ...sidebarStory,
  args: { ...sidebarStory.args, state: "icon" },
  decorators: Expanded.decorators,
  play: async ({ canvas, userEvent }) => {
    const projects = canvas.getByRole("link", { name: "Projects" });
    await userEvent.tab();
    await expect(projects).toHaveFocus();
    await expect(projects).toHaveAttribute("aria-current", "page");
    await expect(projects).toHaveAttribute("data-collapsed", "true");
  },
};

export const InteractionReview: SidebarStory = {
  ...sidebarStory,
  play: async ({ canvas, userEvent }) => {
    const presence = canvas.getByRole("button", { name: "Hide account menu" });
    await userEvent.click(presence);
    await waitFor(() => expect(canvas.queryByRole("region", { name: "Profile menu" })).toBeNull());
    await expect(presence).toHaveFocus();
    await userEvent.click(presence);
    await expect(canvas.getByRole("region", { name: "Profile menu" })).toBeInTheDocument();

    const sidebar = canvas.getByRole("button", { name: "Collapse sidebar" });
    await userEvent.click(sidebar);
    await expect(
      canvas.getByRole("complementary", { name: "Workspace icon rail" }),
    ).toBeInTheDocument();
    await expect(sidebar).toHaveFocus();
    await userEvent.click(sidebar);

    for (const [name, action] of [
      ["Design Engineering", "View Project"],
      ["Project brief", "Open"],
    ] as const) {
      const trigger = canvas.getByRole("button", { name: `More actions for ${name}` });
      trigger.focus();
      await userEvent.keyboard("{Enter}");
      await waitFor(async () =>
        expect(screen.getByRole("menuitem", { name: action })).toBeVisible(),
      );
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(trigger).toHaveFocus());
    }
  },
  render: () => <NavigationInteractionReview />,
};

export const ResponsiveSurfaces: SidebarStory = {
  ...sidebarStory,
  parameters: { chromatic: { viewports: [390, 1280] } },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dark mobile menu" });
    await userEvent.click(trigger);
    const menu = screen.getByRole("dialog", { name: "Menu" });
    await expect(menu).toHaveAttribute("data-mode", "dark");
    await expect(menu).toHaveAttribute("data-transition", "none");
    await userEvent.click(screen.getByRole("button", { name: "Close menu" }));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => <NavigationResponsiveSurfaces />,
};

export const DarkModeReview: SidebarStory = {
  ...sidebarStory,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const skip = canvas.getByRole("link", { name: "Skip to content" });
    await expect(skip).toHaveFocus();
    await expect(skip).toHaveAttribute("href", "#navigation-review-content");
  },
  render: () => <NavigationDarkReview />,
};

export const AllVariants: SidebarStory = {
  ...sidebarStory,
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Expanded",
          <div className="flex h-64" key="expanded">
            <Sidebar {...args} aria-label="Expanded workspace navigation">
              <SidebarNavigationList items={workspaceItems} label="Expanded workspace sections" />
            </Sidebar>
          </div>,
        ],
        [
          "Icon rail",
          <div className="flex h-64" key="icon-rail">
            <Sidebar {...args} aria-label="Workspace icon rail" state="icon">
              <SidebarNavigationList items={workspaceItems} label="Workspace icon rail sections" />
            </Sidebar>
          </div>,
        ],
      ]}
    />
  ),
};

const navMainStory = {
  args: {
    items: [
      {
        icon: <LayoutDashboard />,
        items: [
          { href: "#history", title: "History" },
          { href: "#starred", title: "Starred" },
        ],
        title: "Playground",
      },
      { href: "#models", icon: <Bot />, title: "Models" },
      { href: "#docs", icon: <BookOpen />, title: "Documentation" },
      { active: true, href: "#settings", icon: <Settings2 />, title: "Settings" },
    ],
    label: "Platform",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  render: (args) => <NavMain {...args} />,
} satisfies Meta<typeof NavMain>;

type NavMainStory = StoryObj<typeof navMainStory & { component: typeof NavMain }>;

export const NavMainDefault: NavMainStory = {
  ...navMainStory,
};

const itemsWithActiveChild = navMainStory.args.items.map((item) => ({
  ...item,
  active: false,
  items: item.items?.map((link) => ({ ...link, active: link.title === "History" })),
}));

export const NavMainAllVariants: NavMainStory = {
  ...navMainStory,
  parameters: { ...navMainStory.parameters, layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Collapsed group", <NavMain key="collapsed-group" {...args} label="Platform" />],
        [
          "Active sub-link",
          <NavMain
            key="active-sub-link"
            {...args}
            items={itemsWithActiveChild}
            label="Workspace shortcuts"
          />,
        ],
        [
          "Icon rail",
          <Sidebar
            aria-label="Platform icon rail"
            className="min-h-48"
            key="icon-rail"
            state="icon"
          >
            <NavMain {...args} label="Platform shortcuts" />
          </Sidebar>,
        ],
      ]}
    />
  ),
};

const navUserStory = {
  args: {
    email: "hello@example.com",
    initials: "AL",
    name: "Ada Lovelace",
    showBadge: true,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  render: (args) => <NavUser {...args} />,
} satisfies Meta<typeof NavUser>;

type NavUserStory = StoryObj<typeof navUserStory & { component: typeof NavUser }>;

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

export const NavUserClosed: NavUserStory = {
  ...navUserStory,
};

export const NavUserOpen: NavUserStory = {
  ...navUserStory,
  args: { ...navUserStory.args, children: accountItems, defaultOpen: true },
  play: async () => {
    const menu = await screen.findByRole("menu");
    await expect(getComputedStyle(menu).boxShadow).toContain("8px 16px");
  },
};

async function checkMenuFocus(trigger: HTMLElement, userEvent: UserEventObject) {
  await userEvent.tab();
  await expect(trigger).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  const menu = await screen.findByRole("menu");
  await expect(menu).toHaveAccessibleName();
  await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
  for (const shift of [false, true]) {
    await userEvent.tab({ shift });
    await expect(menu.contains(document.activeElement)).toBe(true);
    await expect(document.activeElement?.closest('[aria-hidden="true"]')).toBeNull();
  }
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(trigger).toHaveFocus());
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger.closest('[aria-hidden="true"]')).toBeNull();
}

export const NavUserKeyboardActions: NavUserStory = {
  ...navUserStory,
  args: { ...navUserStory.args, children: accountItems },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Ada Lovelace/ });
    await checkMenuFocus(trigger, userEvent);
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("menuitem", { name: "Profile" });
    await userEvent.keyboard("{End}");
    await expect(screen.getByRole("menuitem", { name: "Sign out" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(signOut).toHaveBeenCalledOnce();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const NavUserAllVariants: NavUserStory = {
  ...navUserStory,
  parameters: { ...navUserStory.parameters, layout: "padded" },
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

const sidebarNavRowStory = {
  args: {
    href: "#playground",
    icon: <LayoutDashboard />,
    label: "Playground",
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  render: (args) => <SidebarNavRow {...args} />,
} satisfies Meta<typeof SidebarNavRow>;

type SidebarNavRowStory = StoryObj<typeof sidebarNavRowStory & { component: typeof SidebarNavRow }>;

export const SidebarNavRowDefault: SidebarNavRowStory = {
  ...sidebarNavRowStory,
};

export const SidebarNavRowActive: SidebarNavRowStory = {
  ...sidebarNavRowStory,
  args: { ...sidebarNavRowStory.args, active: true },
};

export const SidebarNavRowWithChevron: SidebarNavRowStory = {
  ...sidebarNavRowStory,
  args: { ...sidebarNavRowStory.args, showChevron: true },
};

export const SidebarNavRowIconOnly: SidebarNavRowStory = {
  ...sidebarNavRowStory,
  args: { ...sidebarNavRowStory.args, collapsed: true },
};

export const SidebarNavRowKeyboardFocus: SidebarNavRowStory = {
  ...sidebarNavRowStory,
  args: { ...sidebarNavRowStory.args, collapsed: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Playground" })).toHaveFocus();
  },
};

export const SidebarNavRowAllVariants: SidebarNavRowStory = {
  ...sidebarNavRowStory,
  parameters: { ...sidebarNavRowStory.parameters, layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Default", <SidebarNavRow key="default" {...args} />],
        ["Active", <SidebarNavRow key="active" {...args} active />],
        ["With chevron", <SidebarNavRow key="with-chevron" {...args} showChevron />],
        ["Icon only", <SidebarNavRow key="icon-only" {...args} collapsed />],
      ]}
    />
  ),
};

const sidebarNavigationListStory = {
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

type SidebarNavigationListStory = StoryObj;

const selectAllProjects = fn();

function ProjectList() {
  return (
    <SidebarNavigationList
      items={[{ href: "#website", icon: <FolderOpen />, name: "Website redesign" }]}
      label="Projects"
      more={{ label: "All projects", onSelect: selectAllProjects }}
    />
  );
}

export const SidebarNavigationListProjects: SidebarNavigationListStory = {
  ...sidebarNavigationListStory,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "All projects" }));
    await expect(selectAllProjects).toHaveBeenCalledOnce();
  },
  render: () => <ProjectList />,
};

function DocumentList() {
  return (
    <SidebarNavigationList
      items={[
        {
          href: "#brief",
          icon: <FileText />,
          menu: <DropdownMenuItem>Rename</DropdownMenuItem>,
          name: "Project brief",
        },
      ]}
      label="Documents"
    />
  );
}

export const SidebarNavigationListDocuments: SidebarNavigationListStory = {
  ...sidebarNavigationListStory,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "More actions for Project brief" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(await screen.findByRole("menuitem", { name: "Rename" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => <DocumentList />,
};

function SecondaryList() {
  return (
    <SidebarNavigationList
      as="ul"
      density="comfortable"
      items={[
        { active: true, href: "#settings", icon: <Settings />, name: "Settings" },
        { href: "#support", icon: <HelpCircle />, name: "Support" },
      ]}
    />
  );
}

export const SidebarNavigationListSecondary: SidebarNavigationListStory = {
  ...sidebarNavigationListStory,
  render: () => <SecondaryList />,
};

export const SidebarNavigationListAllVariants: SidebarNavigationListStory = {
  ...sidebarNavigationListStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Label and more action", <ProjectList key="label-and-more-action" />],
        ["Per-row actions", <DocumentList key="per-row-actions" />],
        ["Comfortable density", <SecondaryList key="comfortable-density" />],
      ]}
    />
  ),
};

const selectTeam = fn();

const teamSwitcherStory = {
  args: {
    logo: "S",
    name: "Sathittham.com",
    plan: "Enterprise",
    teams: [
      { active: true, logo: "S", name: "Sathittham.com", plan: "Enterprise" },
      { logo: "A", name: "Acme", onSelect: selectTeam, plan: "Team" },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  render: (args) => <TeamSwitcher {...args} />,
} satisfies Meta<typeof TeamSwitcher>;

type TeamSwitcherStory = StoryObj<typeof teamSwitcherStory & { component: typeof TeamSwitcher }>;

export const TeamSwitcherClosed: TeamSwitcherStory = {
  ...teamSwitcherStory,
};

export const TeamSwitcherOpen: TeamSwitcherStory = {
  ...teamSwitcherStory,
  args: { ...teamSwitcherStory.args, defaultOpen: true },
  play: async () => {
    const menu = await screen.findByRole("menu");
    await expect(getComputedStyle(menu).boxShadow).toContain("8px 16px");
  },
};

export const TeamSwitcherKeyboardActions: TeamSwitcherStory = {
  ...teamSwitcherStory,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Sathittham/ });
    await checkMenuFocus(trigger, userEvent);
    await userEvent.keyboard("{Enter}");
    const team = await screen.findByRole("menuitem", { name: /Acme/ });
    await userEvent.keyboard("{End}");
    await expect(team).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(selectTeam).toHaveBeenCalledOnce();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const TeamSwitcherAllVariants: TeamSwitcherStory = {
  ...teamSwitcherStory,
  parameters: { ...teamSwitcherStory.parameters, layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["With plan", <TeamSwitcher key="with-plan" {...args} />],
        [
          "Without plan",
          <TeamSwitcher key="without-plan" {...args} logo="S" name="Studio" plan={undefined} />,
        ],
      ]}
    />
  ),
};
