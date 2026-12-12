import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutDashboard, Settings2 } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";

import { NavMain } from "../nav-main";
import { NavProjects } from "../nav-projects";
import { NavSecondary } from "../nav-secondary";
import { NavUser } from "../nav-user";
import { TeamSwitcher } from "../team-switcher";
import { AppSidebar } from "./AppSidebar";
import {
  NavigationDarkReview,
  NavigationInteractionReview,
  NavigationResponsiveSurfaces,
} from "./NavigationReview.examples";

const meta = {
  args: {
    "aria-label": "Main navigation",
    children: null,
    state: "expanded",
  },
  component: AppSidebar,
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div className="flex h-[660px]">
      <AppSidebar
        {...args}
        footer={<NavUser email="hello@example.com" initials="AL" name="Ada Lovelace" />}
        header={
          <TeamSwitcher
            logo="S"
            name="Sathittham.com"
            plan="Enterprise"
            teams={[{ logo: "A", name: "Acme", plan: "Team" }]}
          />
        }
      >
        <NavMain
          items={[
            { active: true, href: "#playground", icon: <LayoutDashboard />, title: "Playground" },
            { href: "#settings", icon: <Settings2 />, title: "Settings" },
          ]}
          label="Platform"
        />
        <NavProjects
          items={[
            { href: "#design", name: "Design Engineering" },
            { href: "#travel", name: "Travel" },
          ]}
          more={{ href: "#projects" }}
        />
        <NavSecondary items={[{ href: "#support", title: "Support" }]} />
      </AppSidebar>
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Navigation/App Sidebar",
} satisfies Meta<typeof AppSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Expanded: Story = {};

export const IconRail: Story = { args: { state: "icon" } };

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
