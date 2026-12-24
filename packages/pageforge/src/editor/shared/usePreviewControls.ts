"use client";

import { useEffect, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgeSettings } from "@internal/types/page";
import type { PreviewAppearance, PreviewDevice, PreviewZoom } from "@mystudio/ui/preview-toolbar";

import { useSystemPageForgeTheme } from "../../renderer/PageForgeTheme";

export function usePreviewControls(
  theme: PageForgeSettings["theme"] = "system",
  /** Start with the phone layout when the editor itself is on a small screen. */
  followScreen = false,
) {
  const labels = useMessages().studio.previewToolbar;
  const [zoom, setZoom] = useState<PreviewZoom>("fit");
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const [override, setOverride] = useState<PreviewAppearance>();
  const system = useSystemPageForgeTheme();
  useEffect(() => {
    if (followScreen && window.matchMedia?.("(max-width: 64rem)").matches) setDevice("phone");
  }, [followScreen]);
  // Only an explicit choice overrides the site. Leave system mode live in the document.
  const selected = override ?? theme;
  return {
    theme: selected,
    toolbar: {
      appearance: selected === "system" ? system : selected,
      device,
      labels,
      onAppearanceChange: setOverride,
      onDeviceChange: setDevice,
      onZoomChange: setZoom,
      zoom,
    },
  };
}
