import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ItemContent } from "../item-content/ItemContent";
import { type ItemCollectionEntry, ItemCollections } from "./ItemCollections";

const items: ItemCollectionEntry[] = [
  {
    content: (
      <ItemContent
        body="A concise description of the work, approach and outcome."
        period="2025 — present"
      />
    ),
    id: "design-systems",
    title: "Design systems",
  },
  {
    content: (
      <ItemContent
        body="A product team shipped a shared component library in one quarter."
        period="2024"
      />
    ),
    id: "case-study",
    title: "Case study",
  },
  {
    content: <ItemContent body="Editorial layouts for a fictional publication." period="2023" />,
    id: "editorial",
    title: "Editorial work",
  },
];

const meta = {
  args: { items, label: "Selected work", renderer: "cards" },
  component: ItemCollections,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Displays/Item Collections",
} satisfies Meta<typeof ItemCollections>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Renderers: Story = {
  render: () => (
    <div className="grid gap-(--spacing-xl)">
      {(["cards", "gallery", "masonry", "accordion", "steps", "timeline", "text"] as const).map(
        (renderer) => (
          <section className="grid gap-(--spacing-sm)" key={renderer}>
            <h3 className="text-sm font-medium text-muted-foreground">{renderer}</h3>
            <ItemCollections items={items} label={`${renderer} collection`} renderer={renderer} />
          </section>
        ),
      )}
    </div>
  ),
};

export const Tabs: Story = {
  args: { renderer: "tabs" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Case study" }));
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent(
      "shipped a shared component library",
    );
  },
};

export const Carousel: Story = { args: { renderer: "carousel" } };

export const Empty: Story = { args: { items: [] } };

const reviewCards: ItemCollectionEntry[] = [
  {
    content: (
      <ItemContent
        body="Interviews, discovery notes and a clear picture of the problem."
        period="Understand the people and context."
      />
    ),
    id: "research",
    title: "Research",
  },
  {
    content: (
      <ItemContent
        body="Prototypes, experiments and a validated visual direction."
        period="Explore and validate the direction."
      />
    ),
    id: "design",
    title: "Design",
  },
];

const reviewGallery: ItemCollectionEntry[] = reviewCards.map((item, index) => ({
  ...item,
  media: (
    // biome-ignore lint/performance/noImgElement: same-origin artwork shared by Storybook and Figma.
    <img alt="" src={index === 0 ? "/examples/atlas-interface.svg" : "/examples/orbit-brand.svg"} />
  ),
}));

export const MotionAndMedia: Story = {
  render: () => (
    <div className="grid max-w-3xl gap-lg">
      <ItemCollections animateIn items={reviewCards} label="Elevated cards" />
      <ItemCollections
        items={reviewGallery}
        label="Full-bleed media collection"
        renderer="gallery"
      />
    </div>
  ),
};

export const ReducedMotion: Story = {
  ...MotionAndMedia,
  globals: { mode: "dark", motion: "reduced" },
};
