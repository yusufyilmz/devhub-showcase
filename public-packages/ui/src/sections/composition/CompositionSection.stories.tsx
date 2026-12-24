import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { CollectionDetail, CollectionList } from "./CollectionContent";
import { CompositionFrame } from "./CompositionFrame";
import { CompositionLayout } from "./CompositionLayout";
import { CompositionSection } from "./CompositionSection";

const meta = {
  args: {
    heading: "Spring editions",
    section: { body: "Small runs of hand-bound books made in our print studio.", kind: "hero" },
    surface: "plain",
    variant: "centered",
    width: "contained",
  },
  component: CompositionSection,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Composition/Composition Section",
} satisfies Meta<typeof CompositionSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const items = [
  { body: "Fold and sew a notebook.", icon: "palette", meta: "€45", title: "Bookbinding" },
  {
    body: "Carve and print your design.",
    highlight: true,
    icon: "star",
    meta: "€60",
    title: "Linocut",
  },
] as const;

export const ListVariants: Story = {
  render: (args) => (
    <div className="@container grid gap-xl">
      {["features", "pricing", "logos", "stats", "steps", "links", "testimonials"].map(
        (variant) => (
          <CompositionSection
            {...args}
            heading={variant}
            key={variant}
            section={{ items, kind: "list" }}
            variant={variant}
          />
        ),
      )}
    </div>
  ),
};

export const Questions: Story = {
  args: { heading: "Workshops", section: { items, kind: "list" }, variant: "faq" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Bookbinding" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Fold and sew a notebook.")).toBeVisible();
  },
};

const images = [
  { alt: "Atlas", id: "atlas", src: "/examples/atlas-interface.svg" },
  { alt: "Orbit", id: "orbit", src: "/examples/orbit-brand.svg" },
] as const;

export const Gallery: Story = {
  args: { heading: "Prints", section: { images, kind: "gallery" }, variant: "featured" },
  play: async ({ canvas, userEvent, canvasElement }) => {
    const trigger = canvas.getByRole("button", { name: "Open photo: Orbit" });
    await userEvent.click(trigger);
    // The panel fades in from zero opacity, so wait for it to show.
    await waitFor(() =>
      expect(canvasElement.ownerDocument.querySelector('[role="dialog"]')).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
  },
};

export const EmptyGallery: Story = {
  args: {
    heading: "Prints",
    section: { images: [], kind: "gallery", placeholders: true },
    variant: "grid",
  },
};

export const Menu: Story = {
  args: {
    heading: "Studio café",
    section: {
      kind: "text",
      menu: {
        categories: [
          {
            items: [
              { name: "Cortado", price: 2.5 },
              { name: "Filter coffee", price: 3 },
            ],
            name: "Coffee",
          },
        ],
        currency: "EUR",
      },
    },
    surface: "card",
    variant: "prose",
    width: "reading",
  },
};

export const InContext: Story = {
  render: (args) => (
    <div className="@container grid">
      <CompositionFrame
        footer="Paper House"
        navigation={[{ href: "#studio", id: "studio", label: "Studio" }]}
        pageId="studio"
        siteTitle="Paper House"
        title="Studio"
      >
        <CompositionLayout
          aside={
            <CompositionSection
              {...args}
              heading="Visit"
              section={{ href: "#book", kind: "cta", label: "Book a session" }}
              variant="button"
            />
          }
          hero={<CompositionSection {...args} />}
          layout="split-scroll"
          main={
            <CollectionList
              entries={items.map((item) => ({ ...item, id: item.title, url: "#book" }))}
              layout="cards"
              title="Workshops"
            />
          }
        >
          <CollectionDetail
            article
            entry={{ body: "All sessions take place at our print studio.", title: "Location" }}
          />
        </CompositionLayout>
      </CompositionFrame>
    </div>
  ),
};
