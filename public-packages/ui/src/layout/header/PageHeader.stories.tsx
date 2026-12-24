import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { SearchBar } from "../../navigation/search-bar";
import { PageHeader } from "./index";

const meta = {
  args: {
    actions: <Button variant="outline">Sign in</Button>,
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

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ Default, default: meta, WithSearch }} wide />,
};
