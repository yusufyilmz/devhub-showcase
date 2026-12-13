"use client";

import "./appearance-options.css";

import { useEffect, useRef, useState } from "react";

import {
  Blend,
  LayoutGrid,
  Move,
  Palette,
  RotateCcw,
  Sparkles,
  Star,
  SwatchBook,
  Type,
} from "lucide-react";

import {
  type AppearanceMode,
  type AppearanceValue,
  appearanceOptions,
  interfaceThemePresets,
  isAppearanceValue,
  themeOptions,
} from "@shared/config/theme";
import { cleanThemePreferences } from "@shared/runtime/storage";
import { useThemeStore } from "@shared/runtime/user";
import { getPortfolioThemeAppearance } from "@shared/types";

import { Button } from "../../actions/button";
import { ScrollProcess } from "../../effects/scroll-process";
import { useRootAttribute } from "../../hooks/useRootAttribute";
import { SearchField } from "../../navigation/search-field";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../overlays/tooltip";
import { useThemeScopeValue } from "../../theme/theme-scope/context";
import { Typography } from "../../typography/typography";
import { PalettePicker } from "../palette-picker";
import { ThemePicker } from "../theme-picker";
import { EffectOverrides } from "./EffectOverrides";
import {
  type AppearancePreference,
  type AppearanceSection,
  type AppearanceTile,
  appearanceSections,
  choices,
  matchesSetting,
  matchingEffects,
  updateAppearance,
} from "./options";
import { appearanceLabel, appearanceSample } from "./styles";

export type { AppearanceMode } from "@shared/config/theme";

export type { AppearancePreference } from "./options";

function chooseAppearance<K extends AppearancePreference>(
  preference: K,
  value?: AppearanceValue<K>,
) {
  if (preference === "portfolio-theme" && isAppearanceValue("portfolio-theme", value)) {
    useThemeStore.getState().setThemePreferences({
      ...getPortfolioThemeAppearance(value),
      "portfolio-theme": value,
    });
    return;
  }
  useThemeStore.setState((state) => ({
    themePreferences: updateAppearance(
      cleanThemePreferences(state.themePreferences),
      preference,
      value,
    ),
  }));
}

/** Personal editor state. Controlled section editors keep their own draft values. */
export function useAppearanceSettings() {
  const mode = useThemeStore((state) => state.activeMode);
  const values = useThemeStore((state) => state.themePreferences);
  const onModeChange = useThemeStore((state) => state.setActiveMode);
  useEffect(() => {
    if (!useThemeStore.persist.hasHydrated()) useThemeStore.persist.rehydrate();
  }, []);
  return {
    mode: mode ?? "system",
    onModeChange,
    onReset: () => useThemeStore.setState({ activeMode: null, themePreferences: {} }),
    onValueChange: chooseAppearance,
    values: cleanThemePreferences(values),
  };
}

type PreferenceChange = (preference: AppearancePreference) => void;

export type ControlledAppearanceOptionsProps = {
  categoryLabel?: string;
  mode?: AppearanceMode;
  navigation?: "sidebar" | "tabs" | "orbit";
  values: Partial<Record<AppearancePreference, string>>;
  onModeChange: (mode: AppearanceMode) => void;
  onReset?: () => void;
  onValueChange: <K extends AppearancePreference>(
    key: K,
    value: AppearanceValue<K> | undefined,
  ) => void;
  /** Hide advanced effect controls in the full picker. */
  includeOtherPreferences?: boolean;
  /** Renders one section's fields without its heading, for a CustomizerGroup card. */
  section?: AppearanceSection;
};

const categories = [
  ["Theme", LayoutGrid],
  ["Color", Palette],
  ["Font", Type],
  ["Size", Move],
  ["Surface", Blend],
  ["Motion", SwatchBook],
  ["Effects", Sparkles],
] as const;
type Category = (typeof categories)[number][0];
const themeFields = ["theme", "gradient"];

function themeSample(value: string) {
  if (!isAppearanceValue("theme", value)) return;
  const preset = interfaceThemePresets[value];
  return {
    "data-font": preset.font,
    "data-radius": preset.radius,
    "data-shadow": preset.shadow,
  };
}

