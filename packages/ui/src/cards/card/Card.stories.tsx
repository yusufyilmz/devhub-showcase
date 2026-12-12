import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ThemeScope } from "../../theme/theme-scope";
import { MetricCard } from "../metric-card/MetricCard";
import { RevealCard } from "../reveal-card/RevealCard";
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
  title: "UI/Cards/Card",
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const surface = getComputedStyle(canvas.getByRole("article"));
    await expect(surface.boxShadow).toContain("0px 2px 4px 0px");
  },
};
export const Elevated: Story = { args: { type: "elevated" } };
export const Glass: Story = {
  args: { type: "glass" },
  play: async ({ canvas }) => {
    const card = canvas.getByRole("article");
    const surface = getComputedStyle(card);
    await expect(card).toHaveAttribute("data-material", "glass");
    await expect(surface.backdropFilter).toContain("blur(");
    await expect(surface.boxShadow).not.toBe("none");
  },
};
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
  play: async ({ canvas, userEvent }) => {
    const [plain, glow] = canvas.getAllByRole("article");
    if (!plain || !glow) throw new Error("Missing hover examples");
    await expect(getComputedStyle(plain).boxShadow).toContain("0px 2px 4px 0px");
    const border = getComputedStyle(glow).borderColor;
    await userEvent.tab();
    await userEvent.tab();
    await expect(glow.querySelector("a")).toHaveFocus();
    await Promise.all(glow.getAnimations().map((animation) => animation.finished));
    await expect(getComputedStyle(glow).borderColor).toBe(border);
    const style = getComputedStyle(glow);
    if (
      style.getPropertyValue("--motion-decor").trim() !== "0" &&
      style.getPropertyValue("--shadow-level").trim() !== "0"
    ) {
      await expect(style.filter).toContain("16px");
      await expect(style.filter).toMatch(/(?:\/ |, )0\.2\)/);
    }
    await userEvent.tab({ shift: true });
  },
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
    <div className="grid max-w-4xl gap-lg sm:grid-cols-2">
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
      <div className="grid max-w-4xl gap-lg sm:grid-cols-2">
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
  play: async ({ canvas }) => {
    for (const card of canvas.getAllByRole("article")) {
      const style = getComputedStyle(card);
      if (card.dataset.motion === "float" || card.dataset.motion === "pulse") {
        const paused = style.getPropertyValue("--motion-decor").trim() === "0";
        await expect(style.animationDuration).toBe(paused ? "0s" : "2s");
      }
    }
  },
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
    const link = canvas.getByRole("link", { name: /Explore the project/ });
    await expect(link).toHaveFocus();
    await expect(link).toHaveAttribute("data-hover", "lift");
    await Promise.all(link.getAnimations().map((animation) => animation.finished));
    await expect(getComputedStyle(link).boxShadow).toContain("0px 5px 10px 0px");
  },
  render: () => (
    <Card asChild className="w-full max-w-85" interaction="lift">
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
          <Card
            accent="top"
            backdrop="accent"
            description="Shared theme surface"
            pattern="dots"
            title="Project overview"
          >
            Use the approved appearance, accent and pattern controls.
          </Card>
          <Card {...args} title="Design research" />
          <Card appearance="subtle" title="Design research">
            <p>Interviews, synthesis and usability notes from the research sprint.</p>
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

export const CustomContent: Story = {
  args: {
    children: <div className="p-lg">Project brief</div>,
    description: undefined,
    layout: "custom",
    title: undefined,
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ...variants.map(
          (type) =>
            [
              `Surface · ${type}`,
              <Card key={`Surface · ${type}`} {...args} type={type} />,
            ] as const,
        ),
        ...appearances.map(
          (appearance) =>
            [
              `Appearance · ${appearance}`,
              <Card key={`Appearance · ${appearance}`} {...args} appearance={appearance} />,
            ] as const,
        ),
        ...(["top", "right", "bottom", "left"] as const).map(
          (accent) =>
            [
              `Accent · ${accent}`,
              <Card key={`Accent · ${accent}`} {...args} accent={accent} />,
            ] as const,
        ),
        ...(["dots", "grid"] as const).map(
          (pattern) =>
            [
              `Pattern · ${pattern}`,
              <Card key={`Pattern · ${pattern}`} {...args} pattern={pattern} />,
            ] as const,
        ),
        ...effects.map(
          ([label, recipe]) =>
            [
              label,
              <Card key={label} {...args} {...recipe}>
                {recipe && "hoverEffect" in recipe ? (
                  <a className="underline" href="#effect-preview">
                    Open project
                  </a>
                ) : (
                  args.children
                )}
              </Card>,
            ] as const,
        ),
        ["Plain layout", <Card key="Plain layout" {...args} layout="plain" />],
        ["Custom layout", <Card key="Custom layout" {...CustomContent.args} />],
        ["Description hidden", <Card key="Description hidden" {...args} showDescription={false} />],
        ["Body hidden", <Card key="Body hidden" {...args} showBody={false} />],
        ["Border shimmer", <Card key="Border shimmer" {...args} backdrop="accent" shimmer />],
        [
          "Interactive lift",
          <Card asChild interaction="lift" key="Interactive lift">
            <a href="#project">Explore the project</a>
          </Card>,
        ],
      ]}
    />
  ),
};
