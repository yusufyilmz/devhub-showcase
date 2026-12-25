"use client";

import { useMessages } from "@internal/config/i18n/react";
import { ThemeSettingsToggle, type ThemeSettingsToggleOptions } from "@mystudio/ui/theme/controls";

/** The portfolio owns its theme labels. Companion settings follow the viewer's interface. */
export function PortfolioThemeSettingsToggle({
  labels,
}: Pick<ThemeSettingsToggleOptions, "labels">) {
  const { chat } = useMessages();
  return <ThemeSettingsToggle companionLabels={chat.companion} labels={labels} />;
}
