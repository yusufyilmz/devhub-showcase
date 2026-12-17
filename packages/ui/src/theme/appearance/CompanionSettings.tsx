"use client";
import { useEffect, useState } from "react";

import { useMessages } from "@shared/i18n/react";
import { accountPreferenceSession, companionStorage } from "@shared/runtime/storage";

import { Button } from "../../actions/button";
import {
  clampLauncherSize,
  compactLauncherSize,
  launcherZoomStep,
  maxLauncherSize,
  minLauncherSize,
} from "../../chat/agent-companion/sizing";

export function CompanionSettings() {
  const copy = useMessages().chat.companion;
  const [layout, setLayout] = useState<ReturnType<typeof companionStorage.readLayout>>();
  useEffect(() => {
    const refresh = () => setLayout(companionStorage.readLayout("studio"));
    refresh();
    return accountPreferenceSession.subscribe(refresh);
  }, []);
  const size = layout?.size ?? compactLauncherSize;
  function change(patch: { hidden?: boolean; size?: number }) {
    companionStorage.writeLayout("studio", { x: 1, y: 1, ...layout, ...patch });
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
