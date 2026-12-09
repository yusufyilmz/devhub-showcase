"use client";

import type { ReactNode } from "react";

import { ThemeProvider as NextThemesProvider } from "next-themes";

import { AppearanceEffects } from "../effects/appearance-effects";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" storageKey="mezatonline-mode">
      <AppearanceEffects />
      {children}
    </NextThemesProvider>
  );
}
