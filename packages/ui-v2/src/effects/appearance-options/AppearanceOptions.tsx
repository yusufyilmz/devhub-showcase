"use client";

import "./appearance-options.css";

import { RotateCcw } from "lucide-react";

import { themeOptions } from "@shared/config/theme";
import { useThemeStore } from "@shared/runtime/user";
import { getPortfolioThemeAppearance, type PortfolioTheme } from "@shared/types";

import { StudioButton } from "../../actions/studio-button";
import {
  appearanceLabel,
  appearancePreviewStyle,
  appearanceSample,
  appearanceSections,
  preferenceGroups,
} from "./styles";

function applyPortfolioThemeChoice(value: string) {
  useThemeStore.getState().setThemePreferences({
    ...getPortfolioThemeAppearance(value as PortfolioTheme),
    "portfolio-theme": value,
  });
}

function clearPreference(key: string) {
  useThemeStore.setState((state) => ({
    themePreferences: Object.fromEntries(
      Object.entries(state.themePreferences).filter(([name]) => name !== key),
    ),
  }));
}

function chooseAppearance(preference: string, value: string) {
  if (preference === "portfolio-theme" && value) {
    applyPortfolioThemeChoice(value);
    return;
  }
  if (value) useThemeStore.getState().setThemePreferences({ [preference]: value });
  else clearPreference(preference);
}

export type AppearancePreference = (typeof preferenceGroups)[number];
export type AppearanceMode = "light" | "dark" | "system";
type PreferenceChange = (preference: AppearancePreference) => void;

export type ControlledAppearanceOptionsProps = {
  mode?: AppearanceMode;
  values: Partial<Record<AppearancePreference, string>>;
  onModeChange: (mode: AppearanceMode) => void;
  onValueChange: (key: AppearancePreference, value: string | undefined) => void;
  includeOtherPreferences?: boolean;
  /** Renders one section's fields without its heading, for a CustomizerGroup card. */
  section?: (typeof appearanceSections)[number]["label"];
};

function PreferenceField({
  onValueChange,
  preference,
  selectedValue,
}: {
  onValueChange: ControlledAppearanceOptionsProps["onValueChange"];
  preference: AppearancePreference;
  selectedValue?: string;
}) {
  return (
    <fieldset className="appearance-group">
      <legend>{appearanceLabel(preference)}</legend>
      <div className="appearance-options" data-options={preference}>
        {["", ...(themeOptions[preference] ?? [])].map((value, index) => (
          <StudioButton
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
              data-gradient={preference === "gradient" && value ? value : undefined}
              data-kind={preference}
              data-preview-palette={preference === "brand" && value ? value : undefined}
              data-sample={appearanceSample(preference, value)}
              data-value={value}
              style={appearancePreviewStyle(preference, value, index)}
            >
              {value ? null : <RotateCcw className="size-4" />}
            </span>
            <span className="appearance-label">{value ? appearanceLabel(value) : "Default"}</span>
          </StudioButton>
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
  const grouped = new Set<string>(appearanceSections.flatMap((section) => section.keys));
  const remaining = only ? [] : preferenceGroups.filter((key) => !grouped.has(key));
  const sections = only
    ? appearanceSections.filter((section) => section.label === only)
    : appearanceSections;
  return (
    <div className="appearance-visual-options">
      {sections.map((section) => (
        <section className="appearance-section" key={section.label}>
          {!only && <h3>{section.label}</h3>}
          {section.label === "Color" ? (
            <fieldset className="appearance-group">
              <legend>Color mode</legend>
              <div className="appearance-options">
                {(["light", "dark", "system"] as const).map((value) => (
                  <StudioButton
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
                  </StudioButton>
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
        </section>
      ))}
      {includeOtherPreferences &&
        remaining.map((key) => (
          <PreferenceField
            key={key}
            onValueChange={onValueChange}
            preference={key}
            selectedValue={values[key]}
          />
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
        chooseAppearance(key, value ?? "");
        onPreferenceChange?.(key);
      }}
      values={values}
    />
  );
}
