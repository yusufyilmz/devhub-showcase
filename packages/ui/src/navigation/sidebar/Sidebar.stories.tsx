import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderOpen, Settings } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import {
  NavigationDarkReview,
  NavigationInteractionReview,
  NavigationResponsiveSurfaces,
} from "./NavigationReview.examples";
import { Sidebar } from "./Sidebar";
import { SidebarNavigationList } from "./SidebarNavigationList";

const workspaceItems = [
  { active: true, href: "#projects", icon: <FolderOpen />, name: "Projects" },
  { href: "#settings", icon: <Settings />, name: "Settings" },
];

const meta = {
  args: {
    "aria-label": "Workspace navigation",
    children: <SidebarNavigationList items={workspaceItems} label="Workspace" />,
  },
  component: Sidebar,
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar",
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Expanded: Story = {
  decorators: [
    (Story) => (
      <div className="flex h-80">
        <Story />
      </div>
    ),
  ],
};

export const IconRail: Story = {
  args: { state: "icon" },
  decorators: Expanded.decorators,
  play: async ({ canvas, userEvent }) => {
    const projects = canvas.getByRole("link", { name: "Projects" });
    await userEvent.tab();
    await expect(projects).toHaveFocus();
    await expect(projects).toHaveAttribute("aria-current", "page");
    await expect(projects).toHaveAttribute("data-collapsed", "true");
  },
};

export const InteractionReview: Story = {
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

export const ResponsiveSurfaces: Story = {
  parameters: { chromatic: { viewports: [390, 1280] } },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dark mobile menu" });
    await userEvent.click(trigger);
    const menu = screen.getByRole("dialog", { name: "Menu" });
    await expect(menu).toHaveAttribute("data-theme", "dark");
    await expect(menu).toHaveAttribute("data-transition", "none");
    await userEvent.click(screen.getByRole("button", { name: "Close menu" }));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => <NavigationResponsiveSurfaces />,
};

export const DarkModeReview: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const skip = canvas.getByRole("link", { name: "Skip to content" });
    await expect(skip).toHaveFocus();
    await expect(skip).toHaveAttribute("href", "#navigation-review-content");
  },
  render: () => <NavigationDarkReview />,
};

export const AllVariants: Story = {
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
