"use client";

import { Button } from "../../actions/button";
import { useCompanionLayout } from "../../chat/agent-companion/layout-storage";
import {
  clampLauncherSize,
  compactLauncherSize,
  launcherZoomStep,
  maxLauncherSize,
  minLauncherSize,
} from "../../chat/agent-companion/sizing";

const defaults = {
  hide: "Hide companion",
  settings: "Companion",
  show: "Show companion",
};

export type CompanionSettingsLabels = Partial<typeof defaults>;

export function CompanionSettings({ labels }: { labels?: CompanionSettingsLabels }) {
  const copy = { ...defaults, ...labels };
  const { layout, save } = useCompanionLayout("studio");
  const size = layout?.size ?? compactLauncherSize;
  function change(patch: { hidden?: boolean; size?: number }) {
    save({ x: 1, y: 1, ...layout, ...patch });
  }
  return (
    <div className="flex flex-wrap items-center gap-xs">
      <Button
        onClick={() => change({ hidden: !layout?.hidden })}
        size="sm"
        type="button"
        variant="outline"
      >
        {layout?.hidden ? copy.show : copy.hide}
      </Button>
      <Button
        aria-label={`${copy.settings} −`}
        disabled={size <= minLauncherSize}
        onClick={() => change({ size: clampLauncherSize(size - launcherZoomStep) })}
        size="sm"
        type="button"
        variant="ghost"
      >
        −
      </Button>
      <output className="text-sm tabular-nums">{size} px</output>
      <Button
        aria-label={`${copy.settings} +`}
        disabled={size >= maxLauncherSize}
        onClick={() => change({ size: clampLauncherSize(size + launcherZoomStep) })}
        size="sm"
        type="button"
        variant="ghost"
      >
        +
      </Button>
    </div>
  );
}
