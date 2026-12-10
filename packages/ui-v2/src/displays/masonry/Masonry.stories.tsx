import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Masonry } from "./Masonry";

const cards = [
  { height: "h-44", title: "Studio workspace" },
  { height: "h-60", title: "Portfolio and CV" },
  { height: "h-36", title: "Themes" },
  { height: "h-52", title: "Sections" },
  { height: "h-64", title: "Weekly plan" },
  { height: "h-40", title: "Publishing" },
];

function Card({ height, title }: { height: string; title: string }) {
  return (
    <article
      className={`grid content-start gap-(--spacing-sm) rounded-xl border border-border bg-card p-(--spacing-md) shadow-sm ${height}`}
    >
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">A fictional card to show column flow.</p>
    </article>
  );
}

const meta = {
  args: { columns: 3 },
  component: Masonry,
  parameters: { layout: "padded" },
  render: (args) => (
    <Masonry {...args}>
      {cards.map((card) => (
        <Card height={card.height} key={card.title} title={card.title} />
      ))}
    </Masonry>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/Masonry",
} satisfies Meta<typeof Masonry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="grid gap-(--spacing-lg)">
      <section className="grid gap-(--spacing-sm)">
        <h3 className="text-sm font-medium text-muted-foreground">Three columns</h3>
        <Masonry columns={3}>
          {cards.map((card) => (
            <Card height={card.height} key={card.title} title={card.title} />
          ))}
        </Masonry>
      </section>
      <section className="grid gap-(--spacing-sm)">
        <h3 className="text-sm font-medium text-muted-foreground">Single column</h3>
        <Masonry columns={1}>
          {cards.slice(0, 3).map((card) => (
            <Card height={card.height} key={card.title} title={card.title} />
          ))}
        </Masonry>
      </section>
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-slot="masonry-item"]')).toHaveLength(6);
  },
};
