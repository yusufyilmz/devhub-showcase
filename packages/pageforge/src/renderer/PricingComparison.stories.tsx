import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { ComposedSection } from "./ComposedSection";

function sample(name: string) {
  const section = createSectionCatalog([]).find((entry) => entry.kind === name)?.draft;
  if (!section) throw new Error("Missing pricing sample");
  return section;
}

const meta = {
  args: {
    assetUrl: () => "",
    hrefForPage: () => undefined,
    section: sample("Workshop comparison"),
    width: "contained",
  },
  component: ComposedSection,
  title: "PageForge/Preview/Pricing Comparison",
} satisfies Meta<typeof ComposedSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Workshop: Story = {
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table", { name: /Compare workshop offers/ });
    const followUp = within(table).getByRole("row", { name: /Follow-up call/ });
    await expect(within(followUp).getByRole("cell", { name: "Not included" })).toBeVisible();
    await expect(within(followUp).getByRole("cell", { name: "Unspecified" })).toBeVisible();
    await expect(within(table).getByRole("columnheader", { name: "Facilitated" })).toBeVisible();
    const featured = table.querySelectorAll<HTMLElement>("[data-featured-offer]");
    await expect(featured).toHaveLength(1);
    const card = featured[0];
    if (!card) throw new Error("Missing featured offer");
    const sweep = getComputedStyle(card, "::after");
    await expect(sweep.animationIterationCount).toBe("1");
    await expect(sweep.animationDuration).toBe("1.2s");
    await expect(sweep.pointerEvents).toBe("none");
    await expect(sweep.zIndex).toBe("-1");
    await expect(table.querySelectorAll(".motion-shimmer")).toHaveLength(1);
    await waitFor(() =>
      expect(within(table).getByRole("link", { name: "Choose Facilitated" })).toBeVisible(),
    );
  },
};

export const Phone: Story = {
  globals: { motion: "reduced" },
  play: async ({ canvas, userEvent }) => {
    const phone = canvas.getByTestId("phone");
    const table = canvas.getByRole("table");
    const viewport = table.parentElement;
    if (!viewport) throw new Error("Missing scroll area");
    await expect(phone.scrollWidth).toBeLessThanOrEqual(phone.clientWidth);
    await expect(viewport.scrollWidth).toBeGreaterThan(viewport.clientWidth);
    await userEvent.tab();
    await expect(viewport).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Choose Facilitated" })).toHaveFocus();
    await waitFor(() => expect(viewport.scrollLeft).toBeGreaterThan(0));
    const featured = table.querySelector("[data-featured-offer]");
    if (!featured) throw new Error("Missing featured offer");
    await expect(getComputedStyle(featured, "::after").animationDuration).toBe("0s");
  },
  render: (args) => (
    <div className="max-w-[287px]" data-animation="none" data-testid="phone">
      <ComposedSection {...args} />
    </div>
  ),
};

export const Tickets: Story = {
  args: { section: sample("Tickets") },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Sold out" })).toBeDisabled();
    await expect(canvas.queryByRole("link", { name: "Sold out" })).not.toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Choose Day pass" })).toHaveAttribute(
      "href",
      "https://example.test/tickets/day",
    );
  },
};
