import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { LanguageSelector } from "../../navigation/language-selector";
import { exampleFooter, turkishLayout } from "../../story-helpers/layout";
import { StoryGallery } from "../../story-helpers/StoryGallery";
import { PlatformFooter, PlatformHeader, PlatformLayout } from "./index";

const languages = [
  { code: "EN", label: "English", value: "en" },
  { code: "TR", label: "Türkçe", value: "tr" },
];
const meta = {
  args: {
    action: { href: "/login", signedIn: false },
    children: (
      <div className="mx-auto max-w-[1200px] px-md py-2xl">
        <h1 className="text-3xl font-semibold">Website examples</h1>
      </div>
    ),
    footerGroups: exampleFooter("/login"),
    footerLanguage: <LanguageSelector options={languages} value="en" />,
    headerLanguage: <LanguageSelector options={languages} presentation="compact" value="en" />,
    links: [
      { href: "#examples", label: "Examples" },
      { href: "#start", label: "Start" },
      { href: "#features", label: "Studio" },
      { href: "#themes", label: "Themes" },
      { href: "#section-library", label: "Sections" },
      { href: "#questions", label: "Questions" },
    ],
  },
  component: PlatformLayout,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Platform/Layout/Platform Layout",
} satisfies Meta<typeof PlatformLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visitor: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Appearance controls" });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(button);
  },
};
export const SignedIn: Story = {
  args: {
    action: { href: "/avery/edit", signedIn: true },
    createHref: "/studio/sites/new",
    footerGroups: exampleFooter("/avery/edit"),
  },
};
export const Turkish: Story = {
  args: {
    children: <h1 className="p-xl text-3xl">Web sitesi örnekleri</h1>,
    footerLanguage: <LanguageSelector options={languages} value="tr" />,
    headerLanguage: <LanguageSelector options={languages} presentation="compact" value="tr" />,
    ...turkishLayout,
    labels: {
      menu: "Menüyü aç",
      myStudio: "Stüdyom",
      navigation: "Ana menü",
      signIn: "Giriş yap",
      skip: "İçeriğe geç",
      switchToDark: "Koyu temaya geç",
      switchToLight: "Açık temaya geç",
    },
    links: [
      { href: "#examples", label: "Örnekler" },
      { href: "#start", label: "Başla" },
      { href: "#features", label: "Stüdyo" },
      { href: "#themes", label: "Temalar" },
      { href: "#section-library", label: "Bölümler" },
      { href: "#questions", label: "Sorular" },
    ],
  },
};
export const Header: Story = {
  render: (args) => (
    <PlatformHeader action={args.action} headerLanguage={args.headerLanguage} links={args.links} />
  ),
};
export const Footer: Story = {
  render: (args) => (
    <PlatformFooter footerGroups={args.footerGroups} footerLanguage={args.footerLanguage} />
  ),
};

export const CustomRoutes: Story = {
  args: {
    action: { href: "/account/login", signedIn: false },
    children: <h1 className="p-xl text-3xl">Auction house</h1>,
    footerGroups: [{ links: [{ href: "/help/bidding", label: "How to bid" }], title: "Support" }],
    homeHref: "/auctions",
    links: [
      { href: "/auctions/live", label: "Live auctions" },
      { href: "/auctions/upcoming", label: "Upcoming auctions" },
    ],
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByRole("link", { name: "How to bid" })).toHaveAttribute(
      "href",
      "/help/bidding",
    );
    await expect(canvas.getByRole("link", { name: "Sign in" })).toHaveAttribute(
      "href",
      "/account/login",
    );
    const menu = canvas.queryByRole("button", { name: "Open navigation" });
    if (menu) await userEvent.click(menu);
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByRole("link", { name: "Live auctions" })).toHaveAttribute(
      "href",
      "/auctions/live",
    );
    if (menu) {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(menu).toHaveFocus());
    }
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{ CustomRoutes, default: meta, Footer, Header, SignedIn, Turkish, Visitor }}
      wide
    />
  ),
};
