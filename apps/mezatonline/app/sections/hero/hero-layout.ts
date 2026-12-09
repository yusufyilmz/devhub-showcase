import { landingContainerClassName } from "../shared/landing-layout";

export const heroGridClassName =
  "relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-[4.375rem] lg:py-[5.625rem]";

export const heroShellClassName = `${landingContainerClassName} ${heroGridClassName}`;

export const heroTitleClassName =
  "m-0 font-display text-balance wrap-anywhere text-[clamp(2.75rem,6.2vw,5.625rem)] font-medium leading-[1.02] tracking-[-0.065em] [&_span]:text-foreground/80 [&_span]:text-primary";

export const heroDescriptionClassName =
  "max-w-[26.25rem] text-[15px] leading-[1.9] text-muted-foreground";

export const heroActionsClassName = "flex flex-wrap items-center gap-6 sm:gap-[1.625rem]";

export const heroNotesClassName =
  "flex flex-wrap gap-5 text-[10px] text-muted-foreground [&_i]:mr-1.5 [&_i]:not-italic [&_i]:text-primary";
