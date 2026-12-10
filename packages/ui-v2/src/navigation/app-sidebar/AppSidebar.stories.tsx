import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutDashboard, Settings2 } from "lucide-react";

import { NavMain } from "../nav-main";
import { NavProjects } from "../nav-projects";
import { NavSecondary } from "../nav-secondary";
import { NavUser } from "../nav-user";
import { TeamSwitcher } from "../team-switcher";
import { AppSidebar } from "./AppSidebar";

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
  title: "UI v2/Navigation/AppSidebar",
} satisfies Meta<typeof AppSidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Expanded: Story = {};

export const IconRail: Story = { args: { state: "icon" } };
