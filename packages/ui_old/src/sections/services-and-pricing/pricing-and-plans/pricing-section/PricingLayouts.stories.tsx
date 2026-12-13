import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../../storybook/portfolio-story-frame";
import { PricingLayouts, type PricingLayoutsProps } from "./PricingLayouts";

function PricingLayoutsStory({ pricing }: { pricing: PricingLayoutsProps }) {
  return <PricingLayouts {...pricing} />;
}

const meta = {
  component: PricingLayoutsStory,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-pricing-layouts",
  title: "UI Old/Sections/Services And Pricing/Pricing And Plans/Pricing Section/Pricing Layouts",
} satisfies Meta<typeof PricingLayoutsStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const EventTickets: Story = {
  args: {
    pricing: {
      action: { href: "/tickets", label: "Register externally" },
      layout: "event-tickets",
      note: "Registration opens your own ticketing page.",
      title: "Two days, one ticket.",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Register externally" })).toHaveAttribute(
      "href",
      "/tickets",
    );
  },
};

export const TrainingProgrammes: Story = {
  args: {
    pricing: {
      layout: "training-programmes",
      programmes: [
        {
          description: "Learn the lifts without ego.",
          duration: "8 weeks · 2× week",
          id: "foundation",
          title: "Foundation",
        },
        {
          description: "Conditioning that leaves you functional.",
          duration: "6 weeks · 3× week",
          id: "engine",
          title: "Engine",
        },
        {
          description: "After a long break or an injury sign-off.",
          duration: "10 weeks · 2× week",
          id: "return",
          title: "Return",
        },
      ],
      title: "Programmes",
    },
  },
};

export const ServicePackages: Story = {
  args: {
    pricing: {
      layout: "service-packages",
      packages: [
        {
          body: "Coordination only",
          details: ["Run sheet", "Supplier contact", "One lead on site"],
          id: "day",
          title: "The day",
          value: "from €600",
        },
        {
          body: "Dinner, styled",
          details: ["Flowers and linen", "Candles and place cards", "Set up and clear"],
          id: "table",
          title: "The table",
          value: "from €1,400",
        },
        {
          body: "Planning to last dance",
          details: ["Venue search", "Styling", "Two leads on site"],
          id: "whole",
          title: "The whole thing",
          value: "by proposal",
        },
      ],
      title: "Three ways to hand it over",
    },
  },
};

export const SubscriptionTiers: Story = {
  args: {
    pricing: {
      description: "Sample plans only. Connect your own signup before publishing.",
      layout: "subscription-tiers",
      tiers: [
        {
          action: { href: "/signup/solo", label: "Choose Solo" },
          features: ["One board", "Weekly summary"],
          id: "solo",
          price: "€0",
          summary: "One person",
          title: "Solo",
        },
        {
          action: { href: "/signup/team", label: "Choose Team" },
          features: ["Unlimited boards", "Blocker list", "Exports"],
          id: "team",
          price: "€8",
          state: "featured",
          summary: "Per person, monthly",
          title: "Team",
        },
        {
          action: { href: "/contact", label: "Contact sales" },
          features: ["Single sign-on", "Priority help"],
          id: "company",
          price: "Talk",
          summary: "Several teams",
          title: "Company",
        },
      ],
      title: "Sample pricing",
    },
  },
  play: async ({ canvas }) => {
    const tiers = canvas.getAllByRole("heading", { level: 3 });
    await expect(tiers.map((tier) => tier.textContent)).toEqual(["Solo", "Team", "Company"]);
    await expect(canvas.getByRole("link", { name: "Choose Team" })).toBeVisible();
  },
};
