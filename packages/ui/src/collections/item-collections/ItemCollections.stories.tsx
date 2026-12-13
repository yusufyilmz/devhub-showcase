import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { Media } from "../../displays/media";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import type { ItemCollectionEntry } from "./ItemCollections";
import { ItemCollections } from "./ItemCollections";
import { ItemContent } from "./ItemContent";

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

const itemCollectionsStory = {
  args: { items, label: "Selected work", renderer: "cards" },
} satisfies Meta<typeof ItemCollections>;

const meta = {
  component: ItemCollections,
  parameters: { layout: "padded" },
  subcomponents: { ItemContent },
  tags: ["autodocs"],
  title: "UI/Collections/Item Collections",
} satisfies Meta<typeof ItemCollections>;

export default meta;

type ItemCollectionsStory = StoryObj<
  typeof itemCollectionsStory & { component: typeof ItemCollections }
>;

export const Default: ItemCollectionsStory = {
  ...itemCollectionsStory,
};

export const Renderers: ItemCollectionsStory = {
  ...itemCollectionsStory,
  render: () => (
    <div className="grid gap-xl">
      {(["cards", "gallery", "masonry", "accordion", "steps", "timeline", "text"] as const).map(
        (renderer) => (
          <section className="grid gap-sm" key={renderer}>
            <h3 className="text-sm font-medium text-muted-foreground">{renderer}</h3>
            <ItemCollections items={items} label={`${renderer} collection`} renderer={renderer} />
          </section>
        ),
      )}
    </div>
  ),
};

export const Tabs: ItemCollectionsStory = {
  ...itemCollectionsStory,
  args: { ...itemCollectionsStory.args, renderer: "tabs" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Case study" }));
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent(
      "shipped a shared component library",
    );
  },
};

export const Carousel: ItemCollectionsStory = {
  ...itemCollectionsStory,
  args: { ...itemCollectionsStory.args, renderer: "carousel" },
};

export const Empty: ItemCollectionsStory = {
  ...itemCollectionsStory,
  args: { ...itemCollectionsStory.args, items: [] },
};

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

export const MotionAndMedia: ItemCollectionsStory = {
  ...itemCollectionsStory,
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

export const ReducedMotion: ItemCollectionsStory = {
  ...itemCollectionsStory,
  ...MotionAndMedia,
  globals: { mode: "dark", motion: "reduced" },
};

const entries: ItemCollectionEntry[] = items.map((item, index) => ({
  ...item,
  actions: (
    <>
      <Button size="sm" variant="outline">
        Edit
      </Button>
      <Button size="sm" variant="ghost">
        Preview
      </Button>
    </>
  ),
  content: null,
  media: (
    <Media
      imageUrl={index === 1 ? "/examples/orbit-brand.svg" : "/examples/atlas-interface.svg"}
      title={item.title}
    />
  ),
  metadata: `/work/${item.id}`,
  status: index === 1 ? "Draft" : "Published",
}));

export const EntryGrid: ItemCollectionsStory = {
  ...itemCollectionsStory,
  args: { ...itemCollectionsStory.args, items: entries, presentation: "entries-grid" },
};

export const EntryStack: ItemCollectionsStory = {
  ...itemCollectionsStory,
  args: { ...itemCollectionsStory.args, items: entries, presentation: "entries-stack" },
};

export const AllVariants: ItemCollectionsStory = {
  ...itemCollectionsStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Cards", <ItemCollections items={items} key="cards" label="Work cards" />],
        [
          "Gallery",
          <ItemCollections
            items={reviewGallery}
            key="gallery"
            label="Work gallery"
            renderer="gallery"
          />,
        ],
        [
          "Masonry",
          <ItemCollections
            items={items}
            key="masonry"
            label="Masonry collection"
            renderer="masonry"
          />,
        ],
        [
          "Accordion",
          <ItemCollections
            items={items}
            key="accordion"
            label="Work accordion"
            renderer="accordion"
          />,
        ],
        ["Tabs", <ItemCollections items={items} key="tabs" label="Work tabs" renderer="tabs" />],
        [
          "Carousel",
          <ItemCollections
            items={items}
            key="carousel"
            label="Work carousel"
            renderer="carousel"
          />,
        ],
        [
          "Steps",
          <ItemCollections items={items} key="steps" label="Work steps" renderer="steps" />,
        ],
        [
          "Timeline",
          <ItemCollections
            items={items}
            key="timeline"
            label="Work timeline"
            renderer="timeline"
          />,
        ],
        [
          "Text",
          <ItemCollections items={items} key="text" label="Work descriptions" renderer="text" />,
        ],
        [
          "Entry grid",
          <ItemCollections
            items={entries.slice(0, 2)}
            key="entry-grid"
            label="Work entry grid"
            presentation="entries-grid"
          />,
        ],
        [
          "Entry stack",
          <ItemCollections
            items={entries.slice(0, 2)}
            key="entry-stack"
            label="Work entry stack"
            presentation="entries-stack"
          />,
        ],
      ]}
      wide
    />
  ),
};

const itemContentStory = {
  args: {
    body: "A concise description of the work, approach and outcome.",
    period: "2025 — present",
    value: "Design systems",
  },
  render: (args) => (
    <div className="max-w-md">
      <ItemContent {...args} />
    </div>
  ),
} satisfies Meta<typeof ItemContent>;

type ItemContentStory = StoryObj<typeof itemContentStory & { component: typeof ItemContent }>;

export const ItemContentSummary: ItemContentStory = {
  ...itemContentStory,
};

export const ItemContentWithDetails: ItemContentStory = {
  ...itemContentStory,
  args: {
    ...itemContentStory.args,
    details: ["Component library for three product teams", "Documented in Storybook"],
    href: "https://example.com/case-study",
    linkLabel: "Open original",
  },
};

export const ItemContentQuote: ItemContentStory = {
  ...itemContentStory,
  args: {
    ...itemContentStory.args,
    body: "The handover was clear and the team kept shipping.\n\nWe reused the system across every new screen.",
    quote: true,
    value: "Client feedback",
  },
};

export const ItemContentMetadataHidden: ItemContentStory = {
  ...itemContentStory,
  args: { ...itemContentStory.args, period: undefined, value: undefined },
};

export const ItemContentDefault: ItemContentStory = {
  ...itemContentStory,
  ...ItemContentWithDetails,
};

export const ItemContentAllVariants: ItemContentStory = {
  ...itemContentStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Summary", <ItemContent key="summary" {...itemContentStory.args} />],
        [
          "With details and link",
          <ItemContent
            key="with-details-and-link"
            {...itemContentStory.args}
            {...ItemContentWithDetails.args}
          />,
        ],
        [
          "Quote",
          <ItemContent key="quote" {...itemContentStory.args} {...ItemContentQuote.args} />,
        ],
        [
          "Metadata hidden",
          <ItemContent body={itemContentStory.args.body} key="metadata-hidden" />,
        ],
      ]}
    />
  ),
};
