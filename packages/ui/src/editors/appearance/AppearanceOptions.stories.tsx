import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight, Eye } from "lucide-react";
import { expect } from "storybook/test";

import type { AppearanceValues } from "@shared/config/theme";
import { getPortfolioThemeAppearance } from "@shared/types";

import { Button } from "../../actions/button";
import { CardGroup } from "../../cards/card/CardGroup";
import { ThemeScope } from "../../theme/theme-scope";
import { ThemeCustomizer } from "../theme-customizer";
import {
  AppearanceOptions,
  ControlledAppearanceOptions,
  type ControlledAppearanceOptionsProps,
} from "./AppearanceOptions";

const meta = {
  component: AppearanceOptions,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-6421",
    },
  },
  tags: ["autodocs"],
  title: "UI/Editors/Appearance/Appearance Options",
} satisfies Meta<typeof AppearanceOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

function previewEffects(values: AppearanceValues) {
  const overrides = Object.entries(values).filter(([, value]) => value !== undefined);
  const uses = (prefix: string) => overrides.some(([key]) => key.startsWith(`effect-${prefix}`));
  const material = uses("glass")
    ? "glass"
    : uses("frosted")
      ? "frosted"
      : uses("translucent")
        ? "translucent"
        : undefined;
  return {
    "data-border-effect": uses("beam")
      ? "beam"
      : uses("shine")
        ? "shine"
        : uses("border")
          ? "gradient"
          : undefined,
    "data-elevation": uses("glow") ? "glow" : uses("ambient-shadow") ? "ambient" : undefined,
    "data-material": material,
  };
}

function EditorPreview({ navigation }: Pick<ControlledAppearanceOptionsProps, "navigation">) {
  const orbit = navigation === "orbit";
  const [values, setValues] = useState<AppearanceValues>({});
  const [mode, setMode] = useState<AppearanceValues["mode"]>("system");
  const appearance = values["portfolio-theme"]
    ? { ...getPortfolioThemeAppearance(values["portfolio-theme"]), ...values }
    : values;
  return (
    <div className="mx-auto max-w-6xl">
      <ThemeCustomizer
        description={
          orbit
            ? "Scroll through categories or search for a setting."
            : "Start with a theme, then fine-tune individual settings."
        }
        mode={mode}
        navigation={navigation}
        onModeChange={setMode}
        onReset={() => {
          setMode("system");
          setValues({});
        }}
        onValueChange={(key, value) => setValues((previous) => ({ ...previous, [key]: value }))}
        preview={
          <ThemeScope
            appearance={appearance}
            brand={values.brand}
            className={
              orbit
                ? "bg-transparent"
                : "grid gap-s rounded-xl border border-border bg-background p-s text-foreground @min-[44rem]:gap-sm @min-[44rem]:p-lg"
            }
            mode={mode === "system" ? undefined : mode}
            theme={values.theme ?? "platform"}
          >
            {!orbit && (
              <div className="flex items-center justify-between text-sm font-medium">
                <span>Live preview</span>
                <span className="capitalize text-muted-foreground">
                  {values.theme ?? "Platform"}
                </span>
              </div>
            )}
            <article
              className={
                orbit
                  ? "grid min-h-36 content-center gap-s border-t border-border bg-card p-md text-card-foreground shadow-lg @min-[44rem]:min-h-[clamp(16rem,35dvh,23rem)] @min-[44rem]:gap-sm @min-[44rem]:p-lg"
                  : "grid gap-xs rounded-xl border border-border bg-card p-sm text-card-foreground shadow-lg @min-[44rem]:gap-sm @min-[44rem]:p-lg"
              }
              {...previewEffects(values)}
              style={{
                borderWidth: "var(--border-width, 1px)",
                fontFamily: "var(--font-family)",
                letterSpacing: "var(--tracking)",
              }}
            >
              <div className="hidden items-center gap-s text-sm text-muted-foreground @min-[44rem]:flex">
                <span
                  className="size-3 rounded-full bg-primary"
                  style={{ backgroundColor: "var(--companion-accent)" }}
                />{" "}
                Featured work
              </div>
              <h3 className="text-lg font-semibold @min-[44rem]:text-2xl">Atlas Studio</h3>
              <p className="text-muted-foreground" style={{ fontWeight: "var(--font-weight)" }}>
                Brand identity and digital design.
              </p>
              <span
                className="mt-xs flex w-fit items-center gap-s rounded-lg bg-primary px-sm py-xs text-sm font-medium text-primary-foreground @min-[44rem]:px-md @min-[44rem]:py-s"
                style={{ backgroundImage: "var(--gradient)" }}
              >
                Explore projects <ArrowUpRight size={16} />
              </span>
            </article>
          </ThemeScope>
        }
        previewHeader={
          orbit && (
            <>
              <span className="flex items-center gap-s">
                <Eye aria-hidden className="size-4 text-primary" />
                Live preview
              </span>
              <span className="ms-auto text-xs capitalize text-muted-foreground">
                {values.theme ?? "Platform"}
              </span>
            </>
          )
        }
        title="Appearance"
        values={values}
      />
    </div>
  );
}

export const Playground: Story = {
  render: () => <EditorPreview navigation="sidebar" />,
};

export const Tabs: Story = {
  render: () => <EditorPreview navigation="tabs" />,
};

/** The Two Steps orbit, with one step per appearance category. */
export const Orbit: Story = {
  render: () => <EditorPreview navigation="orbit" />,
};

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const themes = canvas.getByRole("group", { name: "Interface theme" });
    await expect(themes.querySelector('[data-value="studio"]')).toBeInTheDocument();
    await expect(themes.querySelector('[data-value="platform"]')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Color" }));
    const icons = canvas.getByRole("group", { name: "Icon color" });
    await expect(icons.querySelector('[data-icon-color="primary"] svg')).toBeInTheDocument();
    const palette = canvas.getByRole("group", { name: "Brand palette" });
    for (const name of ["burgundy", "graphite", "copper", "aurora"]) {
      const choice = palette.querySelector(`[data-brand="${name}"]`);
      await expect(choice).toHaveAttribute("data-brand", name);
    }
    await userEvent.click(canvas.getByRole("button", { name: "Theme" }));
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
    await expect(getComputedStyle(preview).boxShadow).toContain("38px");
    await userEvent.click(canvas.getByRole("button", { name: "Glow blur: Default" }));
    await expect(preview).not.toHaveAttribute("data-effect-glow-blur");
    await expect(getComputedStyle(preview).boxShadow).toContain("8px");

    await userEvent.click(canvas.getByRole("button", { name: "Pattern" }));
    await userEvent.click(canvas.getByRole("button", { name: "Pattern size: 24px" }));
    const grid = canvas.getByRole("img", { name: "Grid pattern preview" });
    await expect(getComputedStyle(grid, "::before").backgroundSize).toBe("24px 24px");
    await userEvent.click(canvas.getByRole("button", { name: "Pattern size: Default" }));
    await expect(getComputedStyle(grid, "::before").backgroundSize).toBe("32px 32px");
  },
  render: () => <EffectsPreview />,
};
