import type { ComponentProps } from "react";

import { Sparkles } from "lucide-react";

import { cn } from "@shared/theme/cn";

export type AssistantGlyphProps = ComponentProps<typeof Sparkles>;

/** The assistant's sparkles mark. It is decorative, so pair it with a visible name. */
export function AssistantGlyph({
  className,
  size = 15,
  strokeWidth = 1.25,
  ...props
}: AssistantGlyphProps) {
  return (
    <Sparkles
      aria-hidden="true"
      className={cn("shrink-0 text-primary [filter:drop-shadow(var(--shadow-sm))]", className)}
      data-slot="assistant-glyph"
      size={size}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}
