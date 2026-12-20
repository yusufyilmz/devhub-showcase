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
import { expect, screen, waitFor } from "storybook/test";

import { Button } from "../../actions/button";
import { Brand } from "../../navigation/brand";
import { LanguageSelector } from "../../navigation/language-selector";
import { MobileMenu } from "../../navigation/mobile-menu";
import {
  MenuItems,
  type MenuItemsItem,
  NavigationMenu,
  NavigationMenuDestination,
  NavigationMenuNavbarItem,
  NavigationMenuPanel,
} from "../../navigation/navigation-menu";
import { UserMenuTrigger } from "../../navigation/profile-menu";
import { SearchBar } from "../../navigation/search-bar";
import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  <Button aria-label="Customise appearance" className="rounded-lg" presentation="icon">
    <Palette aria-hidden="true" />
  </Button>
);

function LinkButton({ children }: { children: ReactNode }) {
  return (
    <Button className="shadow-sm" size="sm" variant="outline">
      {children}
      <ArrowUpRight aria-hidden="true" />
    </Button>
  );
}

/** An icon button with a small dot that marks unread items. */
function AlertButton({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span className="relative inline-flex">
      <Button aria-label={label} presentation="icon" variant="ghost">
        {children}
      </Button>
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
        <div className="flex w-[20rem] flex-col gap-xs">
          {examples.map((item) => (
            <NavigationMenuDestination {...item} href={anchor(item.title)} key={item.title} />
          ))}
        </div>
      </NavigationMenuPanel>
    </NavigationMenuNavbarItem>
    <NavigationMenuNavbarItem label="Start" value="start" />
    <NavigationMenuNavbarItem label="Studio" showChevron value="studio">
      <NavigationMenuPanel>
        <div className="grid w-[36rem] grid-cols-2 gap-xs">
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
        <LanguageSelector
          defaultValue="en"
          options={[
            { code: "EN", label: "English", value: "en" },
            { code: "TR", label: "Türkçe", value: "tr" },
          ]}
          presentation="compact"
        />
        {appearance}
      </>
    ),
  },
  component: Header,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Header",
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The public site moves navigation into the menu when the full set of links no longer fits. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Sign in" })).toHaveClass("shadow-sm");
  },
  render: (args) => (
    <div className="@container min-h-96">
      <div className="hidden @5xl:block">
        <Header {...args} />
      </div>
      <Header
        actions={args.actions}
        className="@5xl:hidden"
        leading={
          <>
            <MenuTrigger items={publicLinks} title="Menu" />
            <Brand className="@sm:hidden" href="#" kind="mark" label="mydevstudio home" />
            <div className="hidden @sm:block">{args.leading}</div>
          </>
        }
        settings={appearance}
        viewport="compact"
      />
    </div>
  ),
};

/** Open the public navigation by hover on desktop and by button on narrow screens. */
export const OpenMenu: Story = {
  ...Default,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.queryByRole("button", { name: "Open menu" });
    if (trigger) {
      await userEvent.click(trigger);
      await expect(await screen.findByRole("dialog", { name: "Menu" })).toBeVisible();
      return;
    }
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
    search: <SearchBar aria-label="Search Studio" placeholder="Design system" />,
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

export const PortfolioTablet: Story = {
  args: {
    ...Portfolio.args,
    actions: <MenuTrigger items={portfolioLinks} title="Sections" />,
    className: "min-h-[78px] w-full gap-md px-lg",
    settings: undefined,
    viewport: "tablet",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("navigation", { name: "Portfolio sections" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
    await waitFor(() => expect(screen.getByRole("dialog", { name: "Sections" })).toBeVisible());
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
            <Button aria-label="Search Studio" presentation="icon" variant="ghost">
              <Search aria-hidden="true" />
            </Button>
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
            <Button className="shadow-sm" size="sm" variant="outline">
              Sign in <ArrowUpRight aria-hidden="true" />
            </Button>
          }
          className={`sticky top-0 z-10 rounded-none transition-shadow duration-[calc(var(--transition-base)*var(--motion-scale,1))] ${scrolled ? "shadow-md" : "shadow-none"}`}
          data-elevation={scrolled ? "scrolled" : "top"}
          leading={<Brand href="#sticky-preview-content" />}
          viewport="mobile"
        />
        <div className="flex min-h-72 flex-col gap-sm p-md" id="sticky-preview-content">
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

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        [
          "Public · desktop",
          <section aria-label="Public desktop header" key="Public · desktop">
            <Header
              {...args}
              settings={
                <>
                  <LanguageSelector
                    defaultValue="en"
                    options={[
                      { code: "EN", label: "EN · English", value: "en" },
                      { code: "TR", label: "TR · Türkçe", value: "tr" },
                    ]}
                    presentation="compact"
                  />
                  {appearance}
                </>
              }
            />
          </section>,
        ],
        [
          "Studio · desktop",
          <section aria-label="Studio desktop header" key="Studio · desktop">
            <Header {...args} {...Studio.args} />
          </section>,
        ],
        [
          "Portfolio · desktop",
          <section aria-label="Portfolio desktop header" key="Portfolio · desktop">
            <Header {...args} {...Portfolio.args} />
          </section>,
        ],
        [
          "Portfolio · tablet",
          <section
            aria-label="Portfolio tablet header"
            className="max-w-2xl"
            key="Portfolio · tablet"
          >
            <Header
              {...args}
              {...PortfolioTablet.args}
              navigation={
                <MenuItems aria-label="Portfolio tablet sections" items={portfolioLinks} />
              }
            />
          </section>,
        ],
        [
          "Public · mobile",
          <section aria-label="Public mobile header" className="max-w-sm" key="Public · mobile">
            <Header
              actions={args.actions}
              leading={
                <>
                  <MenuTrigger items={publicLinks} title="Menu" />
                  <Brand href="#" />
                </>
              }
              settings={appearance}
              viewport="mobile"
            />
          </section>,
        ],
        [
          "Public · compact",
          <section aria-label="Public compact header" className="max-w-80" key="Public · compact">
            <Header
              actions={args.actions}
              leading={
                <>
                  <MenuTrigger items={publicLinks} title="Menu" />
                  <Brand href="#" kind="mark" label="mydevstudio home" />
                </>
              }
              settings={appearance}
              viewport="compact"
            />
          </section>,
        ],
      ]}
      wide
    />
  ),
};
