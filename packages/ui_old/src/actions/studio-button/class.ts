import type { StudioButtonSize } from "./types";

const studioButtonBase =
  "inline-flex items-center justify-center gap-sm rounded-lg border text-sm font-semibold no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60 aria-disabled:opacity-60 motion-safe:transition-colors";

const studioButtonSizeClasses: Record<StudioButtonSize, string> = {
  lg: "min-h-[52px] px-xl py-sm",
  md: "min-h-[46px] px-lg py-sm",
  sm: "min-h-10 px-md py-2 pointer-coarse:min-h-11",
  xl: "min-h-[60px] px-xl py-sm",
};

const studioButtonVariants = {
  primary:
    "border-primary bg-primary text-primary-foreground hover:bg-primary/90 active:border-primary active:bg-foreground active:text-background",
  subtle: "border-border/75 bg-card text-foreground hover:border-border hover:bg-muted",
};

export function getStudioButtonClass(
  variant: keyof typeof studioButtonVariants,
  size: StudioButtonSize,
) {
  return `${studioButtonBase} ${studioButtonSizeClasses[size]} ${studioButtonVariants[variant]}`;
}

/** Studio looks as plain class strings, for links and section styles that are not buttons. */
export const studioButtonClass = {
  primary: getStudioButtonClass("primary", "md"),
  subtle: getStudioButtonClass("subtle", "md"),
} as const;
