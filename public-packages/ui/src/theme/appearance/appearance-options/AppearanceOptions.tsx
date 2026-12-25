"use client";

import { useContext } from "react";

import { AppearanceConfigContext } from "../../providers/labels/appearance-config-context";
import { useAppearance } from "../../providers/theme-provider/useAppearance";
import type { AppearanceMode, AppearancePatch, AppearancePreference } from "../../variables";
import { CompanionSettings, type CompanionSettingsLabels } from "../CompanionSettings";
import { ControlledAppearanceOptions } from "./ControlledAppearanceOptions";

/** The panel bound to the visitor's saved preferences. */
export function AppearanceOptions({
  companionLabels,
  includeOtherPreferences = true,
  onModeChange,
  onPreferenceChange,
  onReset,
}: {
  companionLabels?: CompanionSettingsLabels;
  includeOtherPreferences?: boolean;
  onModeChange?: (value: AppearanceMode) => void;
  onPreferenceChange?: (preference: AppearancePreference) => void;
  onReset?: () => void;
} = {}) {
  const { activeMode, reset, setAppearanceVariables, setMode, values } = useAppearance();
  const { hidden } = useContext(AppearanceConfigContext);
  return (
    <ControlledAppearanceOptions
      hidden={hidden}
      includeOtherPreferences={includeOtherPreferences}
      mode={activeMode ?? "system"}
      onModeChange={onModeChange ?? setMode}
      onReset={onReset ?? reset}
      onValueChange={(key, value) => {
        setAppearanceVariables({ [key]: value } as AppearancePatch);
        onPreferenceChange?.(key);
      }}
      renderField={(key, _label, control) =>
        key === "companion" ? (
          <div className="grid gap-sm" key={key}>
            {control}
            <CompanionSettings labels={companionLabels} />
          </div>
        ) : (
          control
        )
      }
      values={values}
    />
  );
}
