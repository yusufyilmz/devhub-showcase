import { type ReactNode, useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Briefcase,
  LayoutTemplate,
  MessageSquare,
  Paintbrush,
  Palette,
  PenLine,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { expect, waitFor } from "storybook/test";

import { Button } from "../../actions/button";
import { IconButton } from "../../actions/icon-button";
import { Brand } from "../../navigation/brand";
import { LanguageSwitch } from "../../navigation/language-switch";
import { MenuItems, type MenuItemsItem } from "../../navigation/menu-items";
import { MobileMenu } from "../../navigation/mobile-menu";
import { NavigationMenu } from "../../navigation/navigation-menu";
import { NavigationMenuDestination } from "../../navigation/navigation-menu-destination";
import { NavigationMenuNavbarItem } from "../../navigation/navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../../navigation/navigation-menu-panel";
import { SearchField } from "../../navigation/search-field";
import { UserMenuTrigger } from "../../navigation/user-menu-trigger";
import { Header } from "./Header";

const publicLinks: MenuItemsItem[] = [
  { active: true, href: "#examples", label: "Examples" },
  { href: "#start", label: "Start" },
  { href: "#studio", label: "Studio" },
  { href: "#themes", label: "Themes" },
  { href: "#sections", label: "Sections" },
  { href: "#questions", label: "Questions" },
];

const portfolioLinks: MenuItemsItem[] = [
  { href: "#about", label: "About me" },
  { href: "#experience", label: "Professional Experience" },
  { active: true, href: "#projects", label: "Projects & Contributions" },
  { href: "#skills", label: "Skills" },
];

const appearance = (
  <IconButton aria-label="Customise appearance" className="rounded-lg">
    <Palette aria-hidden="true" />
  </IconButton>
);

function LinkButton({ children }: { children: ReactNode }) {
  return (
    <Button size="sm" variant="outline">
      {children}
      <ArrowUpRight aria-hidden="true" />
    </Button>
  );
}

/** An icon button with a small dot that marks unread items. */
function AlertButton({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span className="relative inline-flex">
      <IconButton aria-label={label} variant="ghost">
        {children}
      </IconButton>
      <span
        aria-hidden="true"
        className="absolute top-2 right-2 size-1.5 rounded-full bg-primary"
      />
    </span>
  );
}

function MenuTrigger({ items, title }: { items: MenuItemsItem[]; title: string }) {
  const [open, setOpen] = useState(false);
  return (
    <MobileMenu label="Open menu" onOpenChange={setOpen} open={open} title={title}>
      <MenuItems aria-label={title} items={items} layout="vertical" />
    </MobileMenu>
  );
}

const examples = [
  { description: "Portfolios for designers and engineers.", icon: <User />, title: "Portfolios" },
  { description: "Pages that sell a service or studio.", icon: <Briefcase />, title: "Business" },
  { description: "Writing, notes and long reads.", icon: <PenLine />, title: "Blogs" },
];
const studio = [
  { description: "Start from a complete page.", icon: <LayoutTemplate />, title: "Templates" },
  { description: "Fonts, colours and spacing.", icon: <Paintbrush />, title: "Themes" },
  { description: "Draft and edit with the assistant.", icon: <Sparkles />, title: "Assistant" },
  { description: "Guides for your first site.", icon: <BookOpen />, title: "Guides" },
];
const anchor = (title: string) => `#${title.toLowerCase()}`;

/** Public links: Examples and Studio open a panel on hover, the rest are plain items. */
const publicNavigation = (
  <NavigationMenu aria-label="Primary">
    <NavigationMenuNavbarItem active label="Examples" showChevron value="examples">
      <NavigationMenuPanel>
        <div className="flex w-[20rem] flex-col gap-1">
          {examples.map((item) => (
            <NavigationMenuDestination {...item} href={anchor(item.title)} key={item.title} />
          ))}
        </div>
      </NavigationMenuPanel>
    </NavigationMenuNavbarItem>
    <NavigationMenuNavbarItem label="Start" value="start" />
    <NavigationMenuNavbarItem label="Studio" showChevron value="studio">
      <NavigationMenuPanel>
        <div className="grid w-[36rem] grid-cols-2 gap-1">
          {studio.map((item) => (
            <NavigationMenuDestination {...item} href={anchor(item.title)} key={item.title} />
          ))}
        </div>
      </NavigationMenuPanel>
    </NavigationMenuNavbarItem>
    <NavigationMenuNavbarItem label="Themes" value="themes" />
    <NavigationMenuNavbarItem label="Sections" value="sections" />
    <NavigationMenuNavbarItem label="Questions" value="questions" />
  </NavigationMenu>
);

const meta = {
  args: {
    actions: <LinkButton>Sign in</LinkButton>,
    context: "public",
    leading: <Brand href="#" />,
    navigation: publicNavigation,
    settings: (
      <>
        <LanguageSwitch defaultValue="en" />
        {appearance}
      </>
    ),
  },
  component: Header,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Header",
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Public site: logo, centred links, sign in, then language and appearance after a rule. */
export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="min-h-96">
        <Story />
      </div>
    ),
  ],
};

