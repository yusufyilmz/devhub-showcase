import type { ReactNode } from "react";

export type BannerOptions = {
  children: ReactNode;
  className?: string;
  tone?: "default" | "info" | "success" | "error";
};
