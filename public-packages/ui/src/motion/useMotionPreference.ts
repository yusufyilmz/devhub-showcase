"use client";

import { useSyncExternalStore } from "react";

import { useRootAttribute } from "../hooks/useRootAttribute";
import { useThemeScopeValue } from "../theme/providers/theme-scope/theme-scope-context";
import { resolveMotion } from "./preference";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia?.(query);
  if (!media) return () => {};
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** The device setting combined with the nearest scope's, or the root's, preferences. */
export function useMotionPreference() {
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia?.(query).matches ?? false,
    () => false,
  );
  const scope = useThemeScopeValue();
  const rootTransition = useRootAttribute("data-transition");
  const rootAnimation = useRootAttribute("data-animation");
  return resolveMotion({
    animation: scope?.appearance.animation ?? rootAnimation,
    reducedMotion,
    transition: scope?.appearance.transition ?? rootTransition,
  });
}
