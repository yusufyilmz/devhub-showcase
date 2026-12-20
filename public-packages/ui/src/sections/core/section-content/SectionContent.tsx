import type { HTMLAttributes } from "react";

import { cn } from "../../../styles/cn";

export type SectionContentProps = HTMLAttributes<HTMLDivElement>;

/**
 * Ordered body of a Section. Put text, content groups and other blocks inside it in reading order.
 * Background and outer spacing stay on Section. Do not nest Sections inside it.
 */
export function SectionContent({ className, ...props }: SectionContentProps) {
  return <div {...props} className={cn("flex min-w-0 flex-col gap-xl", className)} />;
}
