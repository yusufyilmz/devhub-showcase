"use client";

import { useSyncExternalStore } from "react";

import { defaultAppearance } from "../lib/appearance";
import {
  parseAppearance,
  readAppearanceSnapshot,
  subscribeAppearance,
} from "../lib/appearance-client";
import { MouseCircle } from "./mouse-circle";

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
