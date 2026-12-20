import type { Json } from "@internal/types/supabase";

import { validAccountPreference } from "@/features/account/preferences/account-preferences-data";

/** Interpret a narrow set of reversible settings. Never accept arbitrary preference keys. */
export function parsePreference(message: string, saved: unknown): [string, Json] | undefined {
  const command = message.toLowerCase().replace(/[.!]$/, "");
  const mode = /^(?:set theme |switch to )(light|dark|system)(?: theme| mode)?$/.exec(command)?.[1];
  if (mode) return ["mode", mode];
  const color = /^set (companion|brand) color (\w+)$/.exec(command);
  if (color) return [`theme:${color[1]}`, color[2] ?? ""];
  const language = /^set (?:interface )?language (en|tr)$/.exec(command)?.[1];
  if (language) return ["locale", language];
  const tips = /^(enable|disable) companion tips$/.exec(command)?.[1];
  if (tips) return ["tips:studio", tips === "enable"];
  const layout = validAccountPreference("layout:studio", saved)
    ? (saved as Record<string, Json>)
    : { x: 1, y: 1 };
  const position = /^move companion (left|right|top|bottom)$/.exec(command)?.[1];
  if (position)
    return [
      "layout:studio",
      {
        ...layout,
        [position === "left" || position === "right" ? "x" : "y"]:
          position === "right" || position === "bottom" ? 1 : 0,
      },
    ];
  const size = /^resize companion (\d+)(?: ?px)?$/.exec(command)?.[1];
  if (size) return ["layout:studio", { ...layout, size: Number(size) }];
  if (command === "hide companion" || command === "show companion")
    return ["layout:studio", { ...layout, hidden: command === "hide companion" }];
  return undefined;
}
