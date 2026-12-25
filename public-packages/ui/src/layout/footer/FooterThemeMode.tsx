"use client";

import { ThemeModeSwitch, type ThemeModeSwitchProps } from "../../theme/controls";
import { useAppearance } from "../../theme/providers/theme-provider/useAppearance";

export function FooterThemeMode({ labels }: Pick<ThemeModeSwitchProps, "labels">) {
  const { activeMode, mode, setMode } = useAppearance();
  return <ThemeModeSwitch labels={labels} onValueChange={setMode} value={activeMode ?? mode} />;
}
