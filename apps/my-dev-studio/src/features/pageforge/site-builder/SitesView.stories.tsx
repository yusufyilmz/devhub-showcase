import { screen, waitFor } from "@testing-library/react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { PageForgePageComposition } from "@internal/pageforge/preview";
import { SiteImages } from "@internal/pageforge/site-builder";
import { pageForgeStarters } from "@internal/pageforge/templates";
import { pageForgePageContentSchema } from "@internal/types";

import {
  newPagePath,
  newSitePath,
  pagePath,
  sitePath,
  sitesPath,
} from "@/features/pageforge/routes";

import { DesignBuilder } from "../page-builder/DesignBuilder";
import { SiteBuilder, SitesView } from "./SitesView";

const starter = pageForgeStarters.find(({ id }) => id === "restaurant-menu");
if (!starter) throw new Error("Missing restaurant starter");
const drafts = starter.pages;
const [home, menu] = drafts;
if (!home || !menu) throw new Error("Missing restaurant pages");
const site = {
  handle: "olive-kitchen",
  id: "10000000-0000-4000-8000-000000000001",
  settings: {
    homePageId: home.id,
    navigation: drafts.map(({ id }) => id),
    schemaVersion: 1 as const,
    theme: "system" as const,
    title: "Olive Kitchen",
  },
};
const storyId = "apps-my-dev-studio-views-pageforge-site-builder";
const previewBase = `./iframe.html?viewMode=story&id=${storyId}--`;
const pages = drafts.map(({ document, id, key }) => ({
  id,
  previewUrl: previewBase + (id === home.id ? "home-draft" : "menu-draft"),
  slug: key,
  title: document.title,
}));

// Use the matching story for Studio links without navigating to a real account.
const links = new Map([
  [sitesPath, "site-builder--create"],
  [sitePath(site.id), "site-builder--pages"],
  [pagePath(site.id, home.id), "site-builder--page-editor"],
  [pagePath(site.id, menu.id), "site-builder--menu-editor"],
  [`${pagePath(site.id, home.id)}?builder=original`, "page-builder--layout-and-sections"],
  [`${pagePath(site.id, menu.id)}?builder=original`, "page-builder--layout-and-sections"],
  [newPagePath(site.id), "create-page-form--existing-site"],
  [newSitePath, "create-page-form--first-page"],
  [`${sitesPath}/templates`, "starter-gallery--browse"],
]);
const action = async () => {};
const meta = {
  args: {
    addTemplate: action,
    archived: [],
    claimHandle: action,
    images: (
      <SiteImages
        assets={[]}
        assetsUrl={`/api/studio/sites/${site.id}/assets`}
        setApproval={action}
      />
    ),
    manage: action,
    pages: [],
    restore: action,
    save: action,
    site,
    usage: null,
  },
  component: SiteBuilder,
  decorators: [
    (Story) => (
      <div
        onClickCapture={(event) => {
          if (!(event.target instanceof Element)) return;
          const href = event.target.closest("a")?.getAttribute("href");
          if (!href) return;
          const destination = links.get(href);
          if (!destination) return;
          event.preventDefault();
          window.open(
            `./?path=/story/apps-my-dev-studio-views-pageforge-${destination}`,
            "_parent",
          );
        }}
      >
        <Story />
      </div>
    ),
  ],
  id: "apps-my-dev-studio-views-pageforge-site-builder",
  parameters: {
    controls: { disable: true },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=545-16994",
    },
    layout: "fullscreen",
  },
  title: "PageForge/Live builders",
} satisfies Meta<typeof SiteBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Create: Story = {
  name: "Choose or create a site",
  render: () => <SitesView createSite={action} sites={[site]} usage={null} />,
};
export const SiteStates: Story = {
  play: async ({ canvas }) => {
    await canvas.findByText(/Published · .olive-kitchen/);
    await canvas.findByText(/Private draft · .olive-two/);
  },
  render: () => (
    <SitesView
      createSite={action}
      sites={[
        { ...site, published: true },
        { ...site, handle: "olive-two", id: "other", published: false },
      ]}
      usage={null}
    />
  ),
};
export const NoSites: Story = {
  render: () => <SitesView createSite={action} sites={[]} usage={null} />,
};
export const EmptySite: Story = { name: "Site Builder · Empty site" };
function draft(index: number) {
  const page = drafts[index];
  if (!page) throw new Error("Missing restaurant page");
  return (
    <PageForgePageComposition
      content={pageForgePageContentSchema.parse({
        document: page.document,
        sections: page.sections,
      })}
      embedded
      hrefForPage={() => undefined}
      mediaPlaceholders
      navigationLabels={Object.fromEntries(drafts.map(({ id, document }) => [id, document.title]))}
      pageId={page.id}
      settings={site.settings}
    />
  );
}

