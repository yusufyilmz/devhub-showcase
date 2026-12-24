import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { Link } from "../../navigation/link";
import { SearchBar } from "../../navigation/search-bar";
import { PageHeader } from "./index";

const meta = {
  args: {
    actions: <Button variant="outline">Sign in</Button>,
    brand: (
      <Link className="font-semibold" href="/" variant="plain">
        Fieldnotes
      </Link>
    ),
    links: [
      { href: "/examples", label: "Examples" },
      { href: "/themes", label: "Themes" },
      { href: "/questions", label: "Questions" },
    ],
    menuLabel: "Open navigation",
    navigationLabel: "Main navigation",
  },
  component: PageHeader,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Layout/Header/Page Header",
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** At phone widths the navigation panel leaves room for the screen edge. */
export const PhoneNavigation: Story = {
  args: { search: <SearchBar aria-label="Search" placeholder="Search" /> },
  globals: { viewport: { value: "mobile2" } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open navigation" }));
    const panel = await within(canvasElement.ownerDocument.body).findByRole("dialog");
    await waitFor(async () => {
      await expect(panel).toHaveAttribute("data-align", "start");
      await expect(panel.getBoundingClientRect().left).toBeGreaterThanOrEqual(16);
    });
  },
};

/** A search field replaces the links, which stay in the menu at every width. */
export const WithSearch: Story = {
  args: {
    context: "studio",
    search: <SearchBar aria-label="Search Studio" placeholder="Design system" />,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const menu = canvas.getByRole("button", { name: "Open navigation" });
    await userEvent.click(menu);
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByRole("link", { name: "Themes" })).toHaveAttribute(
      "href",
      "/themes",
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(menu).toHaveFocus());
  },
};

/** The app names the current link, adds one link after the bar and groups the compact menu. */
export const GroupedMenu: Story = {
  args: {
    closeLabel: "Menüyü kapat",
    links: [
      { current: false, href: "#all", label: "Tümü" },
      { current: true, href: "#watches", label: "Saat" },
    ],
    menuGroups: [
      {
        links: [
          { current: false, href: "#all", label: "Tüm ilanlar" },
          { current: false, href: "#sell", label: "Satış yap" },
        ],
      },
      {
        label: "Kategoriler",
        links: [{ current: true, href: "#watches", label: "Kol saatleri" }],
      },
    ],
    menuLabel: "Menüyü aç",
    navigationEnd: (
      <Link className="text-sm font-semibold" href="#sell">
        Satış yap
      </Link>
    ),
    navigationLabel: "Ana gezinme",
    // Search keeps the menu button at every width, so the play function can open it.
    search: <SearchBar aria-label="İlan ara" placeholder="İlan ara" />,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const menu = canvas.getByRole("button", { name: "Menüyü aç" });
    await userEvent.click(menu);
    const page = within(canvasElement.ownerDocument.body);
    const categories = within(await page.findByRole("navigation", { name: "Kategoriler" }));
    const link = categories.getByRole("link", { name: "Kol saatleri" });
    await expect(link).toHaveAttribute("aria-current", "page");
    await waitFor(() => expect(page.getByRole("button", { name: "Menüyü kapat" })).toBeVisible());
    await userEvent.click(page.getByRole("button", { name: "Menüyü kapat" }));
    await waitFor(() => expect(page.queryByRole("dialog")).toBeNull());
  },
};

/** The same destinations in the bar on wide screens. */
export const HighlightedLink: Story = {
  args: { ...GroupedMenu.args, search: undefined },
};

/** Without destinations there is no menu button. */
export const BrandOnly: Story = { args: { links: [] } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{ BrandOnly, Default, default: meta, GroupedMenu, HighlightedLink, WithSearch }}
      wide
    />
  ),
};
