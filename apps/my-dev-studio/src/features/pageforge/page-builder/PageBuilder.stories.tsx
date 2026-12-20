import type { Meta, StoryObj } from "@storybook/react-vite";

import type { PageForgeDraft } from "@internal/types";

import { DesignBuilder } from "./DesignBuilder";
import { PageBuilder } from "./PageBuilder";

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
  id: "apps-my-dev-studio-views-pageforge-page-builder",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=552-17253",
    },
  },
  title: "PageForge/Original/Page Builder",
} satisfies Meta<typeof PageBuilder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LayoutAndSections: Story = { name: "Original editor · Layout and sections" };

export const PreviewDeviceAndAppearance: Story = {
  name: "Original editor · Phone preview",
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

export const ConnectedDesign: Story = {
  name: "Current editor · Add and save services",
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Phone" }));
    await userEvent.click(canvas.getByRole("button", { name: "Desktop" }));
    const pressAction = async (name: string, index = 0) => {
      const action = canvas.getAllByRole("button", { name })[index];
      if (!action) throw new Error(`Missing ${name}`);
      action.focus();
      await userEvent.click(action);
    };
    await pressAction("Hide section");
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await pressAction("Delete section");
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await pressAction("Add column right");
    await pressAction("Catalog");
    await pressAction("Services");
    await pressAction("Add Services section");
    const heading = canvas.getByRole("textbox", { name: "Heading" });
    await userEvent.clear(heading);
    await userEvent.type(heading, "Our services");
    await userEvent.keyboard("{Escape}");
    await pressAction("Add column right");
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
    await userEvent.keyboard("{Escape}");
    await pressAction("Hide block", 1);
    await userEvent.click(canvas.getByRole("button", { name: "Outline" }));
    await userEvent.click(canvas.getByRole("button", { name: /card \(hidden\)/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Show block" }));
    await userEvent.keyboard("{Escape}");
    await pressAction("Delete block", 1);
    if (canvas.queryByText("New card")) throw new Error("Deleted card remains on the canvas");
    await userEvent.click(canvas.getByRole("button", { name: "Add" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
    await canvas.findByRole("textbox", { name: "Title" });
    await userEvent.click(canvas.getByRole("button", { name: "Outline" }));
    await canvas.findByRole("button", { name: /· card$/ });
    await pressAction("Catalog");
    await userEvent.type(canvas.getByLabelText("Find a section"), "profi");
    await pressAction("Profile");
    await pressAction("Add Profile blocks");
    await canvas.findByDisplayValue("Mira Sato");
    await userEvent.click(canvas.getByRole("button", { name: "Done" }));
    await canvas.findByTitle("Resize page columns");
    await userEvent.click(canvas.getByRole("button", { name: "Save design" }));
    await canvas.findByRole("link", { name: "Review & publish" });
  },
  render: ({ pageId, siteId, settings, pages, initial }) => (
    <DesignBuilder
      assets={[]}
      initial={initial}
      pageId={pageId}
      pages={pages}
      save={async (_base, revision) => ({ revision: revision + 1 })}
      settings={settings}
      siteId={siteId}
      snapshot={null}
    />
  ),
};
