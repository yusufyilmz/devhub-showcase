import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";
import { expect, waitFor } from "storybook/test";

import { exampleFooter, turkishLayout } from "../../__mocks__/layout.fixtures";
import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { ToastProvider, useToast } from "../../feedback/toast";
import { Brand } from "../../navigation/brand";
import { LanguageSelector } from "../../navigation/language-selector";
import { UserMenuTrigger } from "../../navigation/profile-menu";
import { SearchBar } from "../../navigation/search-bar";
import { SkipLink } from "../../navigation/skip-link/SkipLink";
import { ThemeSettingsToggle } from "../../theme/controls";
import { appearanceOptions } from "../../theme/variables";
import { PageFooter } from "../footer";
import { PageHeader } from "../header/PageHeader";
import { PageLayout } from "./PageLayout";

const sections = [
  { id: "page-layout-work", title: "Work" },
  { id: "page-layout-contact", title: "Contact" },
];

function SaveButton() {
  const { showSuccess } = useToast();
  return (
    <Button onClick={() => showSuccess("Changes saved")} type="button" variant="outline">
      Save
    </Button>
  );
}

const content = (
  <div className="mx-auto grid max-w-[1200px] gap-lg px-md py-2xl">
    <h1 className="text-3xl font-semibold">Website examples</h1>
    {sections.map(({ id, title }) => (
      <section className="min-h-48" id={id} key={id}>
        <h2 className="text-xl font-semibold">{title}</h2>
      </section>
    ))}
  </div>
);

const heading = (title: string) => (
  <div className="mx-auto max-w-[1200px] px-lg py-2xl">
    <h1 className="text-3xl font-semibold">{title}</h1>
  </div>
);

const languages = [
  { code: "EN", label: "English", value: "en" },
  { code: "TR", label: "Türkçe", value: "tr" },
];

const language = (value: "en" | "tr", compact?: boolean) => (
  <LanguageSelector
    options={languages}
    presentation={compact ? "compact" : undefined}
    value={value}
  />
);

const brand = <Brand aria-label="MyStudio" className="max-[560px]:[&>span]:hidden" href="/" />;

function platformHeader({
  locale = "en",
  links = ["Examples", "Themes", "Questions"],
  navigation = "Main navigation",
  action = "Sign in",
} = {}) {
  return (
    <PageHeader
      actions={
        <Button href="/login" size="lg" variant="outline">
          {action}
          <ArrowUpRight aria-hidden="true" size={14} />
        </Button>
      }
      brand={brand}
      closeLabel="Close menu"
      context="public"
      links={links.map((label) => ({ href: `#${label}`, label }))}
      menuLabel="Open navigation"
      navigationLabel={navigation}
      settings={
        <>
          <div className="hidden md:block">{language(locale === "tr" ? "tr" : "en", true)}</div>
          <ThemeSettingsToggle />
        </>
      }
    />
  );
}

const studioHeader = (search?: React.ReactNode) => (
  <PageHeader
    actions={<UserMenuTrigger initials="AR" name="Alex Rivera" subtitle="Pro plan" />}
    brand={brand}
    closeLabel="Close menu"
    context="studio"
    links={[
      { href: "/studio", label: "Workspace" },
      { href: "/studio/sites", label: "Sites" },
      { href: "/#questions", label: "Help" },
    ]}
    menuLabel="Studio navigation"
    navigationLabel="Studio navigation"
    search={search}
    settings={<ThemeSettingsToggle />}
  />
);

const footer = (accountHref: string) => (
  <PageFooter footerGroups={exampleFooter(accountHref)} variant="platform" />
);

const meta = {
  args: {
    children: content,
    embed: true,
    footer: footer("/login"),
    header: platformHeader(),
  },
  // Left unset, each of these follows the Storybook toolbar.
  argTypes: {
    appearance: { control: "object" },
    brand: { control: "select", options: appearanceOptions.brand },
    mode: { control: "inline-radio", options: ["light", "dark"] },
    theme: { control: "select", options: appearanceOptions.theme },
  },
  component: PageLayout,
  // The layout shows notifications, so it always sits inside their provider.
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI/Layout/Page Shell/Page Layout",
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("main")).toHaveAttribute("id", "page-content");
    await expect(canvas.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#page-content",
    );
  },
};

