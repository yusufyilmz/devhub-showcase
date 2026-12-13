import type React from "react";

import { listClassName } from "./styles";
import type { ListProps } from "./types";

const framedList = "overflow-y-auto overflow-x-hidden pl-2 rounded-lg shadow-md";
const marker = {
  circle: "list-[circle]",
  decimal: "list-decimal",
  disc: "list-disc",
  none: "list-none",
  square: "list-[square]",
} as const;

export const List: React.FC<ListProps> = ({
  children,
  className = "",
  divider = false,
  density = "default",
  noBorder = true,
  listStyle = "disc",
}) => {
  return (
    <ul
      className={listClassName(
        noBorder ? "border-none shadow-none" : framedList,
        divider ? "divide-y divide-border" : "",
        density === "compact" && "grid gap-s text-sm marker:text-muted-foreground",
        density === "compact" && listStyle !== "none" && "pl-(--spacing-md)",
        marker[listStyle],
        className,
      )}
      data-list-density={density}
    >
      {children}
    </ul>
  );
};
