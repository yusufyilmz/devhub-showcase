import type { ReactNode } from "react";

export interface PageHeaderCompositionProps {
  actions?: ReactNode;
  breadcrumb?: ReactNode;
  children?: ReactNode;
  className?: string;
  heading?: {
    description?: string;
    eyebrow?: string;
    level?: 1 | 2 | 3;
    title: string;
  };
  variant: "composition";
}

export type PageHeaderProps =
  | { subtitle: string; title: string; variant?: "centered" }
  | PageHeaderCompositionProps;
