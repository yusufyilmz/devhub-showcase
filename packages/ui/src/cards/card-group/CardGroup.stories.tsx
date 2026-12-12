import type { Meta, StoryObj } from "@storybook/react-vite";
import { TrendingDown, TrendingUp } from "lucide-react";
import { expect } from "storybook/test";

import { Badge } from "../../feedback/badge";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "../card";
import { cardStoryImages } from "../story-images";
import { CardGroup } from "./CardGroup";

const metrics = [
  {
    change: "+12%",
    label: "Total views",
    trend: "Trending up this month",
    up: true,
    value: "12.4k",
  },
  { change: "+8%", label: "New leads", trend: "Steady growth", up: true, value: "248" },
  { change: "-4%", label: "Avg. session", trend: "Slightly down", up: false, value: "3m 42s" },
  { change: "+0.6%", label: "Conversion", trend: "Above target", up: true, value: "4.6%" },
].map((metric) => (
  <Card interaction="static" key={metric.label}>
    <CardHeader>
      <CardTitle className="text-2xl tabular-nums">{metric.value}</CardTitle>
      <CardDescription>{metric.label}</CardDescription>
      <CardAction>
        <Badge>
          {metric.up ? <TrendingUp aria-hidden /> : <TrendingDown aria-hidden />}
          {metric.change}
        </Badge>
      </CardAction>
    </CardHeader>
    <CardFooter className="text-sm font-medium">{metric.trend}</CardFooter>
  </Card>
));

const pictures = [
  { src: cardStoryImages.morning, title: "Morning light" },
  { src: cardStoryImages.evening, title: "Evening glow" },
  { src: cardStoryImages.noon, title: "Studio desk" },
].map((picture) => (
  <Card className="gap-0 overflow-hidden rounded-2xl p-0" interaction="static" key={picture.title}>
    {/* biome-ignore lint/performance/noImgElement: stories use inline artwork. */}
    <img alt="" className="aspect-video w-full object-cover" src={picture.src} />
    <p className="px-md py-sm font-medium">{picture.title}</p>
  </Card>
));

const rows = [
  {
    content: "Short description and supporting detail shown when the row is expanded.",
    id: "overview",
    title: "Project overview",
  },
  { content: "Phases, owners and dates.", id: "process", title: "Process and timeline" },
  { content: "What each package includes.", id: "pricing", title: "Pricing and packages" },
];

const meta = {
  args: { children: metrics, group: "metrics" },
  component: CardGroup,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Cards/Card Group",
} satisfies Meta<typeof CardGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Metrics: Story = {};
export const Focus: Story = { args: { children: pictures, group: "focus" } };
export const Expandable: Story = { args: { group: "expandable", items: rows } };
export const ExpandableOpen: Story = {
  args: { defaultOpenId: "overview", group: "expandable", items: rows },
};

export const CollectionReveal: Story = {
  args: {
    children: [
      <Card description="Understand the problem." key="research" title="Research" />,
      <Card description="Explore a clear solution." key="design" title="Design" />,
      <Card description="Test and share the outcome." key="deliver" title="Deliver" />,
    ],
    reveal: true,
  },
};

export const AllVariants: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Process and timeline" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Metrics",
          <CardGroup group="metrics" key="Metrics">
            {metrics}
          </CardGroup>,
        ],
        [
          "Focus",
          <CardGroup group="focus" key="Focus">
            {pictures}
          </CardGroup>,
        ],
        ["Expandable", <CardGroup group="expandable" items={rows} key="Expandable" />],
        [
          "Expandable, initially open",
          <CardGroup
            defaultOpenId="summary"
            group="expandable"
            items={[{ content: rows[0]?.content, id: "summary", title: "Design summary" }]}
            key="Expandable, initially open"
          />,
        ],
        [
          "Collection reveal",
          <CardGroup key="Collection reveal" {...meta.args} {...CollectionReveal.args} />,
        ],
      ]}
      wide
    />
  ),
};
