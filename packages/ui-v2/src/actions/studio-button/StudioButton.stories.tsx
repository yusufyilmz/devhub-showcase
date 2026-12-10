import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight, Plus } from "lucide-react";
import { expect, fn } from "storybook/test";

import { ThemeScope } from "../../theme/theme-scope";
import {
  StudioButton,
  type StudioButtonAppearance,
  type StudioButtonEffect,
  type StudioButtonMotion,
} from "./StudioButton";

const variants = [
  "primary",
  "subtle",
  "default",
  "outline",
  "secondary",
  "ghost",
  "text",
  "link",
  "destructive",
  "unstyled",
] as const;
const sizes = ["sm", "md", "lg", "xl"] as const;
const appearances: StudioButtonAppearance[] = [
  "classic",
  "signature",
  "aurora",
  "glass",
  "luminous",
];
const effects: StudioButtonEffect[] = ["none", "shimmer", "spotlight"];
const motions: StudioButtonMotion[] = ["none", "lift", "glow", "sweep"];

const meta = {
  args: { children: "Continue", onClick: fn() },
  argTypes: {
    appearance: { control: "select", options: appearances },
    effect: { control: "select", options: effects },
    motion: { control: "select", options: motions },
    size: { control: "select", options: sizes },
    variant: { control: "select", options: variants },
  },
  component: StudioButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Actions/Studio Button",
} satisfies Meta<typeof StudioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

function Label({ children }: { children: string }) {
  return <span className="text-xs text-muted-foreground">{children}</span>;
}

export const Default: Story = {};

/** Every type with the three states Figma shows: enabled, disabled and loading. */
export const Variants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[6rem_repeat(3,max-content)] items-center gap-x-(--spacing-lg) gap-y-3">
      <span />
      <Label>Enabled</Label>
      <Label>Disabled</Label>
      <Label>Loading</Label>
      {variants.map((variant) => (
        <div className="contents" key={variant}>
          <Label>{variant}</Label>
          <StudioButton variant={variant}>Continue</StudioButton>
          <StudioButton disabled variant={variant}>
            Continue
          </StudioButton>
          <StudioButton loading loadingLabel="Working…" variant={variant}>
            Continue
          </StudioButton>
        </div>
      ))}
    </div>
  ),
};

