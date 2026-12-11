import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ThemeScope } from "../../theme/theme-scope";
import { ContentItem } from "../content-item/ContentItem";
import { MetricCard } from "../metric-card/MetricCard";
import { RevealCard } from "../reveal-card/RevealCard";
import { SectionCard } from "../section-card/SectionCard";
import { Card } from "./Card";
import type { CardAppearance, CardMotion, CardProps, CardType } from "./types";

const meta = {
  args: {
    children: "Summarize the decisions and outcomes you want readers to take away.",
    description: "A short overview of the challenge and approach.",
    title: "Project case study",
  },
  component: Card,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Cards/Card",
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Elevated: Story = { args: { type: "elevated" } };
export const Glass: Story = { args: { type: "glass" } };
export const Gradient: Story = { args: { type: "gradient" } };
export const Subtle: Story = { args: { type: "subtle" } };
export const Ghost: Story = { args: { type: "ghost" } };
export const Outline: Story = { args: { type: "outline" } };
export const Plain: Story = { args: { layout: "plain" } };
export const WithoutDescription: Story = { args: { showDescription: false } };
export const Appearance: Story = { args: { appearance: "header" } };
export const Accent: Story = { args: { accent: "top" } };
export const Pattern: Story = { args: { pattern: "dots" } };
export const Backdrop: Story = { args: { backdrop: "accent" } };
export const Spotlight: Story = { args: { spotlight: "primary" } };
export const HoverEffect: Story = { args: { hoverEffect: "glow-and-tilt" } };
export const Motion: Story = { args: { motion: "float" } };
export const Shimmer: Story = { args: { backdrop: "accent", shimmer: true } };

export const HoverEffects: Story = {
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2">
      {(["none", "glow", "tilt", "glow-and-tilt"] as const).map((hoverEffect) => (
        <Card {...args} hoverEffect={hoverEffect} key={hoverEffect} title={hoverEffect}>
          <a className="underline" href={`#${hoverEffect}`}>
            Open project
          </a>
        </Card>
      ))}
    </div>
  ),
};

const appearances: CardAppearance[] = ["default", "header", "muted", "subtle", "none"];
const variants: CardType[] = [
  "default",
  "elevated",
  "glass",
  "gradient",
  "subtle",
  "ghost",
  "outline",
];

export const PatternDots: Story = { args: { children: "Dotted pattern.", pattern: "dots" } };

export const PatternGrid: Story = { args: { children: "Grid pattern.", pattern: "grid" } };

export const Appearances: Story = {
  render: () => (
    <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
      {appearances.map((appearance) => (
        <Card appearance={appearance} className="w-72 max-w-full" key={appearance}>
          {appearance}
        </Card>
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="">
      <div className="grid max-w-4xl gap-6 sm:grid-cols-2">
        {variants.map((variant) => (
          <Card className="w-72 max-w-full" key={variant} type={variant}>
            {variant}
          </Card>
        ))}
      </div>
    </div>
  ),
};

const effects = [
  ["Accent backdrop", { backdrop: "accent" }],
  ["Primary spotlight", { spotlight: "primary" }],
  ["Accent spotlight", { spotlight: "accent" }],
  ["Entrance", { motion: "entrance" }],
  ["Fade in", { motion: "fade-in" }],
  ["Float", { motion: "float" }],
  ["Pulse", { motion: "pulse" }],
  ["Glow", { hoverEffect: "glow" }],
  ["Tilt", { hoverEffect: "tilt" }],
  ["Glow and tilt", { hoverEffect: "glow-and-tilt" }],
  ["Combined", { accent: "top", backdrop: "accent", pattern: "dots", spotlight: "primary" }],
] as const satisfies readonly (readonly [string, Partial<CardProps>])[];

export const Effects: Story = {
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
      {effects.map(([label, recipe]) => (
        <div className="grid gap-s" key={label}>
          <h3 className="text-sm font-medium">{label}</h3>
          <Card {...args} {...recipe} />
        </div>
      ))}
    </div>
  ),
};

export const MotionPresets: Story = {
  render: (args) => (
    <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
      {(
        ["none", "entrance", "fade-in", "float", "pulse"] as const satisfies readonly CardMotion[]
      ).map((motion) => (
        <Card {...args} key={motion} motion={motion} title={motion} />
      ))}
    </div>
  ),
};

export const InteractiveSurface: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: /Explore the project/ })).toHaveFocus();
  },
  render: () => (
    <Card asChild className="w-full max-w-[340px]" interaction="lift">
      <a href="#project">
        <h3 className="font-semibold">Explore the project</h3>
        <p className="text-sm text-muted-foreground">Optional interactive treatment</p>
        <p className="text-sm">Review the project brief and decisions.</p>
      </a>
    </Card>
  ),
};

export const NarrowThemes: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-md">
      {(["light", "dark"] as const).map((mode) => (
        <ThemeScope
          className="grid w-full max-w-85 gap-md rounded-lg border p-md"
          key={mode}
          mode={mode}
        >
          <h3 className="text-sm font-medium capitalize">{mode}</h3>
          <SectionCard
            accent="top"
            backdrop="accent"
            description="Shared theme surface"
            pattern="dots"
            title="Project overview"
          >
            Use the approved appearance, accent and pattern controls.
          </SectionCard>
          <Card {...args} title="Design research" />
          <Card appearance="subtle" title="Design research">
            <ContentItem>
              Interviews, synthesis and usability notes from the research sprint.
            </ContentItem>
          </Card>
          <MetricCard
            change="+12.4%"
            label="Monthly activity"
            trend="up"
            value="128"
            view="compact"
          />
          <RevealCard
            brief="A short introduction"
            details="The outcome and project decisions."
            heading="Case study"
          />
        </ThemeScope>
      ))}
    </div>
  ),
};
