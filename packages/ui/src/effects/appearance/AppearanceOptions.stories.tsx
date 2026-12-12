import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { AppearanceValues } from "@shared/config/theme";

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
    const palette = canvas.getByRole("group", { name: "Palette" });
    for (const name of ["burgundy", "graphite", "copper", "aurora", "studio"]) {
      const choice = palette.querySelector(`[data-preview-palette="${name}"]`);
      await expect(choice).toHaveAttribute("data-value", name);
    }
  },
};

function EffectsPreview() {
  const [values, setValues] = useState<AppearanceValues>({ "effect-intensity": "subtle" });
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
  },
  render: () => <EffectsPreview />,
};