/** Every type at every size. */
export const Sizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[6rem_repeat(4,max-content)] items-center gap-x-(--spacing-lg) gap-y-3">
      <span />
      {sizes.map((size) => (
        <Label key={size}>{size}</Label>
      ))}
      {variants.map((variant) => (
        <div className="contents" key={variant}>
          <Label>{variant}</Label>
          {sizes.map((size) => (
            <StudioButton key={size} size={size} variant={variant}>
              Continue
            </StudioButton>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Start icon, end icon and both, enabled and disabled. */
export const WithIcons: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid gap-3">
      {variants
        .filter((variant) => variant !== "unstyled")
        .map((variant) => (
          <div className="flex flex-wrap items-center gap-3" key={variant}>
            <StudioButton startIcon={<Plus aria-hidden="true" />} variant={variant}>
              Continue
            </StudioButton>
            <StudioButton endIcon={<ArrowUpRight aria-hidden="true" />} variant={variant}>
              Continue
            </StudioButton>
            <StudioButton
              endIcon={<ArrowUpRight aria-hidden="true" />}
              startIcon={<Plus aria-hidden="true" />}
              variant={variant}
            >
              Continue
            </StudioButton>
            <StudioButton
              disabled
              endIcon={<ArrowUpRight aria-hidden="true" />}
              startIcon={<Plus aria-hidden="true" />}
              variant={variant}
            >
              Continue
            </StudioButton>
          </div>
        ))}
    </div>
  ),
};

function AppearanceBoard() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-3">
        {appearances.map((appearance) => (
          <div
            className="grid w-full max-w-[208px] gap-2 rounded-lg border border-border bg-card p-3"
            key={appearance}
          >
            <span className="text-sm font-medium capitalize">{appearance}</span>
            <StudioButton
              appearance={appearance}
              className="min-h-[46px] w-full font-medium"
              endIcon={<ArrowUpRight aria-hidden="true" />}
              variant={
                appearance === "glass" || appearance === "luminous" ? "secondary" : "primary"
              }
            >
              Get started
            </StudioButton>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {effects.map((effect) => (
          <div className="grid justify-items-start gap-2" key={effect}>
            <Label>{`effect: ${effect}`}</Label>
            <StudioButton effect={effect} endIcon={<ArrowUpRight aria-hidden="true" />}>
              Get started
            </StudioButton>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Appearance layers and effects in Light and Dark, as on the Figma review board. */
export const AppearancesAndEffects: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid gap-4">
      <ThemeScope
        className="grid gap-3 rounded-lg border border-border bg-background p-4"
        mode="light"
      >
        <h3 className="text-sm font-semibold">Light mode</h3>
        <AppearanceBoard />
      </ThemeScope>
      <ThemeScope
        className="grid gap-3 rounded-lg border border-border bg-background p-4"
        mode="dark"
      >
        <h3 className="text-sm font-semibold">Dark mode</h3>
        <AppearanceBoard />
      </ThemeScope>
    </div>
  ),
};

export const GlassAndLuminousOnBackdrop: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid w-fit max-w-full gap-3 rounded-lg bg-[repeating-linear-gradient(115deg,var(--card)_0_20px,color-mix(in_srgb,var(--primary)_22%,var(--card))_20px_40px)] p-6 sm:grid-cols-2">
      <StudioButton appearance="glass" className="min-h-[46px]" variant="secondary">
        Glass
      </StudioButton>
      <StudioButton appearance="luminous" className="min-h-[46px]" variant="secondary">
        Luminous
      </StudioButton>
    </div>
  ),
};

/** Each appearance on every decorated type. */
export const Appearances: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[6rem_repeat(5,max-content)] items-center gap-x-(--spacing-lg) gap-y-3">
      <span />
      {appearances.map((appearance) => (
        <Label key={appearance}>{appearance}</Label>
      ))}
      {(["primary", "subtle", "default", "outline", "secondary"] as const).map((variant) => (
        <div className="contents" key={variant}>
          <Label>{variant}</Label>
          {appearances.map((appearance) => (
            <StudioButton appearance={appearance} key={appearance} variant={variant}>
              Continue
            </StudioButton>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** The Figma motion presets. Hover or tab to each button to see it move. */
export const MotionPresets: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid gap-4">
      {(["primary", "subtle", "outline"] as const).map((variant) => (
        <div className="flex flex-wrap gap-4" key={variant}>
          {motions.map((motion) => (
            <div className="grid justify-items-start gap-2" key={motion}>
              <Label>{`${variant} · ${motion}`}</Label>
              <StudioButton
                endIcon={<ArrowUpRight aria-hidden="true" />}
                motion={motion}
                variant={variant}
              >
                Get started
              </StudioButton>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Lift moves up and Glow shows its halo when the button has keyboard focus. */
export const MotionOnFocus: Story = {
  args: { children: "Get started", motion: "glow" },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Get started" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute("data-motion", "glow");
  },
};

export const Effects: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <StudioButton effect="none">None</StudioButton>
      <StudioButton effect="shimmer">Shimmer</StudioButton>
      <StudioButton effect="spotlight">Spotlight</StudioButton>
    </div>
  ),
};

export const SpotlightOnFocus: Story = {
  args: { children: "Open preview", effect: "spotlight" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Open preview" })).toHaveFocus();
  },
};

/** Keyboard focus shows the visible focus ring. */
export const Focused: Story = {
  args: { children: "Get started", endIcon: <ArrowUpRight aria-hidden="true" /> },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Get started" });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Continue" })).toBeDisabled();
  },
};

export const Loading: Story = {
  args: { loading: true, loadingLabel: "Working…", startIcon: <span aria-hidden="true">+</span> },
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button");
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};
