import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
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
  id: "ui-old-sections-offer-comparison",
  title:
    "UI Old/Sections/Services And Pricing/Pricing And Plans/Plans Section/Offer Comparison Section",
} satisfies Meta<typeof OfferComparisonSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoOffers: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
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
  globals: { brand: "default", mode: "dark", theme: "platform" },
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

export const ProjectOffers: Story = {
  args: {
    comparisonGuidance: "Choose the scope that fits your next step.",
    description: "Compare scope, delivery and support before choosing.",
    features: [
      { id: "best-for", label: "Best for", values: ["One focused page", "A complete small site"] },
      { id: "pages", label: "Pages", values: ["1 page", "Up to 5 pages"] },
      { id: "delivery", label: "Delivery", values: ["1 week", "3 weeks"] },
      { id: "revisions", label: "Revisions", values: ["1 round", "2 rounds"] },
      { id: "support", label: "Support", values: ["7 days", "30 days"] },
    ],
    labels: {
      ...meta.args.labels,
      comparison: "Compare offers",
      features: "Compare offers",
      missing: "Not specified",
    },
    offers: [
      {
        action: { href: "/enquire/essentials", label: "Choose Essentials", variant: "link" },
        id: "essentials",
        price: "€900 / project",
        title: "Essentials",
      },
      {
        action: { href: "/enquire/complete", label: "Choose Complete" },
        id: "complete",
        price: "€2,400 / project",
        title: "Complete",
      },
    ],
    priceNote:
      "Prices are per project. Your proposal confirms the final scope and any applicable taxes.",
    title: "Compare offers",
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const complete = canvas.getByRole("columnheader", { name: /Complete/ });
    await expect(within(complete).getByRole("link")).toHaveAttribute("href", "/enquire/complete");
    await expect(canvas.getByText(/^Prices are per project/)).toBeVisible();
  },
};
