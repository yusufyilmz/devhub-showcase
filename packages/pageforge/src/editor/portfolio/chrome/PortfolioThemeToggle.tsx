"use client";

import { useMessages } from "@internal/config/i18n/react";
import { ThemeToggle, type ThemeToggleOptions } from "@mydevstudio/ui/theme-toggle";

/** The portfolio owns its theme labels. Companion settings follow the viewer's interface. */
export function PortfolioThemeToggle({ labels }: Pick<ThemeToggleOptions, "labels">) {
  const { chat } = useMessages();
  return <ThemeToggle companionLabels={chat.companion} labels={labels} />;
}
