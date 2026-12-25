"use client";

import { ThemeModeSwitch, type ThemeModeSwitchProps } from "../../navigation/theme-mode-switch";
import { useAppearance } from "../../theme/provider/useAppearance";

export function FooterThemeMode({ labels }: Pick<ThemeModeSwitchProps, "labels">) {
  const { activeMode, mode, setMode } = useAppearance();
  return <ThemeModeSwitch labels={labels} onValueChange={setMode} value={activeMode ?? mode} />;
}
