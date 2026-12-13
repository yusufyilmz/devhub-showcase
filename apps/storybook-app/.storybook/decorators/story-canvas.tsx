import "./story-canvas.css";

import type { ReactNode } from "react";

export function StoryCanvas({
  children,
  section,
  fullBleed,
}: {
  children: ReactNode;
  section: boolean;
  fullBleed: boolean;
}) {
  const sectionLayout = fullBleed ? "full-bleed" : "padded";
  return (
    <div
      className="story-canvas"
      data-section-story-canvas={section ? sectionLayout : undefined}
      data-story-canvas={section ? undefined : ""}
    >
      {fullBleed ? children : <div className="story-canvas-surface">{children}</div>}
    </div>
  );
}
