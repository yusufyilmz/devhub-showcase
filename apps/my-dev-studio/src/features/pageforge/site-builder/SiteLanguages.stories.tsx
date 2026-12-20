import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SiteLanguages } from "./SiteLanguages";

const meta = {
  args: {
    action: async () => {},
    pages: [
      { id: "about", slug: "about", title: "About" },
      { id: "hakkinda", slug: "hakkinda", title: "Hakkında" },
    ],
    settings: {
      homePageId: null,
      navigation: [],
      schemaVersion: 1,
      theme: "system",
      title: "Olive Kitchen",
    },
    siteId: "olive",
  },
  component: SiteLanguages,
  id: "apps-my-dev-studio-views-pageforge-site-languages",
  title: "PageForge/Site/Languages",
} satisfies Meta<typeof SiteLanguages>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LinkTranslation: Story = {};
export const Turkish: Story = { args: { locale: "tr", saved: "1" } };
export const Empty: Story = { args: { pages: [] } };

const translations = [{ locale: "tr", pageId: "hakkinda", sourcePageId: "about" }] as const;
const publication = {
  active: "live",
  handle: "olive",
  livePages: [
    { changed: false, id: "about", path: "about", title: "About" },
    { changed: true, id: "hakkinda", path: "tr/about", title: "Hakkında" },
  ],
  liveTranslations: [...translations],
};
export const PublishedPair: Story = {
  args: { publication, settings: { ...meta.args.settings, translations: [...translations] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("EN · Published")).toBeVisible();
    await expect(canvas.getByText("TR · Draft changes")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Edit Hakkında" })).toHaveAttribute(
      "href",
      "/studio/sites/olive/pages/hakkinda",
    );
  },
};
export const PendingUnlink: Story = { args: { publication } };
export const ErrorState: Story = { args: { error: "unavailable" } };
