import type { ReactNode } from "react";

export type SelectionActionBarProps = {
  title: string;
  detail?: string;
  icon?: ReactNode;
  action?: ReactNode;
  layout?: "inline" | "stacked";
  className?: string;
};
