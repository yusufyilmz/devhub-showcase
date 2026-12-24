"use client";

import { type ReactNode, useContext } from "react";

import { type AppearanceConfig, AppearanceConfigContext } from "./appearance-config-context";

/**
 * Supplies translated text and hidden settings to the appearance panel, its dialog and the
 * theme toggle below it. English is the default. An inner provider adds to the outer one.
 */
export function AppearanceConfigProvider({
  children,
  labels,
  hidden,
}: AppearanceConfig & { children: ReactNode }) {
  const outer = useContext(AppearanceConfigContext);
  return (
    <AppearanceConfigContext.Provider
      value={{ hidden: hidden ?? outer.hidden, labels: labels ?? outer.labels }}
    >
      {children}
    </AppearanceConfigContext.Provider>
  );
}
