import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { editorialLayouts } from "../catalog/sections/editorial-layouts";
import { readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";
import { sectionLandmarks } from "./landmarks";

const paths = new Map<string, string>();
function sample(name: string, artwork: [label: string, path: string][] = []) {
  const assets = artwork.map(([label, path]) => {
    const id = crypto.randomUUID();
    paths.set(id, `${path}.svg`);
    return { bytes: 190, id, label, status: "approved" as const };
  });
  const entry = editorialLayouts(assets).find((item) => item.kind === name);
  if (!entry) throw new Error(`Missing ${name} example`);
  return readSection(serializeSection(entry.draft));
}

const meta = {
  args: {
    assetUrl: (id: string) => paths.get(id) ?? "",
    hrefForPage: () => undefined,
    section: sample("Pull quote essay"),
    width: "contained",
  },
  component: ComposedSection,
  id: "pageforge-editor-editorial-layouts",
  parameters: { layout: "fullscreen" },
  title: "PageForge/Preview/Editorial Layouts",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const PullQuote: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("blockquote")).toHaveTextContent(
      "Their workarounds often tell me where a redesign can help.",
    );
    await expect(canvas.getByRole("heading", { name: "Watch the workarounds" })).toBeVisible();
  },
};
export const SpecimenBoard: Story = {
  args: {
    section: sample("Specimen board", [
      ["What I’m reading", "/examples/signal-cover"],
      ["What I’m testing", "/examples/form-study"],
    ]),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "What I’m testing" })).toBeVisible();
    await expect(canvas.getByText("A pocket-sized field guide printed in two inks.")).toBeVisible();
  },
};
export const ProjectFacts: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText("Mapping tools", { selector: "dd" })).toHaveLength(2);
    await expect(canvas.getAllByText("Deliverable", { selector: "dt" })).toHaveLength(2);
  },
  render: (args) => (
    <div className="grid grid-cols-1 gap-xl">
      <ComposedSection {...args} landmarks={factLabels} section={row} />
      <ComposedSection {...args} landmarks={factLabels} section={stack} />
    </div>
  ),
};
const row = sample("Project facts row");
const stack = sample("Project facts stack");
const factLabels = sectionLandmarks([row, stack]);

export const FeaturedArticle: Story = {
  args: {
    section: sample("Featured article", [
      ["A study in window light", "/artwork/editorial/article-window"],
    ]),
  },
  play: async ({ canvas, userEvent }) => {
    const story = canvas.getByRole("link", { name: "Read the essay" });
    await userEvent.tab();
    await expect(story).toHaveFocus();
    await expect(story).toHaveAttribute(
      "href",
      "https://example.com/fieldnotes/small-things-big-feelings",
    );
  },
};
export const IssueIndex: Story = {
  args: {
    section: sample("Issue index", [
      ["Room by the sea", "/artwork/editorial/posts-sea"],
      ["A shared table", "/artwork/editorial/posts-table"],
      ["Window light", "/artwork/editorial/article-window"],
    ]),
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole("link")).toHaveLength(3);
    for (const name of [
      "Read A room by the sea.",
      "Read The long table.",
      "Read Paying attention.",
    ]) {
      await userEvent.tab();
      await expect(canvas.getByRole("link", { name })).toHaveFocus();
    }
  },
};
const collection = sample("Collection showcase", [
  ["Wool and steel chair", "/artwork/editorial/gallery-chair"],
  ["Enamel lamp", "/artwork/editorial/gallery-lamp"],
  ["Brass and glass moon", "/artwork/editorial/gallery-moon"],
  ["Wave vessel", "/artwork/editorial/gallery-vase"],
  ["Orbit tray", "/artwork/editorial/gallery-tray"],
  ["Stoneware cup", "/artwork/editorial/gallery-cup"],
]);
export const CollectionShowcase: Story = {
  args: { section: collection },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("img")).toHaveLength(6);
    await expect(canvas.getByText("Wool, steel")).toBeVisible();
    await expect(canvas.getByText("Studio cup")).toBeVisible();
  },
};
export const CollectionPhone: Story = {
  args: { section: collection },
  globals: { mode: "dark", motion: "reduced" },
  play: async ({ canvas }) => {
    const phone = canvas.getByTestId("phone");
    await phone.ownerDocument.fonts.ready;
    await waitFor(() => expect(phone.scrollWidth).toBeLessThanOrEqual(phone.clientWidth));
    const first = canvas.getByText("Ember chair").getBoundingClientRect();
    const next = canvas.getByText("Dome lamp").getBoundingClientRect();
    await expect(next.top).toBeGreaterThan(first.bottom);
    await expect(canvas.getByRole("img", { name: "Stoneware cup" })).toBeVisible();
  },
  render: (args) => (
    <div className="@container/placement mx-auto w-full max-w-[375px]" data-testid="phone">
      <ComposedSection {...args} />
    </div>
  ),
};
export const CollectionWithoutImages: Story = {
  args: { section: sample("Collection showcase") },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
    await expect(canvas.getByText("Glazed clay")).toBeVisible();
    await expect(canvas.getByText("Studio cup")).toBeVisible();
  },
};

function links(name: string, artwork: string, feature: string, lead: string): Story {
  return {
    args: {
      section: sample(name, [
        [feature, `/artwork/social-links/${artwork}-feature`],
        [name, `/artwork/social-links/${artwork}-portrait`],
      ]),
    },
    play: async ({ canvas, userEvent }) => {
      await expect(canvas.getAllByRole("link")).toHaveLength(5);
      await userEvent.tab();
      await expect(canvas.getByRole("link", { name: feature })).toHaveFocus();
      await userEvent.tab();
      const first = canvas.getByRole("link", { name: lead });
      await expect(first).toHaveFocus();
      await expect(first).toHaveAttribute("href", "https://example.com/links/1");
    },
  };
}
export const Business: Story = links(
  "Business links",
  "business",
  "Cardamom knots, rye with seeds",
  "Order for Saturday",
);
export const Creator: Story = links(
  "Creator links",
  "creator",
  "Read the preview",
  "Shop the zines",
);
export const Musician: Story = {
  ...links("Musician links", "musician", "Listen on your service", "Listen now"),
  globals: { mode: "dark" },
};
