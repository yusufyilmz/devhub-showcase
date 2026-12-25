"use client";

import { type ReactNode, useState } from "react";

import type { PortfolioProfile } from "@internal/types";
import type { AppearanceMode, AppearanceValues } from "@mystudio/ui/theme/appearance";
import { ThemeContext } from "@mystudio/ui/theme/provider";
import { ThemeScope } from "@mystudio/ui/theme-scope";

// Trying another theme in a fictional portfolio must not change the visitor's app preferences.
export function ExampleAppearance({
  appearance,
  children,
}: {
  appearance: PortfolioProfile["appearance"];
  children: ReactNode;
}) {
  const [values, setValues] = useState<AppearanceValues>({});
  const [activeMode, setMode] = useState<AppearanceMode | null>(null);
  const theme = values["portfolio-theme"] ?? appearance?.theme ?? "studio";
  const selected = activeMode ?? appearance?.defaultTheme;
  const mode = selected === "system" ? undefined : selected;
  const reset = () => {
    setValues({});
    setMode(null);
  };
  return (
    <ThemeContext.Provider
      value={{
        mode: mode ?? "dark",
        preferences: { activeMode, reset, setMode, setValues, values },
        toggle: () => setMode(mode === "light" ? "dark" : "light"),
      }}
    >
      <ThemeScope
        appearance={{ ...values, "portfolio-theme": theme }}
        brand={values.brand ?? appearance?.accent}
        data-preview-accent={appearance?.accent ?? "cyan"}
        lang="en"
        mode={mode}
        theme={values.theme ?? theme}
      >
        {children}
      </ThemeScope>
    </ThemeContext.Provider>
  );
}
