import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { ComposedSection } from "./ComposedSection";

const catalog = createSectionCatalog([
  {
    bytes: 190,
    id: "10000000-0000-4000-8000-000000000002",
    label: "Atlas research interface",
    status: "approved",
  },
]);

function sample(name: string) {
  const section = catalog.find((entry) => entry.kind === name)?.draft;
  if (!section) throw new Error("Missing example");
  return section;
}

const meta = {
  args: {
    assetUrl: () => "/examples/atlas-interface.svg",
    hrefForPage: () => undefined,
    section: sample("Project spotlight"),
    width: "contained",
  },
  component: ComposedSection,
  title: "PageForge/Preview/Semantic Cards",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AttributedQuote: Story = {
  play: async ({ canvas }) => {
    const figure = canvas.getByText("Sam Rivera").closest("figure");
    if (!figure) throw new Error("Missing attribution");
    await expect(figure.querySelector("blockquote")).toHaveTextContent(
      "Alex made a complicated archive feel approachable.",
    );
    await expect(figure.querySelector("figcaption")).toHaveTextContent("Research lead");
    await expect(canvas.getByRole("img", { name: "Atlas research interface" })).toBeVisible();
  },
};

export const ContactFacts: Story = {
  args: { section: sample("Contact information") },
  globals: { theme: "dark" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Studio email", { selector: "dt" })).toBeVisible();
    await expect(canvas.getByText("hello@example.com").closest("dd")).toBeVisible();
  },
};

export const AuthoredMetrics: Story = {
  args: { section: sample("Project dashboard") },
  play: async ({ canvas }) => {
    const metric = canvas.getByText("Reports indexed").closest("dl");
    if (!metric) throw new Error("Missing metric");
    await expect(within(metric).getByText("240 · June 2026")).toBeVisible();
    await expect(canvas.getByText("Across all public collections.")).toBeVisible();
  },
};

export const NarrowQuickstart: Story = {
  args: { section: sample("Quickstart") },
  globals: { motion: "reduced", theme: "bloom" },
  play: async ({ canvas }) => {
    const phone = canvas.getByTestId("phone");
    await phone.ownerDocument.fonts.ready;
    await expect(phone.scrollWidth).toBeLessThanOrEqual(phone.clientWidth);
    await expect(canvas.getByRole("list", { name: "Quickstart" })).toBeVisible();
    await expect(canvas.getByText("pnpm install", { selector: "code" })).toBeVisible();
    await expect(canvas.getAllByRole("button", { name: "Copy code" })).toHaveLength(2);
  },
  render: (args) => (
    <div className="w-full max-w-[320px]" data-testid="phone">
      <ComposedSection {...args} />
    </div>
  ),
};

export const Milestones: Story = {
  args: { section: sample("Project timeline") },
  play: async ({ canvas }) => {
    const events = within(canvas.getByRole("list", { name: "Project milestones" })).getAllByRole(
      "listitem",
    );
    await expect(events).toHaveLength(3);
    await expect(events[0]).toHaveTextContent("January 2026");
    await expect(events[2]).toHaveTextContent("Launch");
  },
};

function copiedMilestones() {
  const section = structuredClone(sample("Project timeline"));
  const group = section.document.content.find((node) => node.kind === "group");
  if (group?.kind !== "group") throw new Error("Missing timeline");
  const [first, second] = group.children;
  if (first?.kind !== "card" || second?.kind !== "card") throw new Error("Missing milestones");
  first.visibility = { phone: false };
  first.current = true;
  second.current = true;
  return section;
}

export const FirstVisibleMilestone: Story = {
  args: { section: copiedMilestones() },
  play: async ({ canvas }) => {
    const timeline = canvas.getByRole("list", { name: "Project milestones" });
    const visible = within(timeline).getAllByRole("listitem");
    const selected = await within(timeline).findByRole("listitem", { current: "step" });
    await expect(selected).toBe(visible[0]);
  },
};
