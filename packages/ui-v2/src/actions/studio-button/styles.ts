import { cva, type VariantProps } from "class-variance-authority";

/* Appearance layers sit behind the content and use only semantic tokens. */
const appearanceLayer = cva("pointer-events-none absolute inset-0 rounded-[inherit]", {
  variants: {
    appearance: {
      aurora:
        "bg-[linear-gradient(115deg,color-mix(in_srgb,var(--primary)_80%,transparent),color-mix(in_srgb,var(--accent)_60%,transparent),color-mix(in_srgb,var(--primary)_80%,transparent))] opacity-90",
      glass:
        "bg-background/40 backdrop-blur-sm [background-image:linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_10%,transparent),transparent)]",
      luminous: "shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--primary)_40%,transparent)]",
      signature:
        "bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_12%,transparent),transparent)]",
    },
  },
});

export const studioButtonVariants = Object.assign(
  cva(
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-md border border-transparent font-medium outline-none select-none cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
      defaultVariants: { appearance: "classic", size: "md", variant: "primary" },
      variants: {
        appearance: {
          aurora: "",
          classic: "",
          glass: "",
          luminous: "",
          signature: "",
        },
        size: {
          lg: "h-9 gap-2 px-4 text-sm",
          md: "h-8 gap-2 px-3 text-sm",
          sm: "h-7 gap-1 px-2.5 text-xs",
          xl: "h-11 gap-2 px-5 text-base",
        },
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-[color:var(--button-danger-fill,var(--destructive))] text-[color:var(--button-danger-text,var(--destructive-foreground))] hover:bg-[color:var(--button-danger-fill,var(--destructive))]/90",
          ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
          link: "px-0 text-primary underline-offset-4 hover:underline",
          outline: "border-border bg-background text-foreground hover:bg-muted",
          primary: "bg-primary text-primary-foreground hover:bg-primary/90",
          secondary: "border-border bg-transparent text-foreground hover:bg-foreground/5",
          subtle: "bg-muted text-foreground hover:bg-foreground/10",
          text: "px-1 text-foreground hover:underline",
          unstyled: "",
        },
      },
    },
  ),
  { appearanceLayer },
);

export type StudioButtonVariants = VariantProps<typeof studioButtonVariants>;