function PreferenceField({
  mode,
  onValueChange,
  preference,
  selectedValue,
}: {
  mode: string;
  onValueChange: ControlledAppearanceOptionsProps["onValueChange"];
  preference: AppearanceTile;
  selectedValue?: string;
}) {
  if (preference === "portfolio-theme") {
    return (
      <ThemePicker
        allowInherited
        onValueChange={(value) => onValueChange(preference, value)}
        title={appearanceLabel(preference)}
        value={isAppearanceValue(preference, selectedValue) ? selectedValue : undefined}
      />
    );
  }
  if (preference === "brand" || preference === "companion") {
    return (
      <PalettePicker
        className="appearance-palette"
        label={appearanceLabel(preference)}
        onChange={(value) => {
          if (!value) onValueChange(preference, undefined);
          else if (isAppearanceValue(preference, value)) onValueChange(preference, value);
        }}
        options={[
          { color: "var(--primary)", label: "Default", value: "" },
          ...appearanceOptions[preference].map((value) => ({
            brand: preference === "brand" ? value : undefined,
            color:
              preference === "brand"
                ? "var(--primary)"
                : value === "white"
                  ? "var(--clr-white)"
                  : `var(--clr-${value}-600)`,
            label: appearanceLabel(value),
            mode,
            value,
          })),
        ]}
        value={selectedValue ?? ""}
        variant="swatch"
      />
    );
  }
  return (
    <fieldset className="appearance-group">
      <legend>{appearanceLabel(preference)}</legend>
      <div className="appearance-options" data-options={preference}>
        {(["", ...choices(preference)] as const).map((value) => (
          <Button
            aria-label={`${appearanceLabel(preference)}: ${appearanceLabel(value || "Page default")}`}
            aria-pressed={(selectedValue ?? "") === value}
            className="appearance-choice"
            key={value}
            onClick={() => {
              if (!value) onValueChange(preference, undefined);
              else if (isAppearanceValue(preference, value)) onValueChange(preference, value);
            }}
            type="button"
            variant="unstyled"
          >
            <span
              aria-hidden="true"
              className="appearance-sample"
              {...(preference === "theme" && themeSample(value))}
              {...(value && {
                [`data-${preference === "container" ? "container-size" : preference}`]: value,
              })}
              data-elevation={value && preference === "effect-intensity" ? "glow" : undefined}
              data-kind={preference}
              data-mode={value && preference === "theme" ? mode : undefined}
              data-sample={appearanceSample(preference, value)}
              data-value={value}
            >
              {value && preference === "theme" && <i />}
              {!value && <RotateCcw className="size-4" />}
              {preference === "icon-color" && value && <Star className="size-4" />}
            </span>
            <span className="appearance-label">{value ? appearanceLabel(value) : "Default"}</span>
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

/** Renders scoped options using host-owned values. */
export function ControlledAppearanceOptions({
  categoryLabel = "Appearance categories",
  includeOtherPreferences = true,
  mode,
  navigation = "sidebar",
  onModeChange,
  onReset,
  onValueChange,
  section: only,
  values,
}: ControlledAppearanceOptionsProps) {
  const [active, setActive] = useState<Category>("Theme");
  const orbitContainer = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const query = only ? "" : search.trim().toLowerCase();
  const scope = useThemeScopeValue();
  const rootMode = useRootAttribute("data-mode");
  const previewMode = mode && mode !== "system" ? mode : (scope?.mode ?? rootMode ?? "light");
  const preset: ControlledAppearanceOptionsProps["values"] = isAppearanceValue(
    "theme",
    values.theme,
  )
    ? interfaceThemePresets[values.theme]
    : {};
  const current = !includeOtherPreferences && active === "Effects" ? "Theme" : active;
  const showProcess = !only && navigation !== "tabs";
  const showMode = only ? only === "Color" : matchesSetting(query, "mode", "Color mode");
  const effects = matchingEffects(query);
  const steps = categories.flatMap(([label, Icon]) => {
    if (only && label !== only) return [];
    if (!only && label === "Effects" && !includeOtherPreferences) return [];
    if (!only && !showProcess && !query && label !== current) return [];
    const source = appearanceSections.find(
      (section) => section.label === (label === "Theme" ? "Color" : label),
    );
    const keys =
      source?.keys.filter((key) => {
        if (!only && themeFields.includes(key) !== (label === "Theme")) return false;
        return matchesSetting(query, key, label);
      }) ?? [];
    const hasMode = (only ? label === "Color" : label === "Theme") && showMode;
    if (!keys.length && !hasMode && !(label === "Effects" && effects.length)) return [];
    return [
      {
        icon: <Icon aria-hidden="true" size={16} />,
        id: label,
        media: (
          <div className="appearance-section">
            {hasMode ? (
              <fieldset className="appearance-group">
                <legend>Color mode</legend>
                <div className="appearance-options">
                  {themeOptions.mode.map((value) => (
                    <Button
                      aria-label={`Mode: ${value}`}
                      aria-pressed={(mode ?? "system") === value}
                      className="appearance-choice"
                      key={value}
                      onClick={() => onModeChange(value)}
                      type="button"
                      variant="unstyled"
                    >
                      <span
                        aria-hidden="true"
                        className="appearance-sample"
                        data-kind="mode"
                        data-value={value}
                      >
                        <i />
                        <i />
                        <i />
                      </span>
                      <span>{value}</span>
                    </Button>
                  ))}
                </div>
              </fieldset>
            ) : null}
            {keys.map((key) => (
              <PreferenceField
                key={key}
                mode={previewMode}
                onValueChange={onValueChange}
                preference={key}
                selectedValue={values[key] ?? preset[key]}
              />
            ))}
            {label === "Effects" && effects.length > 0 && (
              <EffectOverrides
                groups={effects}
                key={query}
                onValueChange={onValueChange}
                searching={Boolean(query)}
                values={{ ...preset, ...values }}
              />
            )}
          </div>
        ),
        title: label,
      },
    ];
  });
  return (
    <div className="appearance-visual-options">
      {!only && (
        <div className="appearance-tools">
          <div className="flex min-w-0 items-center gap-s">
            <SearchField
              aria-label="Search appearance"
              inputClassName="bg-transparent shadow-none"
              onChange={(event) => setSearch(event.currentTarget.value)}
              onClear={() => setSearch("")}
              placeholder="Search settings…"
              value={search}
            />
            {onReset && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    aria-label="Reset appearance"
                    onClick={onReset}
                    presentation="icon"
                    type="button"
                    variant="ghost"
                  >
                    <RotateCcw aria-hidden />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Reset appearance</TooltipContent>
              </Tooltip>
            )}
          </div>
          {!showProcess && (
            <fieldset aria-label={categoryLabel} className="appearance-categories">
              {categories.map(([label, Icon]) => {
                if (label === "Effects" && !includeOtherPreferences) return null;
                return (
                  <Button
                    aria-pressed={!query && current === label}
                    key={label}
                    onClick={() => {
                      setActive(label);
                      setSearch("");
                    }}
                    type="button"
                    variant="unstyled"
                  >
                    <Icon aria-hidden="true" size={15} />
                    {label}
                  </Button>
                );
              })}
            </fieldset>
          )}
        </div>
      )}
      {!steps.length && (
        <p className="text-sm text-muted-foreground" role="status">
          No settings found. Try “shadow” or “corners”.
        </p>
      )}
      {showProcess && navigation === "orbit" && steps.length > 0 ? (
        <div className="appearance-orbit" key={query} ref={orbitContainer}>
          <ScrollProcess
            container={orbitContainer}
            getStepLabel={(index, count) => `Category ${index} of ${count}`}
            label={categoryLabel}
            pinnedQuery="(min-width: 30rem) and (min-height: 30rem)"
            steps={steps}
            variant="continuous-orbit"
          />
        </div>
      ) : showProcess ? (
        <ScrollProcess key={query} label={categoryLabel} steps={steps} variant="sidebar" />
      ) : (
        steps.map(({ id, media, title }) => (
          <section className="grid min-w-0 gap-sm" key={id}>
            {query && (
              <Typography as="h3" variant="inherit">
                {title}
              </Typography>
            )}
            {media}
          </section>
        ))
      )}
    </div>
  );
}

/** Compatibility wrapper for personal appearance preferences. */
export function AppearanceOptions({
  includeOtherPreferences = true,
  onModeChange,
  onPreferenceChange,
}: {
  includeOtherPreferences?: boolean;
  onModeChange?: (value: AppearanceMode) => void;
  onPreferenceChange?: PreferenceChange;
} = {}) {
  const settings = useAppearanceSettings();
  return (
    <ControlledAppearanceOptions
      {...settings}
      includeOtherPreferences={includeOtherPreferences}
      onModeChange={onModeChange ?? settings.onModeChange}
      onValueChange={(key, value) => {
        chooseAppearance(key, value);
        onPreferenceChange?.(key);
      }}
    />
  );
}
