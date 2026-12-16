import type { ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { eyebrowClass } from "./styles";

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
