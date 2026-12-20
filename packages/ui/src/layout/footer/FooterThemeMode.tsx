"use client";

import { ThemeModeSwitch } from "../../navigation/theme-mode-switch";
import { useThemeControls } from "../../navigation/theme-toggle/theme-context";

export function FooterThemeMode() {
  const { mode, preferences } = useThemeControls();
  return (
    <ThemeModeSwitch onValueChange={preferences.setMode} value={preferences.activeMode ?? mode} />
  );
}
