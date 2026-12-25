import type { CSSProperties, HTMLAttributes } from "react";

import { ScrollMotion } from "./ScrollMotion";

export type UnveilProps = HTMLAttributes<HTMLDivElement> & {
  /** Place in a group. Later items start a little after earlier ones. */
  index?: number;
  /** `sweep` wipes in from the left out of a blur. `rise` fades up. */
  variant?: "rise" | "sweep";
};

/**
 * Reveals its content when it is first scrolled to (data-reveal in effects/interactions.css).
 * Without script, and with reduced motion, the content is simply there.
 */
export function Unveil({ children, index = 0, style, variant = "sweep", ...props }: UnveilProps) {
  return (
    <div
      {...props}
      data-reveal={variant}
      style={{ "--stagger-index": index, ...style } as CSSProperties}
    >
      <ScrollMotion parallax={false} reveal />
      {children}
    </div>
  );
}
