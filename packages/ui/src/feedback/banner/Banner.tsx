/** Adapted from Once UI (MIT). Copyright (c) 2024-2025 Once UI. */

import { cn } from "cn";

import { bannerClassName } from "./styles";
import type { BannerOptions } from "./types";

const tones = {
  default: undefined,
  error: "border-destructive/25 bg-destructive/5",
  info: "border-info/25 bg-info/5",
  success: "border-success/25 bg-success/5",
};

export function Banner({ children, className, tone = "default" }: BannerOptions) {
  return (
    <div className={bannerClassName(cn(tones[tone], className))} data-tone={tone}>
      {children}
    </div>
  );
}