/** Hovering Examples opens its panel under the bar. */
export const OpenMenu: Story = {
  decorators: Default.decorators,
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Examples" }));
    await waitFor(() => expect(canvas.getByRole("link", { name: /Portfolios/ })).toBeVisible());
  },
};

/** Signed-in Studio: search, messages, notifications and the account menu. */
export const Studio: Story = {
  args: {
    actions: (
      <>
        <AlertButton label="Messages">
          <MessageSquare aria-hidden="true" />
        </AlertButton>
        <AlertButton label="Notifications">
          <Bell aria-hidden="true" />
        </AlertButton>
        <UserMenuTrigger initials="AR" name="Alex Rivera" subtitle="Pro plan" />
      </>
    ),
    context: "studio",
    navigation: undefined,
    search: <SearchField aria-label="Search Studio" placeholder="Design system" />,
    settings: appearance,
  },
};

/** A portfolio: initials, section links and a link to build your own CV. */
export const Portfolio: Story = {
  args: {
    actions: <LinkButton>Create your CV</LinkButton>,
    context: "portfolio",
    leading: <Brand href="#" initials="YY." kind="portfolio" />,
    navigation: <MenuItems aria-label="Portfolio sections" items={portfolioLinks} />,
    settings: appearance,
  },
};

/** Phone widths: the menu button opens the links; the brand shrinks to its mark where space is tight. */
export const Mobile: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          { enabled: false, id: "landmark-no-duplicate-banner" },
          { enabled: false, id: "landmark-unique" },
        ],
      },
    },
  },
  render: () => (
    <div className="flex w-full max-w-sm flex-col gap-lg">
      <Header
        actions={<LinkButton>Sign in</LinkButton>}
        leading={
          <>
            <MenuTrigger items={publicLinks} title="Menu" />
            <Brand href="#" />
          </>
        }
        settings={appearance}
        viewport="mobile"
      />
      <Header
        actions={
          <>
            <IconButton aria-label="Search Studio" variant="ghost">
              <Search aria-hidden="true" />
            </IconButton>
            <AlertButton label="Notifications">
              <Bell aria-hidden="true" />
            </AlertButton>
            <UserMenuTrigger initials="AR" layout="compact" name="Alex Rivera" />
          </>
        }
        context="studio"
        leading={
          <>
            <MenuTrigger items={publicLinks} title="Studio" />
            <Brand href="#" kind="mark" label="mydevstudio home" />
          </>
        }
        settings={appearance}
        viewport="mobile"
      />
      <Header
        actions={<LinkButton>Create your CV</LinkButton>}
        context="portfolio"
        leading={
          <>
            <MenuTrigger items={portfolioLinks} title="Sections" />
            <Brand href="#" initials="YY." kind="portfolio" />
          </>
        }
        settings={appearance}
        viewport="mobile"
      />
      <div className="w-80">
        <Header
          actions={<LinkButton>Sign in</LinkButton>}
          leading={
            <>
              <MenuTrigger items={publicLinks} title="Menu" />
              <Brand href="#" kind="mark" label="mydevstudio home" />
            </>
          }
          settings={appearance}
          viewport="compact"
        />
      </div>
    </div>
  ),
};

function StickyElevationExample() {
  const viewport = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  return (
    <div className="grid w-full max-w-[375px] gap-sm">
      <section
        aria-label="Sticky header preview"
        className="h-52 overflow-y-auto rounded-lg border border-border bg-background"
        onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
        ref={viewport}
      >
        <Header
          actions={
            <Button size="sm" variant="outline">
              Sign in <ArrowUpRight aria-hidden="true" />
            </Button>
          }
          className={`sticky top-0 z-10 rounded-none transition-shadow duration-[calc(200ms*var(--motion-scale,1))] ${scrolled ? "shadow-md" : "shadow-none"}`}
          data-elevation={scrolled ? "scrolled" : "top"}
          leading={<Brand href="#sticky-preview-content" />}
          viewport="mobile"
        />
        <div className="min-h-72 space-y-sm p-md" id="sticky-preview-content">
          <h2 className="font-semibold">Preview content</h2>
          <p className="text-sm text-muted-foreground">
            Scroll the preview to see the header elevation change.
          </p>
        </div>
      </section>
      <Button
        className="w-fit"
        onClick={() => viewport.current?.scrollTo({ top: scrolled ? 0 : 100 })}
        size="sm"
        variant="outline"
      >
        {scrolled ? "Back to top" : "Simulate scroll"}
      </Button>
    </div>
  );
}

export const StickyElevation: Story = {
  play: async ({ canvas, userEvent }) => {
    const header = canvas
      .getByRole("region", { name: "Sticky header preview" })
      .querySelector("header");
    if (!header) throw new Error("Missing sticky header");
    const before = header.getBoundingClientRect();
    await userEvent.click(canvas.getByRole("button", { name: "Simulate scroll" }));
    await waitFor(() => expect(header.dataset.elevation).toBe("scrolled"));
    await expect(header.getBoundingClientRect().height).toBe(before.height);
    await expect(header.getBoundingClientRect().top).toBe(before.top);
    await userEvent.click(canvas.getByRole("button", { name: "Back to top" }));
    await waitFor(() => expect(header.dataset.elevation).toBe("top"));
  },
  render: () => <StickyElevationExample />,
};
