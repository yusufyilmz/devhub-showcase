"use client";

import { type ComponentPropsWithoutRef, useSyncExternalStore } from "react";

import type { PageForgeSettings } from "@shared/lib/schemas/pageforge";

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

function SystemTheme(props: ComponentPropsWithoutRef<"div">) {
  const dark = useSyncExternalStore(subscribe, prefersDark, light);
  return <div {...props} data-theme={dark ? "dark" : "light"} />;
}

export function PageForgeTheme({
  theme,
  ...props
}: ComponentPropsWithoutRef<"div"> & { theme: PageForgeSettings["theme"] }) {
  return theme === "system" ? <SystemTheme {...props} /> : <div {...props} data-theme={theme} />;
}
