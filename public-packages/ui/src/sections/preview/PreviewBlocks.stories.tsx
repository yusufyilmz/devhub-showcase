import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { PricingComparison, type PricingLabels } from "./PricingComparison";
import { ResponsiveMilestones } from "./ResponsiveMilestones";
import { SearchCollection } from "./SearchCollection";
import { SectionCountdown } from "./SectionCountdown";
import { OrderedCards, semanticCopy } from "./SemanticCards";
import { ServiceCollection } from "./ServiceCollection";
import { SurfaceCard } from "./SurfaceCard";

const pricing: PricingLabels = {
  excluded: "Not included",
  included: "Included",
  plan: "Plan",
  priceDetails: "Price details",
  unspecified: "Not stated",
};
const offers = [
  { content: <p>€10 a month</p>, details: ["Pages — 3", "Support"], id: "basic", title: "Basic" },
  { content: <p>€30 a month</p>, details: ["Pages — 20"], id: "pro", title: "Pro" },
];
const nodes = [
  { id: "one", title: "Interviews" },
  { id: "two", title: "Prototypes" },
];
const services = ["tabs", "accordion", "carousel", "numbered", "index", "comparison"] as const;

const meta = {
  component: PricingComparison,
  parameters: { layout: "padded" },
  title: "UI/Sections/Preview/Preview Blocks",
} satisfies Meta<typeof PricingComparison>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Pricing comparison",
          <PricingComparison items={offers} key="pricing" label="Plans" labels={pricing} />,
        ],
        [
          "Milestones",
          <ResponsiveMilestones key="milestones" milestones={[{ id: "one" }, { id: "two" }]}>
            {[<p key="one">Research</p>, <p key="two">Launch</p>]}
          </ResponsiveMilestones>,
        ],
        [
          "Search",
          <SearchCollection
            entries={nodes.map((node) => ({ ...node, content: <p>{node.title}</p> }))}
            key="search"
            label="Work"
            labels={{
              all: "All",
              category: "Category",
              matches: "matches",
              noResults: "No results",
              reset: "Reset",
              search: "Search",
            }}
            layout="filtered-grid"
            locale="en"
          />,
        ],
        [
          "Countdown",
          <SectionCountdown
            config={{ completion: "Open now", target: "2000-01-01T00:00:00Z", timeZone: "UTC" }}
            key="countdown"
            labels={{
              countdown: "Countdown",
              days: "days",
              hours: "hours",
              minutes: "minutes",
              pause: "Pause",
              resume: "Resume",
              seconds: "seconds",
            }}
            locale="en"
          />,
        ],
        [
          "Quote",
          <div key="quote">
            {
              semanticCopy(
                { allowCode: false, description: "Head of libraries" },
                "quotes",
                "Sara Lee",
                "Calm and useful.",
              ).body
            }
          </div>,
        ],
        [
          "Ordered cards",
          <OrderedCards key="ordered" label="Steps" layout="steps" nodes={nodes}>
            {nodes.map((node) => (
              <p key={node.id}>{node.title}</p>
            ))}
          </OrderedCards>,
        ],
        ...services.map(
          (layout) =>
            [
              `Services ${layout}`,
              <ServiceCollection
                entries={offers}
                key={layout}
                label={`Services ${layout}`}
                labels={pricing}
                layout={layout}
              />,
            ] as const,
        ),
        [
          "Surface card",
          <SurfaceCard
            actions={null}
            description="Twelve readers"
            fallbackTitle="Untitled"
            key="surface"
            title="Interviews"
          >
            We spoke to local readers.
          </SurfaceCard>,
        ],
      ]}
      wide
    />
  ),
};
