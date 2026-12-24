import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { id } from "../__mocks__/fixtures";
import { createSectionCatalog } from "../catalog/sections/catalog";
import { ComposedSection } from "./ComposedSection";

const examples = createSectionCatalog([
  {
    bytes: 190,
    id: "10000000-0000-4000-8000-000000000002",
    label: "Atlas research interface",
    status: "approved",
  },
]);
function sample(name: string) {
  const section = examples.find((entry) => entry.kind === name)?.draft;
  if (!section) throw new Error("Missing example");
  return section;
}
const meta = {
  args: {
    assetUrl: () => "/examples/atlas-interface.svg",
    hrefForPage: () => undefined,
    section: sample("Service tabs"),
    width: "contained",
  },
  component: ComposedSection,
  title: "PageForge/Preview/Composed Section",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LegacyGroupLink: Story = {
  args: {
    section: {
      document: {
        content: [
          { children: [], id: id(2), kind: "group", layout: "stack" },
          { body: "Visit the orchard", id: id(3), kind: "text" },
        ],
        footer: {
          links: [{ destination: { nodeId: id(2), type: "node" }, id: id(4), label: "Details" }],
        },
        kind: "composition",
        schemaVersion: 2,
      },
      id: id(1),
    },
  },
  play: async ({ canvas, canvasElement }) => {
    const target = `#node-${id(2)}`;
    await expect(canvas.getByRole("link", { name: "Details" })).toHaveAttribute("href", target);
    await expect(canvasElement.querySelector(target)).toBeInTheDocument();
    await expect(canvas.getByText("Visit the orchard")).toBeVisible();
  },
};

export const ServiceTabs: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Design research" }));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() =>
      expect(canvas.getByRole("tab", { name: "Editorial design" })).toHaveAttribute(
        "aria-selected",
        "true",
      ),
    );
    await waitFor(() =>
      expect(
        canvas.getByText("Illustrated reports, guides, and publication systems."),
      ).toBeVisible(),
    );
  },
};
export const ServiceAccordion: Story = {
  args: { section: sample("Service accordion") },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Editorial design"));
    await waitFor(() =>
      expect(
        canvas.getByText("Illustrated reports, guides, and publication systems."),
      ).toBeVisible(),
    );
  },
};
export const ServiceCarousel: Story = {
  args: { section: sample("Service carousel") },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next slide" });
    await waitFor(() => expect(next).toBeEnabled());
    await userEvent.click(next);
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Previous slide" })).toBeEnabled(),
    );
  },
};
export const Pricing: Story = {
  args: { section: sample("Pricing") },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Cover illustration" })).toHaveAttribute(
      "href",
      "https://example.com/commissions/cover",
    );
    await waitFor(() => expect(canvas.getByText("Print and web files")).toBeVisible());
  },
};
export const ProductBento: Story = {
  args: { section: sample("Features · Product Bento") },
  play: async ({ canvas }) => {
    const image = canvas.getByRole("img", { name: "Atlas research interface" });
    await waitFor(() => expect(image).toBeVisible());
    await expect(image).toHaveStyle({ objectFit: "contain" });
    await expect(canvas.getByText("Filter reports")).toBeVisible();
  },
};
export const NarrowWalkthrough: Story = {
  args: { section: sample("Features · Walkthrough") },
  globals: { motion: "reduced", theme: "bloom" },
  play: async ({ canvas }) => {
    const frame = canvas.getByTestId("phone");
    await frame.ownerDocument.fonts.ready;
    await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth);
    await expect(canvas.getByText("Share a view")).toBeVisible();
  },
  render: (args) => (
    <div className="w-full max-w-[287px]" data-testid="phone">
      <ComposedSection {...args} />
    </div>
  ),
};

export const ServicePackages: Story = {
  args: { section: sample("Service packages") },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("from €600")).toBeVisible());
    await expect(canvas.getByText("Two leads on site")).toBeVisible();
  },
};

export const Courses: Story = {
  args: { section: sample("Courses by term") },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Hydrology for planners" })).toBeVisible();
    await expect(canvas.getByText("Autumn")).toBeVisible();
    await expect(canvas.getByText("BSc")).toBeVisible();
  },
};

export const FitnessSample: Story = {
  args: { section: sample("Fitness agenda") },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Sample day from a coach’s public program.")).toBeVisible();
    await expect(canvas.getByText("Quinoa bowl")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

const missingEntry = structuredClone(sample("Heading"));
const source = { collection: "journal", entry: "spring", kind: "post" } as const;
missingEntry.document.header = { title: "Duyurular" };
missingEntry.document.content = [
  {
    binding: { ...source, field: "summary" },
    id: "10000000-0000-4000-8000-000000000003",
    kind: "card",
    title: "Bahar menüsü",
    titleSource: { binding: { ...source, field: "title" } },
  },
];

export const MissingCollectionEntry: Story = {
  args: { collections: [], language: "tr", section: missingEntry },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Bahar menüsü")).toBeVisible();
    await expect(canvas.getByText("İçerik kullanılamıyor.")).toBeVisible();
  },
};

function narrowGroup(smallScreens: "stack" | "keep") {
  const section = structuredClone(sample("Heading"));
  section.id = crypto.randomUUID();
  section.document.header = { title: smallScreens === "keep" ? "Side by side" : "Stacked" };
  section.document.content = [
    {
      children: [
        { body: `East · ${smallScreens}`, id: crypto.randomUUID(), kind: "text" },
        { body: `West · ${smallScreens}`, id: crypto.randomUUID(), kind: "text" },
      ],
      id: crypto.randomUUID(),
      kind: "group",
      layout: "split",
      leftPercent: 45,
      smallScreens,
    },
  ];
  return section;
}

export const NarrowGroups: Story = {
  play: async ({ canvas }) => {
    const position = (name: string) => canvas.getByText(name).getBoundingClientRect();
    await expect(position("West · stack").top).toBeGreaterThan(position("East · stack").top);
    await expect(position("West · keep").left).toBeGreaterThan(position("East · keep").left);
    await expect(position("West · keep").top).toBe(position("East · keep").top);
  },
  render: (args) => (
    <div className="@container w-full max-w-sm">
      <ComposedSection {...args} section={narrowGroup("stack")} />
      <ComposedSection {...args} section={narrowGroup("keep")} />
    </div>
  ),
};
