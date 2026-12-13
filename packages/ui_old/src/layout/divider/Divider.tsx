import { cn } from "cn";

import { dividerStyles } from "./styles";
import type { DividerProps } from "./types";

export const Divider = ({ className, decorative = false }: DividerProps) => {
  return (
    <hr aria-hidden={decorative || undefined} className={cn(dividerStyles.divider, className)} />
  );
};
