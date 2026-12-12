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
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Background } from "../../layout/background";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Eyebrow } from "../../typography/eyebrow";
import { NavigationMenu } from "./NavigationMenu";
import { NavigationMenuDestination } from "./NavigationMenuDestination";
import { NavigationMenuNavbarItem } from "./NavigationMenuNavbarItem";
import { NavigationMenuPanel } from "./NavigationMenuPanel";

const meta = {
  args: { "aria-label": "Main", viewport: true },
  component: NavigationMenu,
  decorators: [
    (Story) => (
      <div className="p-s">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Navigation/Navigation Menu",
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
    <NavigationMenuPanel className="w-[60rem] lg:grid-cols-[20fr_17fr_17fr] lg:gap-x-(--spacing-lg) lg:[&>*]:px-0">
      <div className="flex flex-col gap-s">
        <Eyebrow className="px-sm pb-(--spacing-s) font-sans text-xs leading-normal tracking-widest text-muted-foreground">
          Build
        </Eyebrow>
        {build.map((item) => (
          <NavigationMenuDestination {...item} href={slug(item.title)} key={item.title} />
        ))}
      </div>
      <div className="flex flex-col gap-s border-e-0">
        <Eyebrow className="px-sm pb-(--spacing-s) font-sans text-xs leading-normal tracking-widest text-muted-foreground">
          Resources
        </Eyebrow>
        {resources.map((item) => (
          <NavigationMenuDestination
            {...item}
            href={slug(item.title)}
            key={item.title}
            presentation="quiet"
          />
        ))}
      </div>
      <div className="flex min-h-100">
        <Card className="flex-1 overflow-hidden" layout="custom" type="subtle">
          <Background
            className="flex flex-1 flex-col gap-md p-sm sm:p-lg [&>[data-layer=effect]]:opacity-65"
            effect="orbs"
            surface="muted"
          >
            <Eyebrow className="font-sans text-xs leading-normal tracking-widest text-muted-foreground">
              Start building
            </Eyebrow>
            <LayoutTemplate aria-hidden="true" className="size-8 text-primary" strokeWidth={1.5} />
            <p className="text-2xl leading-tight font-semibold text-foreground">
              Start with a template.
            </p>
            <p className="text-sm text-muted-foreground">
              A starting point for your portfolio, store or workspace.
            </p>
            <div className="mt-auto flex flex-col gap-sm pt-md text-center">
              <Button className="min-h-11 h-auto whitespace-normal" presentation="expressive">
                Browse templates
              </Button>
              <p className="text-xs text-muted-foreground">Every detail is editable.</p>
            </div>
          </Background>
        </Card>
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
    const first = await canvas.findByRole("link", { name: /Templates/ });
    await waitFor(() => expect(first).toBeVisible());
    const panel = first.closest('[data-slot="navigation-menu-panel"]');
    if (!panel) throw new Error("Missing open menu panel");
    const effect = panel.querySelector('[data-background-effect="orbs"]');
    if (!effect) throw new Error("Missing featured card artwork");
    await expect(getComputedStyle(effect).opacity).toBe("0.65");
    const action = canvas.getByRole("button", { name: "Browse templates" });
    await expect(action.scrollWidth).toBeLessThanOrEqual(action.clientWidth + 1);
    await expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth + 1);
    const viewport = panel.closest('[data-slot="navigation-menu-viewport"]');
    if (!viewport) throw new Error("Missing menu viewport");
    await expect(getComputedStyle(panel).boxShadow).not.toContain("8px 16px");
    await expect(getComputedStyle(viewport).boxShadow).toContain("8px 16px");
  },
  render: Default.render,
};

export const InlinePanels: Story = {
  args: { viewport: false },
  render: Default.render,
};

function MenuExample({ viewport }: { viewport: boolean }) {
  return (
    <div className="min-h-48">
      <NavigationMenu
        aria-label={viewport ? "Shared viewport menu" : "Inline menu"}
        viewport={viewport}
      >
        <NavigationMenuNavbarItem label="Overview" value="overview" />
        <NavigationMenuNavbarItem active label="Explore" showChevron value="explore">
          <NavigationMenuPanel>
            <div className="flex flex-col gap-xs">
              {build.slice(0, 2).map((item) => (
                <NavigationMenuDestination {...item} href={slug(item.title)} key={item.title} />
              ))}
            </div>
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
        <NavigationMenuNavbarItem label="Docs" value="docs" />
      </NavigationMenu>
    </div>
  );
}

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    const menu = canvas.getByRole("navigation", { name: "Shared viewport menu" });
    const trigger = within(menu).getByRole("button", { name: "Explore" });
    await userEvent.click(trigger);
    const first = await canvas.findByRole("link", { name: /Templates/ });
    const viewport = first.closest('[data-slot="navigation-menu-viewport"]');
    if (!viewport) throw new Error("Missing shared viewport");
    await waitFor(() => expect(viewport).toBeVisible());
    // A genuinely tall panel must still scroll on short screens.
    if (viewport.scrollHeight <= Number.parseFloat(getComputedStyle(viewport).maxHeight)) {
      await expect(viewport.scrollHeight).toBe(viewport.clientHeight);
      await expect(viewport.scrollWidth).toBe(viewport.clientWidth);
    }
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
  },
  render: () => (
    <VariantGallery
      variants={[
        ["Shared viewport", <MenuExample key="shared-viewport" viewport />],
        ["Inline panel", <MenuExample key="inline-panel" viewport={false} />],
      ]}
    />
  ),
};
