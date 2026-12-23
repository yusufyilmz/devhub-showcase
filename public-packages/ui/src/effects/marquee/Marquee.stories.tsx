import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoveLeft, MoveRight, Sparkle } from "lucide-react";
import { useArgs, useState } from "storybook/preview-api";
import { expect } from "storybook/test";

import { SegmentedControl } from "../../actions/segmented-control";
import { Card } from "../../cards/card/Card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../forms/select";
import { backgroundGradients, backgroundSurfaces } from "../../layout/background/styles";
import { Section } from "../../sections/core/section";
import { StoryGallery } from "../../story-helpers/StoryGallery";
import { surfaceMaterials } from "../surface/surface";
import { Marquee } from "./Marquee";
import type { MarqueeProps } from "./types";

const services = [
  "Brand identity",
  "Art direction",
  "Web design",
  "Packaging",
  "Typography",
  "Motion",
];
const shadows = ["none", "xs", "sm", "md", "lg"] as const;
const variants = [
  { label: "Plain", value: "plain" },
  { label: "Tinted", value: "tinted" },
  { label: "Ribbon", value: "ribbon" },
] as const;

const meta = {
  args: {
    children: services.map((name) => (
      <span
        className="inline-flex items-center gap-lg whitespace-nowrap text-lg font-semibold tracking-tight"
        key={name}
      >
        <Sparkle aria-hidden="true" className="size-4 shrink-0 opacity-80" strokeWidth={1.75} />
        {name}
      </span>
    )),
    label: "Design services",
  },
  argTypes: {
    children: { control: false },
    direction: { control: "inline-radio", options: ["left", "right"] },
    duration: { control: { max: 60, min: 6, step: 1, type: "range" } },
    fadeEdges: { control: "boolean" },
    gradient: { control: "select", options: backgroundGradients },
    material: { control: "select", options: surfaceMaterials },
    shadow: { control: "select", options: shadows },
    surface: { control: "select", options: backgroundSurfaces },
    variant: { control: "inline-radio", options: variants.map(({ value }) => value) },
  },
  component: Marquee,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Effects/Marquee",
} satisfies Meta<typeof Marquee>;

export default meta;
type Story = StoryObj<typeof meta>;

const intro = (
  <Section aria-label="Introduction" className="overflow-hidden py-lg" layout="compact">
    <div className="flex items-center justify-between gap-md">
      <div className="grid gap-s">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Independent designer
        </p>
        <h2 className="text-[clamp(2.25rem,6cqw,4rem)] leading-none font-semibold tracking-tighter">
          Mira Ellis
        </h2>
        <p className="text-sm text-muted-foreground">
          Brand identities and digital experiences, based in Lisbon.
        </p>
      </div>
      <svg
        aria-hidden
        className="w-1/4 max-w-32 shrink-0 text-primary"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 160 160"
      >
        {Array.from({ length: 24 }, (_, i) => i * 7.5).map((angle) => (
          <ellipse
            cx="80"
            cy="80"
            key={angle}
            rx="76"
            ry="32"
            transform={`rotate(${angle} 80 80)`}
          />
        ))}
      </svg>
    </div>
  </Section>
);

const work = (
  <Section aria-label="Selected work" className="gap-sm" key="work" layout="compact">
    <h3 className="text-xl font-semibold tracking-tight">Selected work</h3>
    <div className="grid grid-cols-2 gap-sm">
      <div className="relative isolate grid h-[clamp(6rem,18cqw,12rem)] place-items-center overflow-hidden rounded-lg bg-foreground text-background">
        <div
          aria-hidden
          className="absolute -z-10 size-[75%] -rotate-12 rounded-full border-[1rem] border-current opacity-15"
        />
        <span className="font-serif text-[clamp(1.25rem,5cqw,3.5rem)] italic tracking-tight">
          Forma
        </span>
      </div>
      <div className="relative isolate grid place-items-center overflow-hidden rounded-lg bg-primary text-primary-foreground">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(60deg,currentColor_0_1px,transparent_1px_12px)] opacity-20"
        />
        <span className="text-[clamp(1.125rem,4.5cqw,3rem)] font-bold tracking-tighter">
          Northline
        </span>
      </div>
    </div>
  </Section>
);

