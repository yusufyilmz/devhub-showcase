import type { Meta, StoryObj } from "@storybook/react-vite";

import type { PageForgeDraft } from "@shared/types";

import { PageBuilder } from "./page-builder";

const pageId = "10000000-0000-4000-8000-000000000001";
const siteId = "10000000-0000-4000-8000-000000000002";

const sectionId = "10000000-0000-4000-8000-000000000003";
const initial: PageForgeDraft = {
  document: {
    layout: "cover",
    placements: [
      {
        id: "10000000-0000-4000-8000-000000000004",
        presentation: { surface: "plain", variant: "prose", width: "contained" },
        region: "main",
        sectionId,
        visible: true,
      },
    ],
    schemaVersion: 1,
    title: "Olive Kitchen",
  },
  revision: 1,
  sections: [
    {
      document: {
        body: "Seasonal dishes and small plates.",
        heading: "Tonight’s menu",
        kind: "text",
        schemaVersion: 1,
      },
      id: sectionId,
    },
  ],
  slug: "home",
};

const meta = {
  args: {
    initial,
    loadAction: async () => initial,
    pageId,
    pages: [{ id: pageId, title: "Home" }],
    saveAction: async () => ({ revision: 2 }),
    settings: {
      homePageId: pageId,
      navigation: [pageId],
      schemaVersion: 1,
      theme: "light",
      title: "Olive Kitchen",
    },
    siteId,
  },
  component: PageBuilder,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=552-17253",
    },
  },
  title: "Packages/Pageforge/Reference/Studio/Views/Page Builder",
} satisfies Meta<typeof PageBuilder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LayoutAndSections: Story = {};

export const PreviewDeviceAndAppearance: Story = {
  play: async ({ canvas, userEvent }) => {
    const phone = canvas.getByRole("button", { name: "Phone" });
    const dark = canvas.getByRole("button", { name: "Dark" });
    await userEvent.click(phone);
    await userEvent.click(dark);
    if (
      phone.getAttribute("aria-pressed") !== "true" ||
      dark.getAttribute("aria-pressed") !== "true"
    ) {
      throw new Error("Phone and Dark must both be selected in the preview toolbar.");
    }
    const page = canvas.getByRole("region", { name: "Page canvas" });
    if (page.querySelector('[data-mode="dark"]') === null) {
      throw new Error("The page canvas must use the selected dark appearance.");
    }
  },
};
