"use client";

import { useState } from "react";

import type { PageForgeSettings } from "@internal/types/page";
import type { PreviewAppearance, PreviewDevice } from "@mydevstudio/ui/preview-toolbar";

import { useSystemPageForgeTheme } from "./PageForgeTheme";

export function usePreviewControls(theme: PageForgeSettings["theme"] = "system") {
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [override, setOverride] = useState<PreviewAppearance>();
  const system = useSystemPageForgeTheme();
  // Only an explicit choice overrides the site. Leave system mode live in the document.
  const selected = override ?? theme;
  return {
    theme: selected,
    toolbar: {
      appearance: selected === "system" ? system : selected,
      device,
      onAppearanceChange: setOverride,
      onDeviceChange: setDevice,
    },
  };
}
