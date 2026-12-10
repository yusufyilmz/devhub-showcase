import type { Meta, StoryObj } from "@storybook/react-vite";

import { CatalogItemCard } from "./CatalogItemCard";

const preview = (
  <div className="flex h-40 items-stretch gap-3 rounded-lg border border-border bg-card p-3">
    <div className="flex w-24 flex-col gap-1">
      {["Hero", "Gallery", "Menu", "Pricing"].map((label) => (
        <span className="rounded-md border border-border px-2 py-1 text-xs" key={label}>
          {label}
        </span>
      ))}
    </div>
    <div className="flex flex-1 flex-col gap-2">
      <span className="h-2 w-2/3 rounded-full bg-muted-foreground/50" />
      <span className="h-1.5 w-full rounded-full bg-muted-foreground/20" />
      <span className="flex-1 rounded-lg bg-primary/20" />
    </div>
  </div>
);

const meta = {
  args: {
    kind: "template",
    metadata: "Flexible layout · Shared styles",
    preview,
    primaryAction: { href: "#use", label: "Use template" },
    secondaryAction: { href: "#preview", label: "View preview" },
    summary: "Start with a flexible foundation and make it your own.",
    title: "Your next idea",
  },
  component: CatalogItemCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Cards/CatalogItemCard",
} satisfies Meta<typeof CatalogItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Template: Story = {};
export const Page: Story = {
  args: { kind: "page", primaryAction: { href: "#add", label: "Add page" } },
};
export const App: Story = {
  args: { kind: "app", primaryAction: { href: "#add", label: "Add app" } },
};
export const Content: Story = {
  args: {
    kind: "content",
    primaryAction: { href: "#edit", label: "Edit" },
    secondaryAction: { href: "#preview", label: "Preview" },
  },
};
export const Selected: Story = { args: { state: "selected" } };
export const Unavailable: Story = { args: { state: "unavailable" } };
