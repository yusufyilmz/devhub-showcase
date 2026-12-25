import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { exampleFooter, turkishLayout } from "../../__mocks__/layout.fixtures";
import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { Link } from "../../navigation/link";
import { PageFooter } from "./index";

const meta = {
  args: {
    brand: (
      <Link className="font-semibold" href="/" variant="plain">
        Fieldnotes
      </Link>
    ),
    copyright: "© 2026 Fieldnotes",
    description: "Notes and photos from places worth a second visit.",
    groups: exampleFooter("/login"),
  },
  component: PageFooter,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Layout/Footer/Page Footer",
} satisfies Meta<typeof PageFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithAction: Story = {
  args: { action: <Link href="/new">Write a note</Link> },
};
/** Host settings replace the theme mode and language controls. */
export const CustomSettings: Story = {
  args: { settings: <Button variant="outline">Appearance</Button> },
};
export const Turkish: Story = {
  args: {
    description: "Yeniden görmeye değer yerlerden notlar ve fotoğraflar.",
    groups: turkishLayout.footerGroups,
    navigationLabel: turkishLayout.footerLabels.navigation,
    themeLabels: { dark: "Koyu", group: "Tema", light: "Açık", system: "Sistem" },
  },
};

export const Platform: Story = {
  args: {
    brand: null,
    copyright: undefined,
    createHref: "/studio/sites/new",
    description: undefined,
    footerGroups: exampleFooter("/login"),
    groups: undefined,
    homeHref: "/",
    variant: "platform",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "mystudio." })).toHaveAttribute("href", "/");
    await expect(canvas.getByRole("link", { name: "Create your website" })).toHaveAttribute(
      "href",
      "/studio/sites/new",
    );
    await expect(canvas.getByRole("contentinfo")).toHaveClass("bg-card");
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{ CustomSettings, Default, default: meta, Platform, Turkish, WithAction }}
      wide
    />
  ),
};
