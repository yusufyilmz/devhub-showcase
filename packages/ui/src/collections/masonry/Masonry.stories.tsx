import type { ComponentProps } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Card } from "../../cards/card";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Masonry } from "./Masonry";

const cards = [
  { height: "h-44", title: "Studio workspace" },
  { height: "h-60", title: "Portfolio and CV" },
  { height: "h-36", title: "Themes" },
  { height: "h-52", title: "Sections" },
  { height: "h-64", title: "Weekly plan" },
  { height: "h-40", title: "Publishing" },
];

type CardProps = ComponentProps<typeof Card>;

/** Masonry only lays children out, so every card takes the full Card props. */
function MasonryCard({
  height,
  title,
  ...props
}: Omit<CardProps, "title"> & { height: string; title: string }) {
  return (
    <Card
      className={height}
      description="Explore this part of your workspace."
      title={title}
      {...props}
    />
  );
}

/** The Masonry props plus the Card props the stories pass to every card. */
type MasonryStoryArgs = ComponentProps<typeof Masonry> & Pick<CardProps, "hoverEffect" | "type">;

const meta = {
  args: { columns: 3, hoverEffect: "glow", type: "default" },
  argTypes: {
    hoverEffect: {
      control: "select",
      description: "Card hover effect, passed to every card.",
      options: ["none", "glow", "tilt", "glow-and-tilt"],
    },
    type: {
      control: "select",
      description: "Card type, passed to every card.",
      options: ["default", "elevated", "ghost", "glass", "gradient", "outline", "subtle"],
    },
  },
  component: Masonry,
  parameters: { layout: "padded" },
  render: ({ hoverEffect, type, ...args }) => (
    <Masonry {...args}>
      {cards.map((card) => (
        <MasonryCard
          height={card.height}
          hoverEffect={hoverEffect}
          key={card.title}
          title={card.title}
          type={type}
        />
      ))}
    </Masonry>
  ),
  tags: ["autodocs"],
  title: "UI/Collections/Masonry",
} satisfies Meta<MasonryStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="grid gap-lg">
      <section className="grid gap-sm">
        <h3 className="text-sm font-medium text-muted-foreground">Three columns</h3>
        <Masonry columns={3}>
          {cards.map((card) => (
            <MasonryCard height={card.height} key={card.title} title={card.title} />
          ))}
        </Masonry>
      </section>
      <section className="grid gap-sm">
        <h3 className="text-sm font-medium text-muted-foreground">Single column</h3>
        <Masonry columns={1}>
          {cards.slice(0, 3).map((card) => (
            <MasonryCard height={card.height} key={card.title} title={card.title} />
          ))}
        </Masonry>
      </section>
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('[data-slot="masonry-item"] > [data-slot="card"]');
    if (!card) throw new Error("Missing Masonry card");
    await expect(getComputedStyle(card).boxShadow).toContain("0px 5px 10px");
    await expect(canvasElement.querySelectorAll('[data-slot="masonry-item"]')).toHaveLength(6);
  },
};

export const TwoColumns: Story = { args: { columns: 2 } };

const hoverEffects = ["none", "glow", "tilt", "glow-and-tilt"] as const;

/** Move the pointer over a card to see each hover effect. */
export const HoverEffects: Story = {
  args: { columns: 2, type: "gradient" },
  play: async ({ canvas, userEvent }) => {
    const card = canvas.getByText("Studio workspace").closest('[data-slot="card"]');
    await expect(card).toHaveAttribute("data-hover-effect", "none");
    await userEvent.hover(card as Element);
  },
  render: ({ hoverEffect: _hoverEffect, type, ...args }) => (
    <Masonry {...args}>
      {cards.slice(0, hoverEffects.length).map((card, index) => (
        <MasonryCard
          height={card.height}
          hoverEffect={hoverEffects[index]}
          key={card.title}
          title={card.title}
          type={type}
        />
      ))}
    </Masonry>
  ),
};

const cardTypes = ["default", "gradient", "elevated", "glass", "outline", "subtle"] as const;

/** Nothing ties the items to one card style: each takes its own Card props. */
export const MixedCardTypes: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading")).toHaveLength(cardTypes.length);
  },
  render: ({ hoverEffect, type: _type, ...args }) => (
    <Masonry {...args}>
      {cards.map((card, index) => (
        <MasonryCard
          height={card.height}
          hoverEffect={hoverEffect}
          key={card.title}
          title={card.title}
          type={cardTypes[index]}
        />
      ))}
    </Masonry>
  ),
};

export const AllVariants: Story = {
  render: () => {
    const masonryExamples = cards
      .slice(0, 3)
      .map((card) => <MasonryCard height={card.height} key={card.title} title={card.title} />);
    return (
      <VariantGallery
        variants={[
          [
            "Three columns",
            <Masonry columns={3} key="three-columns">
              {masonryExamples}
            </Masonry>,
          ],
          [
            "Two columns",
            <Masonry columns={2} key="two-columns">
              {masonryExamples}
            </Masonry>,
          ],
          [
            "One column",
            <Masonry columns={1} key="one-column">
              {masonryExamples}
            </Masonry>,
          ],
        ]}
        wide
      />
    );
  },
};