export const SignedIn: Story = {
  args: { footer: footer("/avery/edit"), header: platformHeader({ action: "My studio" }) },
};

export const Turkish: Story = {
  args: {
    children: heading("Web sitesi örnekleri"),
    footer: (
      <PageFooter
        footerGroups={turkishLayout.footerGroups}
        footerLabels={turkishLayout.footerLabels}
        homeHref={turkishLayout.homeHref}
        language={language("tr")}
        variant="platform"
      />
    ),
    header: platformHeader({
      action: "Giriş yap",
      links: ["Örnekler", "Temalar", "Sorular"],
      locale: "tr",
      navigation: "Ana menü",
    }),
    lang: "tr",
    skipLabel: "İçeriğe geç",
  },
};

export const Studio: Story = {
  args: { children: heading("Your sites"), footer: footer("/studio"), header: studioHeader() },
};

export const StudioEditor: Story = {
  args: { children: heading("Edit your portfolio"), footer: undefined, header: studioHeader() },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("contentinfo")).toBeNull();
  },
};

export const StudioSearch: Story = {
  args: {
    children: heading("Your sites"),
    footer: footer("/studio"),
    header: studioHeader(<SearchBar aria-label="Search Studio" placeholder="Design system" />),
  },
};

export const Bare: Story = {
  args: { children: heading("Projects"), footer: undefined, header: undefined },
};

export const Dark: Story = { args: { mode: "dark" } };

export const Themed: Story = {
  args: {
    appearance: { font: "serif", radius: "pill", spacing: "spacious" },
    brand: "cyan",
    theme: "ink",
  },
  play: async ({ canvas }) => {
    const frame = canvas.getByRole("main").closest("[data-theme]");
    await expect(frame).toHaveAttribute("data-theme", "ink");
    await expect(frame).toHaveAttribute("data-brand", "cyan");
    await expect(frame).toHaveAttribute("data-font", "serif");
    await expect(getComputedStyle(canvas.getByRole("heading", { level: 1 })).fontFamily).toMatch(
      /(?<!sans-)serif/i,
    );
  },
};

export const WithEffects: Story = {
  args: {
    background: { dots: "fine", effect: "orbit", overlay: "primary" },
    navigator: { items: sections, label: "On this page" },
    scroll: { progress: true, toTop: true },
    surface: { lighting: "ambient" },
  },
};

export const Notification: Story = {
  args: { children: <SaveButton /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByText("Changes saved")).toBeVisible());
  },
};

export const AllVariants: StoryObj = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{
        Bare,
        Dark,
        default: meta,
        SignedIn,
        Studio,
        StudioEditor,
        StudioSearch,
        Themed,
        Turkish,
        WithEffects: {
          ...WithEffects,
          // Keeps the fixed backdrop and controls inside this gallery cell.
          decorators: [
            (Story: React.ComponentType) => (
              <div className="translate-z-0">
                <Story />
              </div>
            ),
          ],
        },
      }}
      wide
    />
  ),
};

const ownSkipPage = (
  <div>
    <SkipLink href="#own-content">Skip to the portfolio</SkipLink>
    <div id="own-content" tabIndex={-1}>
      {heading("Published portfolio")}
    </div>
  </div>
);

/** A page that brings its own skip link, such as a published site, hides the layout's. */
export const PageWithItsOwnSkipLink: Story = {
  args: { children: ownSkipPage },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link", { name: "Skip to content" })).toBeNull();
    await expect(canvas.getByRole("link", { name: "Skip to the portfolio" })).toBeInTheDocument();
  },
};

/** A workspace that only previews such a page marks itself and keeps the layout's link. */
export const WorkspaceWithAPreview: Story = {
  args: { children: <div data-keep-skip-link>{ownSkipPage}</div> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Skip to content" })).toBeInTheDocument();
  },
};
