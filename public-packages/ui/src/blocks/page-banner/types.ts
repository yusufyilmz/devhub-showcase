import type { ReactNode } from "react";

export type PageBannerProps = {
  actions?: ReactNode;
  children?: ReactNode;
  description: string;
  eyebrow: string;
  title: string;
};
