import { shellWidthClassName } from "../../layout/page/shell-layout";

/** DevHub landing layout tokens → Tailwind (shared across marketing sections). */
export const landingContainerClassName = shellWidthClassName;

export const landingEyebrowClassName =
  "flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-muted-foreground [&>span:first-child]:size-[5px] [&>span:first-child]:shrink-0 [&>span:first-child]:rounded-full [&>span:first-child]:bg-current [&>span:first-child]:shadow-[0_0_12px_color-mix(in_srgb,var(--primary)_50%,transparent)]";

export const landingSectionIntroClassName = "grid min-w-0 gap-3";
