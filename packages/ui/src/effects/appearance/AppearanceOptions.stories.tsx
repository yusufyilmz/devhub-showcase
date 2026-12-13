import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { AppearanceValues } from "@shared/config/theme";

import { Button } from "../../actions/button";
import { CardGroup } from "../../cards/card-group";
import { ThemeScope } from "../../theme/theme-scope";
import { AppearanceOptions, ControlledAppearanceOptions } from "./AppearanceOptions";

const meta = {
  component: AppearanceOptions,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-6421",
    },
  },
  tags: ["autodocs"],
  title: "UI/Effects/Appearance/Appearance Options",
} satisfies Meta<typeof AppearanceOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const themes = canvas.getByRole("group", { name: "Interface theme" });
    await expect(themes.querySelector('[data-value="studio"]')).toBeInTheDocument();
    await expect(themes.querySelector('[data-value="platform"]')).toBeInTheDocument();
    const icons = canvas.getByRole("group", { name: "Icon color" });
    await expect(icons.querySelector('[data-icon-color="primary"] svg')).toBeInTheDocument();
    const palette = canvas.getByRole("group", { name: "Palette" });
    for (const name of ["burgundy", "graphite", "copper", "aurora"]) {
      const choice = palette.querySelector(`[data-preview-palette="${name}"]`);
      await expect(choice).toHaveAttribute("data-value", name);
    }
  },
};

function EffectsPreview() {
  const [values, setValues] = useState<AppearanceValues>({ "effect-intensity": "subtle" });
  const [replay, setReplay] = useState(0);
  return (
    <div className="mx-auto grid max-w-xl gap-lg p-md">
      <ThemeScope
        appearance={values}
        aria-label="Effect preview"
        className="grid gap-md rounded-lg p-lg"
        data-elevation="glow"
        data-material="glass"
        role="region"
      >
        <p className="font-semibold">Glass and glow</p>
        <div className="h-12 rounded-md" data-fill="gradient" />
        <div
          aria-label="Grid pattern preview"
          className="relative isolate h-14 overflow-hidden rounded-md border border-border bg-card"
          data-background-effect="grid"
          role="img"
        />
        <Button
          className="justify-self-start"
          onClick={() => setReplay((current) => current + 1)}
          size="sm"
          variant="outline"
        >
          Replay stagger
        </Button>
        <CardGroup
          aria-label="Stagger preview"
          className="grid-cols-3 [--motion-scale:calc(var(--effect-allow-motion)*var(--effect-duration-multiplier))]"
          key={replay}
          reveal
          role="group"
        >
          {["Design", "Build", "Review"].map((stage) => (
            <div
              className="rounded-md border border-border bg-card p-xs text-center text-xs"
              key={stage}
            >
              {stage}
            </div>
          ))}
        </CardGroup>
      </ThemeScope>
      <ControlledAppearanceOptions
        onModeChange={() => undefined}
        onValueChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
        section="Effects"
        values={values}
      />
    </div>
  );
}

export const Effects: Story = {
  play: async ({ canvas, userEvent }) => {
    const preview = canvas.getByRole("region", { name: "Effect preview" });
    await userEvent.click(canvas.getByRole("button", { name: "Glow" }));
    const blur = canvas.getByRole("button", { name: "Glow blur: 38px" });
    await userEvent.click(blur);
    await expect(blur).toHaveAttribute("aria-pressed", "true");
    await expect(preview).toHaveAttribute("data-effect-glow-blur", "38px");
    const typed = CSS.supports("opacity", "attr(data-effect-glow-opacity type(<percentage>))");
    await expect(getComputedStyle(preview).boxShadow).toContain(typed ? "38px" : "8px");
    await userEvent.click(canvas.getByRole("button", { name: "Glow blur: Default" }));
    await expect(preview).not.toHaveAttribute("data-effect-glow-blur");
    await expect(getComputedStyle(preview).boxShadow).toContain("8px");

    await userEvent.click(canvas.getByRole("button", { name: "Pattern" }));
    await userEvent.click(canvas.getByRole("button", { name: "Pattern size: 24px" }));
    const grid = canvas.getByRole("img", { name: "Grid pattern preview" });
    await expect(getComputedStyle(grid, "::before").backgroundSize).toBe(
      typed ? "24px 24px" : "32px 32px",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Pattern size: Default" }));
    await expect(getComputedStyle(grid, "::before").backgroundSize).toBe("32px 32px");
  },
  render: () => <EffectsPreview />,
};
