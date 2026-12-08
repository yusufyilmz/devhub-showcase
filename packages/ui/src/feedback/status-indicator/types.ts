import type { colors, sizes } from "./styles";

export interface StatusIndicatorProps {
  ariaLabel?: string;
  color?: keyof typeof colors;
  decorative?: boolean;
  label?: string;
  size?: keyof typeof sizes;
}
