import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { searchLayouts } from "../catalog/sections/search-layouts";
import { ComposedSection } from "./ComposedSection";

function sample(kind: string, gap?: 8 | 16 | 24 | 32) {
  const section = searchLayouts([]).find((item) => item.kind === kind)?.draft;
  if (!section) throw new Error(`Missing ${kind}`);
  const group = section.document.content[0];
  if (group?.kind === "group" && gap) group.gap = gap;
  return section;
}
const meta = {
  args: {
    assetUrl: () => "",
    hrefForPage: () => undefined,
    section: sample("Filtered index"),
    width: "contained",
  },
  component: ComposedSection,
  id: "pageforge-editor-search-collection",
  title: "PageForge/Preview/Search Collection",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FilteredIndex: Story = {
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole("button", { name: "All" });
    await expect(all).toHaveAttribute("aria-pressed", "true");
    all.focus();
    await userEvent.tab();
    await userEvent.tab();
    const places = canvas.getByRole("button", { name: "Places" });
    await expect(places).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(places).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
    await expect(canvas.getByText("A room by the sea.")).toBeVisible();
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
  },
};

export const FilteredShopGrid: Story = {
  args: { section: sample("Filtered shop grid") },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    const field = canvas.getByRole("searchbox");
    await userEvent.type(field, "SUNNY");
    await expect(canvas.getByRole("status")).toHaveTextContent("No matching results");
    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }));
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue("");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await userEvent.click(canvas.getByRole("button", { name: "Light" }));
    await expect(canvas.getByText("Sunny lamp")).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
  },
};

export const ShowroomSpacing: Story = {
  args: { section: sample("Filtered shop grid", 32) },
  play: async ({ canvas, userEvent }) => {
    const products = canvas.getByRole("list");
    await expect(products.style.gap).toBe("var(--spacing-xl)");
    await userEvent.click(canvas.getByRole("button", { name: "Table" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await expect(products.style.gap).toBe("var(--spacing-xl)");
  },
};

export const SearchHero: Story = {
  args: { section: sample("Search hero") },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.queryByRole("list")).toBeNull();
    const field = canvas.getByRole("combobox", { name: "Category" });
    await userEvent.click(field);
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", { name: "To rent" }),
    );
    await waitFor(() => expect(field).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await expect(canvas.getByRole("searchbox")).toHaveFocus();
    await expect(canvas.getByText("Brick block flat, Old Town")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }));
    await userEvent.type(canvas.getByRole("searchbox"), "3 bed Uplands{Enter}");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
    await expect(canvas.getByText("Garden house, Uplands")).toBeVisible();
  },
};

export const SearchableListings: Story = {
  args: { section: sample("Searchable listings") },
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox");
    await userEvent.type(search, "For sale");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await userEvent.type(search, " 2014");
    await expect(canvas.getByText("Low house on the water")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Results · 1");
  },
};

export const PublicRoleCards: Story = {
  args: { section: sample("Public role cards") },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=4217-16230",
    },
    layout: "fullscreen",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/English and Turkish editorial work/)).toBeVisible();
    await expect(canvas.getByRole("button", { name: "View sample posting" })).toBeDisabled();
    await expect(canvas.queryByRole("link")).toBeNull();
    const closed = canvas.getByRole("button", { name: "Closed" });
    closed.focus();
    await userEvent.keyboard("{Enter}");
    await expect(closed).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(1);
    await expect(canvas.getByText(/Applications are closed/)).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "View sample posting" })).toBeNull();
    await expect(canvas.queryByRole("link")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "All" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
  },
};

export const PublicRoleIndex: Story = {
  args: { section: sample("Public role index") },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=4217-16623",
    },
    layout: "fullscreen",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByText(/editorial work|systems and documentation/)).toBeNull();
    await expect(canvas.getByText(/Applications are closed/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open roles" }));
    await expect(canvas.getByText("Content designer")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "View sample posting" })).toBeDisabled();
    await expect(canvas.queryByText("Design systems engineer")).toBeNull();
    await userEvent.type(canvas.getByRole("searchbox"), "Hybrid");
    await expect(canvas.getByRole("status")).toHaveTextContent("No matching results");
    await userEvent.click(canvas.getByRole("button", { name: "Clear filters" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
  },
};

function example(mode: "long" | "empty") {
  const section = sample("Filtered index");
  const group = section.document.content[0];
  if (group?.kind !== "group") throw new Error("Missing cards");
  const first = group.children[0];
  if (first?.kind !== "card") throw new Error("Missing article");
  if (mode === "empty") group.children = [];
  else {
    first.title = "Şehrin sessiz sokakları";
    first.description = "İstanbul".repeat(12);
  }
  return section;
}
export const TurkishPhone: Story = {
  args: { language: "tr-TR", section: example("long") },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[20rem]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox", { name: /Ara/ }), "istanbul");
    await expect(canvas.getByRole("status")).toHaveTextContent("Sonuçlar · 1");
    await expect(canvas.getByText("Şehrin sessiz sokakları")).toBeVisible();
    const group = canvasElement.querySelector('[data-renderer="filtered-index"]');
    if (!group) throw new Error("Missing search controls");
    await expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
  },
};
export const NoRecords: Story = {
  args: { section: example("empty") },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("No matching results");
    await expect(canvas.queryByRole("searchbox")).toBeNull();
  },
};
