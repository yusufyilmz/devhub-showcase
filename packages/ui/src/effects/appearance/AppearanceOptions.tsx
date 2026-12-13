"use client";

import "./appearance-options.css";

import { RotateCcw, Star } from "lucide-react";

import {
  type AppearanceMode,
  type AppearanceValue,
  appearanceOptions,
  isAppearanceValue,
  themeOptions,
} from "@shared/config/theme";
import { useThemeStore } from "@shared/runtime/user";
import { getPortfolioThemeAppearance, type PortfolioTheme } from "@shared/types";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";
import { EffectOverrides } from "./EffectOverrides";
import {
  type AppearancePreference,
  type AppearanceSection,
  type AppearanceTile,
  appearanceSections,
} from "./options";
import { appearanceLabel, appearancePreviewStyle, appearanceSample } from "./styles";

export type { AppearanceMode } from "@shared/config/theme";

export type { AppearancePreference } from "./options";

function applyPortfolioThemeChoice(value: PortfolioTheme) {
  useThemeStore.getState().setThemePreferences({
    ...getPortfolioThemeAppearance(value),
    "portfolio-theme": value,
  });
}

function clearPreference(key: AppearancePreference) {
  useThemeStore.setState((state) => ({
    themePreferences: Object.fromEntries(
      Object.entries(state.themePreferences).filter(([name]) => name !== key),
    ),
  }));
}

function chooseAppearance(preference: AppearancePreference, value?: string) {
  if (preference === "portfolio-theme" && isAppearanceValue(preference, value)) {
    applyPortfolioThemeChoice(value);
    return;
  }
  if (value) useThemeStore.getState().setThemePreferences({ [preference]: value });
  else clearPreference(preference);
}

type PreferenceChange = (preference: AppearancePreference) => void;

export type ControlledAppearanceOptionsProps = {
  mode?: AppearanceMode;
  values: Partial<Record<AppearancePreference, string>>;
  onModeChange: (mode: AppearanceMode) => void;
  onValueChange: <K extends AppearancePreference>(
    key: K,
    value: AppearanceValue<K> | undefined,
  ) => void;
  /** Set false to show only the original five design groups. */
  includeOtherPreferences?: boolean;
  /** Renders one section's fields without its heading, for a CustomizerGroup card. */
  section?: AppearanceSection;
};

function sampleAttributes(key: AppearanceTile, value: string) {
  if (!value) return {};
  switch (key) {
    case "theme":
      return { "data-mode": "dark", "data-theme": value };
    case "brand":
      return { "data-preview-palette": value };
    case "icon-color":
      return { "data-icon-color": value };
    case "gradient":
      return { "data-gradient": value };
    case "effect-intensity":
      return { "data-effect-intensity": value, "data-elevation": "glow" };
    default:
      return {};
  }
}

function PreferenceField({
  onValueChange,
  preference,
  selectedValue,
}: {
  onValueChange: ControlledAppearanceOptionsProps["onValueChange"];
  preference: AppearanceTile;
  selectedValue?: string;
}) {
  return (
    <fieldset className="appearance-group">
      <legend>{appearanceLabel(preference)}</legend>
      <div className="appearance-options" data-options={preference}>
        {(["", ...appearanceOptions[preference]] as const).map((value, index) => (
          <Button
            aria-label={`${appearanceLabel(preference)}: ${appearanceLabel(value || "Page default")}`}
            aria-pressed={(selectedValue ?? "") === value}
            className="appearance-choice"
            key={value}
            onClick={() => onValueChange(preference, value || undefined)}
            type="button"
            variant="unstyled"
          >
            <span
              aria-hidden="true"
              className="appearance-sample"
              {...sampleAttributes(preference, value)}
              data-kind={preference}
              data-sample={appearanceSample(preference, value)}
              data-value={value}
              style={appearancePreviewStyle(preference, value, index)}
            >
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
  includeOtherPreferences = true,
  mode,
  onModeChange,
  onValueChange,
  section: only,
  values,
}: ControlledAppearanceOptionsProps) {
  const sections = appearanceSections.filter(({ label }) =>
    only ? label === only : includeOtherPreferences || label !== "Effects",
  );
  return (
    <div className="appearance-visual-options">
      {sections.map((section) => (
        <section className="appearance-section" key={section.label}>
          {!only && (
            <Typography as="h3" variant="inherit">
              {section.label}
            </Typography>
          )}
          {section.label === "Color" ? (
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
          {section.keys.map((key) => (
            <PreferenceField
              key={key}
              onValueChange={onValueChange}
              preference={key}
              selectedValue={values[key]}
            />
          ))}
          {section.label === "Effects" && (
            <EffectOverrides onValueChange={onValueChange} values={values} />
          )}
        </section>
      ))}
    </div>
  );
}

/** Compatibility wrapper for personal appearance preferences. */
export function AppearanceOptions({
  includeOtherPreferences = true,
  onModeChange = (value) => useThemeStore.getState().setActiveMode(value),
  onPreferenceChange,
}: {
  includeOtherPreferences?: boolean;
  onModeChange?: (value: AppearanceMode) => void;
  onPreferenceChange?: PreferenceChange;
} = {}) {
  const mode = useThemeStore((state) => state.activeMode);
  const values = useThemeStore((state) => state.themePreferences);
  return (
    <ControlledAppearanceOptions
      includeOtherPreferences={includeOtherPreferences}
      mode={mode ?? undefined}
      onModeChange={onModeChange}
      onValueChange={(key, value) => {
        chooseAppearance(key, value);
        onPreferenceChange?.(key);
      }}
      values={values}
    />
  );
}
