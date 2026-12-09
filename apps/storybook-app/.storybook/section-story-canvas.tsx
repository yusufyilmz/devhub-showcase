import "./section-story-canvas.css";

import type { ReactNode } from "react";

/** Preview spacing belongs to this canvas, including for stories with a PortfolioStoryFrame. */
export function SectionStoryCanvas({
  children,
  fullBleed = false,
}: {
  children: ReactNode;
  fullBleed?: boolean;
}) {
  return (
    <div
      className="section-story-canvas"
      data-section-story-canvas={fullBleed ? "full-bleed" : "padded"}
    >
      {fullBleed ? children : <div className="section-story-surface">{children}</div>}
    </div>
  );
}
