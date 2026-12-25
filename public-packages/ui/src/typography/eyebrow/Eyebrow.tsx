import type { ReactNode } from "react";

import { cn } from "../../styles/cn";
import { eyebrowClass } from "./styles";

/** Label a section with a short editorial introduction. */
export function Eyebrow({
  as: Tag = "p",
  className,
  children,
}: {
  as?: "p" | "span";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cn(eyebrowClass, className)}>{children}</Tag>;
}
