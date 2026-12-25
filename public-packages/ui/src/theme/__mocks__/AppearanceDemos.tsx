// Demo editors for the appearance stories. Never published.
import { useState } from "react";

import { ArrowUpRight, Eye } from "lucide-react";

import { Button } from "../../actions/button";
import { CardGroup } from "../../cards/card/CardGroup";
import { LayoutPicker } from "../../editors/layout-picker";
import { AppearanceCustomizer } from "../appearance/appearance-customizer/AppearanceCustomizer";
import {
  ControlledAppearanceOptions,
  type ControlledAppearanceOptionsProps,
} from "../appearance/appearance-options/ControlledAppearanceOptions";
import { useAppearance } from "../providers/theme-provider/useAppearance";
import { ThemeScopeProvider } from "../providers/theme-scope";
import { type AppearancePatch, type AppearanceValues, interfaceThemePresets } from "../variables";
import { getPortfolioThemeAppearance } from "../variables/portfolio-themes";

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

export function EditorPreview({
  navigation,
}: Pick<ControlledAppearanceOptionsProps, "navigation">) {
  const orbit = navigation === "orbit";
  const { activeMode, reset, setAppearanceVariables, setMode, values } = useAppearance();
  const mode = activeMode ?? "system";
  const theme = values.theme ?? "platform";
  const appearance = {
    ...interfaceThemePresets[theme],
    ...(values["portfolio-theme"] && getPortfolioThemeAppearance(values["portfolio-theme"])),
    ...values,
  };
  return (
    <div className="mx-auto max-w-6xl">
      <AppearanceCustomizer
        description={
          orbit
            ? "Choose a theme, then scroll or search to fine-tune its settings."
            : "Start with a theme, then fine-tune individual settings."
        }
        mode={mode}
        navigation={navigation}
        onModeChange={setMode}
        onReset={reset}
        onValueChange={(key, value) => setAppearanceVariables({ [key]: value } as AppearancePatch)}
        preview={
          <ThemeScopeProvider
            appearance={appearance}
            brand={values.brand}
            className={
              orbit
                ? "bg-transparent"
                : "grid gap-s rounded-xl border border-border bg-background p-s text-foreground @min-[44rem]:gap-sm @min-[44rem]:p-lg"
            }
            mode={mode === "system" ? undefined : mode}
            theme={theme}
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
              <div className="flex flex-wrap items-center gap-s text-xs text-muted-foreground">
                <span
                  aria-hidden
                  className="size-3 rounded-full bg-primary ring-2 ring-border"
                  style={{ backgroundColor: "var(--companion-accent)" }}
                />
                <span className="capitalize">
                  {appearance.font} · {appearance.spacing} ·{" "}
                  {appearance.shadow === "none" ? "no shadow" : `${appearance.shadow} shadow`}
                </span>
              </div>
              <h3 className="text-lg font-semibold @min-[44rem]:text-2xl">Atlas Studio</h3>
              <p className="text-muted-foreground" style={{ fontWeight: "var(--font-weight)" }}>
                Brand identity and digital design.
              </p>
              <span className="relative isolate mt-xs flex w-fit items-center gap-s overflow-hidden rounded-lg bg-primary px-sm py-xs text-sm font-medium text-primary-foreground shadow-sm @min-[44rem]:px-md @min-[44rem]:py-s">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 opacity-10"
                  style={{ backgroundImage: "var(--gradient)" }}
                />
                Explore projects <ArrowUpRight className="text-inherit" size={16} />
              </span>
            </article>
          </ThemeScopeProvider>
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

export function EffectsPreview() {
  const [values, setValues] = useState<AppearanceValues>({ "effect-intensity": "subtle" });
  const [replay, setReplay] = useState(0);
  return (
    <div className="mx-auto grid max-w-xl gap-lg p-md">
      <ThemeScopeProvider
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
      </ThemeScopeProvider>
      <ControlledAppearanceOptions
        onModeChange={() => undefined}
        onValueChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
        section="Effects"
        values={values}
      />
    </div>
  );
}

export function ScopedAppearance({ tabs = false }: { tabs?: boolean }) {
  const [values, setValues] = useState<AppearanceValues>({ brand: "copper", mode: "dark" });
  const [layout, setLayout] = useState("stack");
  const [category, setCategory] =
    useState<ControlledAppearanceOptionsProps["activeCategory"]>("Theme");
  return (
    <div className="max-w-xs">
      <AppearanceCustomizer
        activeCategory={tabs ? category : undefined}
        layoutControls={
          tabs && (
            <LayoutPicker
              onValueChange={setLayout}
              options={["Stack", "Split"].map((label) => ({
                id: label.toLowerCase(),
                label,
                preview: (
                  <span
                    className={
                      label === "Stack" ? "grid h-12 gap-xs" : "grid h-12 grid-cols-2 gap-xs"
                    }
                  >
                    <span className="rounded-sm bg-primary" />
                    <span className="rounded-sm bg-muted-foreground" />
                  </span>
                ),
              }))}
              title="Section layout"
              value={layout}
              viewport="compact"
            />
          )
        }
        mode={values.mode}
        navigation="builder"
        onCategoryChange={setCategory}
        onModeChange={(mode) => setValues({ ...values, mode })}
        onValueChange={(key, value) => setValues({ ...values, [key]: value })}
        section={tabs ? undefined : ["mode", "brand", "font", "radius"]}
        systemModeLabel="Inherit"
        title="Section theme"
        values={values}
        viewport="compact"
      />
    </div>
  );
}
