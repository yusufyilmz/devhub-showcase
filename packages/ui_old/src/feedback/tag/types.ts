import type { ReactNode } from "react";

import type { sizes, variants } from "./styles";

export interface TagProps {
  children?: ReactNode;
  className?: string;
  label?: string;
  onClick?: () => void;
  onRemove?: () => void;
  removeLabel?: string;
  selected?: boolean;
  shiny?: boolean;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
}
