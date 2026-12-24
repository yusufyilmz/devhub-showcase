import { cn } from "../../styles/cn";
import { Background } from "../background/Background";
import type { BackgroundProps } from "../background/types";

/** A decorative `Background` fixed behind the whole page. */
export function PageBackground({ className, ...background }: BackgroundProps) {
  return (
    <Background
      aria-hidden="true"
      data-page-background=""
      radius="none"
      {...background}
      className={cn("pointer-events-none fixed! inset-0 -z-10", className)}
    />
  );
}
