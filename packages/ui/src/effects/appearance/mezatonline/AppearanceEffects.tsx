"use client";

import { useSyncExternalStore } from "react";

import { MouseCircle } from "../../mouse-circle/MouseCircle";
import { defaultAppearance } from "./appearance";
import { parseAppearance, readAppearanceSnapshot, subscribeAppearance } from "./appearance-client";

const defaultSnapshot = `${defaultAppearance.palette}/${defaultAppearance.radius}/${defaultAppearance.mouseCircle ? "on" : "off"}`;

export function AppearanceEffects() {
  const snapshot = useSyncExternalStore(
    subscribeAppearance,
    readAppearanceSnapshot,
    () => defaultSnapshot,
  );
  const { mouseCircle } = parseAppearance(snapshot);
  return mouseCircle ? <MouseCircle /> : null;
}
