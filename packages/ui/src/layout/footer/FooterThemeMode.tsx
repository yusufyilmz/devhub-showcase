"use client";

import { useContext } from "react";

import { ThemeContext, useThemeStore } from "@shared/runtime/user";

import { ThemeModeSwitch } from "../../navigation/theme-mode-switch";

export function FooterThemeMode() {
  const { mode } = useContext(ThemeContext);
  const preference = useThemeStore((state) => state.activeMode);
  const setMode = useThemeStore((state) => state.setActiveMode);
  return <ThemeModeSwitch onValueChange={setMode} value={preference ?? mode} />;
}
