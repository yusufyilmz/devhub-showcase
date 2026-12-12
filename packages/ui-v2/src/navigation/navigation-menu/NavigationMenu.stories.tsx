import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  BookOpen,
  Boxes,
  Compass,
  Layers,
  LayoutTemplate,
  Puzzle,
  Rocket,
  Wand2,
} from "lucide-react";
import { expect, waitFor } from "storybook/test";

import { StudioButton } from "../../actions/studio-button";
import { Eyebrow } from "../../typography/eyebrow";
import { NavigationMenuDestination } from "../navigation-menu-destination";
import { NavigationMenuNavbarItem } from "../navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../navigation-menu-panel";
import { NavigationMenu } from "./NavigationMenu";

const meta = {
  args: { "aria-label": "Main", viewport: true },
  component: NavigationMenu,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Navigation Menu",
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const build = [
  { description: "Start with a complete page.", icon: <LayoutTemplate />, title: "Templates" },
  { description: "Add a section to any page.", icon: <Layers />, title: "Sections" },
  { description: "Browse the shared UI library.", icon: <Boxes />, title: "Components" },
  { description: "See how components fit together.", icon: <Puzzle />, title: "Patterns" },
];
const resources = [
  { description: "Go from idea to your first page.", icon: <Rocket />, title: "Getting started" },
  { description: "Guides and practical examples.", icon: <BookOpen />, title: "Documentation" },
  { description: "Explore what others are making.", icon: <Compass />, title: "Showcase" },
  { description: "The latest additions to the studio.", icon: <Wand2 />, title: "What’s new" },
];
const slug = (title: string) => `#${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;

function ExplorePanel() {
  return (
    <NavigationMenuPanel className="auto-cols-max">
      <div className="flex w-[21rem] flex-col gap-1">
        <Eyebrow className="px-3 pb-2">Build</Eyebrow>
        {build.map((item) => (
          <NavigationMenuDestination {...item} href={slug(item.title)} key={item.title} />
        ))}
      </div>
      <div className="flex w-[20rem] flex-col gap-1 border-e-0">
        <Eyebrow className="px-3 pb-2">Resources</Eyebrow>
        {resources.map((item) => (
          <NavigationMenuDestination
            {...item}
            href={slug(item.title)}
            key={item.title}
            presentation="quiet"
          />
        ))}
      </div>
      <div className="flex w-[17rem]">
        <div className="flex flex-1 flex-col gap-3 rounded-xl border border-border bg-linear-to-br from-primary/5 via-card to-accent/40 p-5">
          <Eyebrow>Start building</Eyebrow>
          <LayoutTemplate aria-hidden="true" className="size-7 text-primary" strokeWidth={1.5} />
          <p className="text-2xl leading-tight font-semibold text-foreground">
            Start with a template.
          </p>
          <p className="text-sm text-muted-foreground">
            A starting point for your portfolio, store or workspace.
          </p>
          <div className="mt-auto flex flex-col gap-2 pt-4 text-center">
            <StudioButton>Browse templates</StudioButton>
            <p className="text-xs text-muted-foreground">Every detail is editable.</p>
          </div>
        </div>
      </div>
    </NavigationMenuPanel>
  );
}

export const Default: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuNavbarItem label="Overview" value="overview" />
      <NavigationMenuNavbarItem active label="Explore" showChevron value="explore">
        <ExplorePanel />
      </NavigationMenuNavbarItem>
      <NavigationMenuNavbarItem label="Docs" value="docs" />
    </NavigationMenu>
  ),
};

export const OpenPanel: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Explore" }));
    // The panel fades in, so it reads as hidden for the first frame.
    await waitFor(() => expect(canvas.getByRole("link", { name: /Templates/ })).toBeVisible());
  },
  render: Default.render,
};

export const InlinePanels: Story = {
  args: { viewport: false },
  render: Default.render,
};
