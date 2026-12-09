import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { OfferComparisonSection } from "./OfferComparisonSection";

const meta = {
  args: {
    description: "Choose the workshop format that suits your team.",
    features: [
      { id: "participants", label: "Participants", values: ["Up to 6", "Up to 12"] },
      { id: "follow-up", label: "Follow-up call", values: [false, null] },
      { id: "materials", label: "Workshop materials", values: [true, true] },
    ],
    labels: {
      actions: "Choose an offer",
      comparison: "Workshop offer comparison",
      excluded: "Not included",
      features: "Features and limits",
      included: "Included",
      missing: "Unspecified",
    },
    offers: [
      {
        action: { href: "https://example.test/essentials", label: "Choose Essentials" },
        id: "essentials",
        period: "per team",
        price: "€280",
        title: "Essentials",
      },
      {
        action: { href: "https://example.test/facilitated", label: "Choose Facilitated" },
        id: "facilitated",
        period: "per team",
        price: "€520",
        title: "Facilitated",
      },
    ],
    title: "Compare workshop offers",
  },
  component: OfferComparisonSection,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  title: "UI/Sections/Offer Comparison",
} satisfies Meta<typeof OfferComparisonSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoOffers: Story = {
  globals: { brand: "platform", mode: "dark" },
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table", { name: "Workshop offer comparison" });
    const followUp = within(table).getByRole("row", { name: /Follow-up call/ });
    await expect(within(followUp).getByRole("cell", { name: "Not included" })).toBeVisible();
    await expect(within(followUp).getByRole("cell", { name: "Unspecified" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Choose Facilitated" })).toHaveAttribute(
      "href",
      "https://example.test/facilitated",
    );
  },
};

export const CompactOptionalFields: Story = {
  args: {
    offers: [
      meta.args.offers[0],
      { id: "facilitated", title: "Kolaylaştırıcılı ekip çalışması ve uygulama atölyesi" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 375 }}>
        <Story />
      </div>
    ),
  ],
  globals: { brand: "platform", mode: "dark" },
  play: async ({ canvas }) => {
    const first = canvas.getByRole("columnheader", { name: /Essentials/ });
    const second = canvas.getByRole("columnheader", { name: /Kolaylaştırıcılı/ });
    await expect(second).toBeVisible();
    await expect(canvas.queryByText("€520")).toBeNull();
    await expect(canvas.getAllByRole("link")).toHaveLength(1);
    const section = canvas.getByRole("region", { name: "Compare workshop offers" });
    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(section).containerType !== "inline-size") return;
    await expect(second.getBoundingClientRect().left).toBeGreaterThan(
      first.getBoundingClientRect().left,
    );
    await expect(section.scrollWidth).toBeLessThanOrEqual(section.clientWidth);
  },
};
