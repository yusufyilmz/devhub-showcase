"use client";

import { useAppearance } from "../../theme/provider/useAppearance";
import { ThemeModeSwitch, type ThemeModeSwitchProps } from "../../theme/theme-toggle";

export function FooterThemeMode({ labels }: Pick<ThemeModeSwitchProps, "labels">) {
  const { activeMode, mode, setMode } = useAppearance();
  return <ThemeModeSwitch labels={labels} onValueChange={setMode} value={activeMode ?? mode} />;
}
