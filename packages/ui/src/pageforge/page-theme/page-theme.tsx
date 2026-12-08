"use client";

import { type ComponentPropsWithoutRef, useSyncExternalStore } from "react";

import type { PageForgeSettings } from "@shared/types";

const query = "(prefers-color-scheme: dark)";
const light = () => false;

function prefersDark() {
  return window.matchMedia?.(query).matches ?? false;
}

function subscribe(listener: () => void) {
  const media = window.matchMedia?.(query);
  media?.addEventListener("change", listener);
  return () => media?.removeEventListener("change", listener);
}

export function useSystemPageForgeTheme() {
  return useSyncExternalStore(subscribe, prefersDark, light) ? "dark" : "light";
}

function SystemTheme(props: ComponentPropsWithoutRef<"div">) {
  const mode = useSystemPageForgeTheme();
  return <div {...props} data-theme={mode} />;
}

export function PageForgeTheme({
  theme,
  ...props
}: ComponentPropsWithoutRef<"div"> & { theme: PageForgeSettings["theme"] }) {
  return theme === "system" ? <SystemTheme {...props} /> : <div {...props} data-theme={theme} />;
}
