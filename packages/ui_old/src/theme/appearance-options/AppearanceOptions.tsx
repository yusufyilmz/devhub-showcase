"use client";

import "./appearance-options.css";

import { Star } from "lucide-react";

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

type PreferenceChange = (preference: (typeof preferenceGroups)[number]) => void;

function sampleContent(preference: string, value: string) {
  if (preference === "icon-color" && value) return <Star className="size-4" />;
  return appearanceSample(preference, value);
}

function PreferenceField({
  onPreferenceChange,
  preference,
}: {
  onPreferenceChange?: PreferenceChange;
  preference: (typeof preferenceGroups)[number];
}) {
  const preferences = useThemeStore((state) => state.themePreferences);
  return (
    <fieldset className="appearance-group">
      <legend>{appearanceLabel(preference)}</legend>
      <div className="appearance-options" data-options={preference}>
        {["", ...(themeOptions[preference] ?? [])].map((value, index) => (
          <StudioButton
            aria-label={`${appearanceLabel(preference)}: ${value || "Page default"}`}
            aria-pressed={(preferences[preference] ?? "") === value}
            className="appearance-choice"
            key={value}
            onClick={() => {
              chooseAppearance(preference, value);
              onPreferenceChange?.(preference);
            }}
            type="button"
            variant="unstyled"
          >
            <span
              aria-hidden="true"
              className="appearance-sample"
              data-gradient={preference === "gradient" && value ? value : undefined}
              data-icon-color={preference === "icon-color" && value ? value : undefined}
              data-kind={preference}
              data-mode={preference === "theme" && value ? "dark" : undefined}
              data-preview-palette={preference === "brand" && value ? value : undefined}
              data-theme={preference === "theme" && value ? value : undefined}
              data-value={value}
              style={appearancePreviewStyle(preference, value, index)}
            >
              {sampleContent(preference, value)}
            </span>
            <span>{appearanceLabel(value || "Page default")}</span>
          </StudioButton>
        ))}
      </div>
    </fieldset>
  );
}

export function AppearanceOptions({
  includeOtherPreferences = true,
  onModeChange = (value) => useThemeStore.getState().setActiveMode(value),
  onPreferenceChange,
}: {
  includeOtherPreferences?: boolean;
  onModeChange?: (value: "light" | "dark" | "system") => void;
  onPreferenceChange?: PreferenceChange;
} = {}) {
  const mode = useThemeStore((state) => state.activeMode);
  const grouped = new Set<string>(appearanceSections.flatMap((section) => section.keys));
  const remaining = preferenceGroups.filter((key) => !grouped.has(key));
  return (
    <div className="appearance-visual-options">
      {appearanceSections.map((section) => (
        <section className="appearance-section" key={section.label}>
          <h3>{section.label}</h3>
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
            <PreferenceField key={key} onPreferenceChange={onPreferenceChange} preference={key} />
          ))}
        </section>
      ))}
      {includeOtherPreferences &&
        remaining.map((key) => (
          <PreferenceField key={key} onPreferenceChange={onPreferenceChange} preference={key} />
        ))}
    </div>
  );
}
