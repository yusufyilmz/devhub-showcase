"use client";

import { ThemeModeSwitch, type ThemeModeSwitchProps } from "../../navigation/theme-mode-switch";
import { useThemeControls } from "../../navigation/theme-toggle/theme-context";

export function FooterThemeMode({ labels }: Pick<ThemeModeSwitchProps, "labels">) {
  const { mode, preferences } = useThemeControls();
  return (
    <ThemeModeSwitch
      labels={labels}
      onValueChange={preferences.setMode}
      value={preferences.activeMode ?? mode}
    />
  );
}