function editor(page: (typeof drafts)[number]) {
  const { document, sections, id, key } = page;
  return (
    <DesignBuilder
      assets={[]}
      initial={{
        ...pageForgePageContentSchema.parse({ document, sections }),
        revision: 1,
        slug: key,
      }}
      pageId={id}
      pages={pages}
      save={async (_base, revision) => ({ revision: revision + 1 })}
      settings={site.settings}
      siteId={site.id}
      snapshot={null}
    />
  );
}
export const Pages: Story = {
  args: { pages },
  name: "01 Site Builder",
  play: async ({ canvas, userEvent }) => {
    const card = canvas.getByTitle("Saved draft of Home");
    const width = card.getBoundingClientRect().width;
    await userEvent.click(canvas.getByRole("button", { name: "Settings" }));
    const title = await canvas.findByRole("textbox", { name: "Site name" });
    const form = title.closest("form");
    if (!form) throw new Error("Missing site settings");
    const homepage = canvas.getByRole("combobox", { name: /Homepage/ });
    await userEvent.click(homepage);
    await userEvent.click(await screen.findByRole("option", { name: "Menu" }));
    await waitFor(() => {
      if (new FormData(form).get("homePageId") !== menu.id)
        throw new Error("Homepage was not updated");
    });
    await canvas.findByRole("textbox", { name: "Site name" });
    await canvas.findByRole("button", { name: "Mode: dark" });
    await canvas.findByRole("switch", { name: "Show Menu in navigation" });
    if (width !== card.getBoundingClientRect().width)
      throw new Error("Opening settings resized a page preview");
    await userEvent.click(canvas.getByRole("button", { name: "Page options for Menu" }));
    await canvas.findByRole("complementary", { name: "Page options" });
    await canvas.findByRole("button", { name: "Menu", pressed: true });
    await userEvent.click(canvas.getByRole("button", { name: "Font" }));
    await userEvent.click(canvas.getByRole("button", { name: "Font: Editorial Serif" }));
    for (const frame of canvas.getAllByTitle(/Saved draft of/)) {
      if (JSON.parse(frame.getAttribute("data-site-appearance") ?? "{}").font !== "serif")
        throw new Error("Missing site font preview");
    }
    await userEvent.click(canvas.getByRole("button", { name: "Reset site theme" }));
    await userEvent.keyboard("{Escape}");
  },
};
export const PageEditor: Story = {
  name: "02 Page Builder",
  play: async ({ canvas, userEvent }) => {
    const preview = canvas.getByRole("region", { name: "Page canvas" });
    const width = preview.getBoundingClientRect().width;
    const design = canvas.getByRole("button", { name: "Theme" });
    if (canvas.queryByRole("heading", { name: "Page layout" }))
      throw new Error("Open with the canvas unobstructed");
    for (const name of [
      "Theme",
      "Color",
      "Font",
      "Spacing",
      "Surface",
      "Motion",
      "Effects",
      "Layout",
    ]) {
      await userEvent.click(canvas.getByRole("button", { expanded: false, name }));
      await canvas.findByRole("complementary", { name: `Page ${name}` });
    }
    await userEvent.click(design);
    await canvas.findByRole("button", { name: "Mode: dark" });
    await userEvent.click(canvas.getByRole("button", { name: "Color", pressed: false }));
    await canvas.findByRole("group", { name: "Brand palette" });
    await userEvent.click(canvas.getByRole("button", { name: "Settings" }));
    await canvas.findByRole("group", { name: "Page spacing" });
    await userEvent.click(canvas.getByRole("button", { name: "Design" }));
    await canvas.findByRole("button", { name: "Close page theme" });
    if (preview.getBoundingClientRect().width !== width)
      throw new Error("The drawer resized the canvas");
    await userEvent.keyboard("{Escape}");
    if (design.getAttribute("aria-expanded") !== "false")
      throw new Error("Escape must collapse the drawer");
  },
  render: () => editor(home),
};
export const ThemeInheritance: Story = {
  name: "Page and section theme overrides",
  play: async ({ canvas, userEvent }) => {
    const click = async (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Font");
    const reset = () => canvas.getByRole("button", { name: "Reset Font to inherited value" });
    if (!reset().hasAttribute("disabled"))
      throw new Error("Inherited font must start with reset disabled");
    await click("Font: Editorial Serif");
    await click("Weight: Semibold");
    await userEvent.click(reset());
    await canvas.findByRole("button", { name: "Weight: Semibold", pressed: true });
    await click("Font: Editorial Serif");
    await click("Outline");
    await click("Edit Opening hours");
    await click("Font");
    await canvas.findByRole("button", { name: "Font: Editorial Serif", pressed: true });
    if (!reset().hasAttribute("disabled"))
      throw new Error("Page choices should be inherited by sections");
    await click("Font: Monospace");
    await userEvent.click(reset());
    await canvas.findByRole("button", { name: "Font: Editorial Serif", pressed: true });
    if (!canvas.getAllByText("From page").length) throw new Error("Missing page source");
  },
  render: () => editor(home),
};
export const SectionEditor: Story = {
  name: "03 Section Builder",
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Outline" }));
    await userEvent.click(canvas.getByRole("button", { name: "Edit Opening hours" }));
    await canvas.findByRole("heading", { name: "Section design · Home" });
    await canvas.findByRole("button", { name: "Done" });
    await userEvent.click(canvas.getByRole("button", { name: "Theme" }));
    await canvas.findByRole("button", { name: "Mode: dark" });
    await userEvent.click(canvas.getByRole("button", { name: "Content" }));
    await canvas.findByRole("textbox", { name: "Heading" });
    await userEvent.click(canvas.getByRole("heading", { name: "Olive & Ember" }));
    await canvas.findByDisplayValue("Olive & Ember");
    await userEvent.click(canvas.getByRole("heading", { name: "Opening hours" }));
    await canvas.findByDisplayValue("Opening hours");
    const title = canvas.getByRole("textbox", { name: "Heading" });
    await userEvent.type(title, " today");
    await userEvent.click(canvas.getByRole("button", { name: "Catalog" }));
    await userEvent.click(canvas.getByRole("button", { name: "FAQ" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add FAQ below" }));
    await canvas.findByDisplayValue("Before your visit");
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await userEvent.click(canvas.getByRole("heading", { name: "Opening hours today" }));
    await userEvent.click(canvas.getByRole("button", { name: "Done" }));
    const above = canvas.getAllByRole("button", { name: "Add row above" })[0];
    if (!above) throw new Error("Missing row actions");
    above.focus();
    await userEvent.click(above);
    await userEvent.click(canvas.getByRole("button", { name: "Add services" }));
    await userEvent.click(canvas.getByText("Private dining"));
    await canvas.findByDisplayValue("Private dining");
    await userEvent.keyboard("{Escape}");
    await canvas.findByTitle("Resize block columns");
  },
  render: () => editor(home),
};
export const ColumnLayout: Story = {
  name: "Page Builder · Column layout",
  play: async ({ canvas, userEvent }) => {
    const right = canvas.getAllByRole("button", { name: "Add column right" })[0];
    if (!right) throw new Error("Missing column actions");
    right.focus();
    await userEvent.click(right);
    const click = async (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Catalog");
    await click("Services");
    await click("Add Services section");
    await click("Done");
    const border = await canvas.findByRole("separator", { name: "Resize page columns" });
    await click("Outline");
    const options = canvas.getAllByText("Row options")[0];
    if (!options) throw new Error("Missing row options");
    await userEvent.click(options);
    const slider = await canvas.findByRole("slider", { name: "Left column width" });
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    if (border.getAttribute("aria-valuenow") !== "51")
      throw new Error("The column slider and preview disagree");
  },
  render: () => editor(home),
};
export const MenuEditor: Story = { name: "Page Builder · Menu", render: () => editor(menu) };
export const HomeDraft: Story = { name: "Preview · Home", render: () => draft(0) };
export const MenuDraft: Story = { name: "Preview · Menu", render: () => draft(1) };
