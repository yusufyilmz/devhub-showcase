import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileText, FolderOpen, HelpCircle, Settings } from "lucide-react";
import { expect, fn, screen, waitFor } from "storybook/test";

import { DropdownMenuItem } from "../../overlays/dropdown-menu";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SidebarNavigationList } from "./SidebarNavigationList";

const meta = {
  component: SidebarNavigationList,
  decorators: [
    (Story) => (
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar/Sidebar Navigation List",
} satisfies Meta<typeof SidebarNavigationList>;

export default meta;
type Story = StoryObj;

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

export const Projects: Story = {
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

export const Documents: Story = {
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

export const Secondary: Story = {
  render: () => <SecondaryList />,
};

export const AllVariants: Story = {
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