const contact = (
  <Section
    aria-label="Contact"
    className="flex-row flex-wrap items-center justify-between gap-s border-t border-border bg-muted/50 py-md"
    layout="compact"
  >
    <h3 className="font-semibold">Get in touch</h3>
    <span className="text-sm text-muted-foreground">mira@example.com</span>
  </Section>
);

function AppearanceSelect<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T | undefined;
  onChange: (value: T | undefined) => void;
}) {
  return (
    <div className="grid gap-xs">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <Select
        onValueChange={(selected) => onChange(options.find((option) => option === selected))}
        value={value ?? "preset"}
      >
        <SelectTrigger aria-label={label} size="sm">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="preset">Preset default</SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** Try the same strip at either section boundary. The page controls placement. */
export const Default: Story = {
  args: { direction: "left", duration: 24, variant: "ribbon" },
  render: function Render(args) {
    const [, updateArgs] = useArgs<MarqueeProps>();
    const [placement, setPlacement] = useState("intro");
    const strip = <Marquee key="strip" {...args} />;
    return (
      <div className="@container mx-auto grid min-w-0 max-w-5xl gap-md">
        <div className="flex flex-wrap items-end gap-sm">
          <div className="grid gap-xs">
            <span className="text-xs font-medium text-muted-foreground">Preset</span>
            <SegmentedControl
              aria-label="Marquee preset"
              className="[&_button]:px-2"
              onValueChange={(value) =>
                updateArgs({ variant: variants.find((item) => item.value === value)?.value })
              }
              options={[...variants]}
              value={args.variant}
            />
          </div>
          <AppearanceSelect
            label="Surface"
            onChange={(surface) => updateArgs({ surface })}
            options={backgroundSurfaces}
            value={args.surface}
          />
          <AppearanceSelect
            label="Material"
            onChange={(material) => updateArgs({ material })}
            options={surfaceMaterials}
            value={args.material}
          />
          <AppearanceSelect
            label="Gradient"
            onChange={(gradient) => updateArgs({ gradient })}
            options={backgroundGradients}
            value={args.gradient}
          />
          <AppearanceSelect
            label="Shadow"
            onChange={(shadow) => updateArgs({ shadow })}
            options={shadows}
            value={args.shadow}
          />
          <div className="grid gap-xs">
            <span className="text-xs font-medium text-muted-foreground">Placement</span>
            <SegmentedControl
              aria-label="Marquee placement"
              className="[&_button]:px-2"
              onValueChange={setPlacement}
              options={[
                { label: "After intro", value: "intro" },
                { label: "After work", value: "work" },
              ]}
              value={placement}
            />
          </div>
          <div className="grid gap-xs">
            <span className="text-xs font-medium text-muted-foreground">Direction</span>
            <SegmentedControl
              aria-label="Marquee direction"
              onValueChange={(value) =>
                updateArgs({ direction: value === "left" ? "left" : "right" })
              }
              options={[
                {
                  label: (
                    <>
                      <MoveLeft aria-hidden size={16} />
                      <span className="sr-only">Left</span>
                    </>
                  ),
                  value: "left",
                },
                {
                  label: (
                    <>
                      <MoveRight aria-hidden size={16} />
                      <span className="sr-only">Right</span>
                    </>
                  ),
                  value: "right",
                },
              ]}
              value={args.direction}
            />
          </div>
        </div>
        <article className="min-w-0 overflow-clip rounded-xl border border-border bg-card text-card-foreground shadow-sm">
          {intro}
          {placement === "intro" ? [strip, work] : [work, strip]}
          {contact}
        </article>
      </div>
    );
  },
};

export const Plain: Story = {};
export const Tinted: Story = { args: { direction: "right", variant: "tinted" } };
export const Ribbon: Story = { args: { variant: "ribbon" } };

export const Paused: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pause Design services" }));
    await expect(canvas.getByRole("button", { name: "Play Design services" })).toBeVisible();
  },
};

export const Still: Story = {
  args: { variant: "tinted" },
  decorators: [
    (Story) => (
      <div data-animation="none">
        <Story />
      </div>
    ),
  ],
};

export const SlowCards: Story = {
  args: {
    children: services.map((name) => (
      <Card className="w-48" key={name} title={name}>
        Studio services
      </Card>
    )),
    duration: 40,
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ default: meta, Plain, Ribbon, SlowCards, Tinted }} wide />,
};
