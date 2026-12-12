import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap border border-transparent font-medium outline-none select-none cursor-pointer transition-colors motion-duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: { size: "default", variant: "default" },
    variants: {
      size: {
        default: "h-8 rounded-lg px-3 text-sm",
        icon: "size-8 rounded-lg",
        "icon-lg": "size-9 rounded-lg",
        "icon-sm": "size-7 rounded-md",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        lg: "h-9 rounded-lg px-3 text-sm",
        sm: "h-7 rounded-md px-2.5 text-[calc(0.8125rem*var(--text-scale))]",
        xs: "h-6 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-[color:var(--button-danger-fill,var(--destructive))] text-[color:var(--button-danger-text,var(--destructive-foreground))] hover:bg-[color:var(--button-danger-fill,var(--destructive))]/90",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        link: "text-foreground underline-offset-4 hover:underline",
        outline: "border-border/75 bg-background hover:bg-muted hover:text-foreground",
        secondary: "border-border/75 bg-transparent text-foreground hover:bg-foreground/5",
      },
    },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent outline-none cursor-pointer transition-colors motion-duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: { size: "default", variant: "default" },
    variants: {
      size: {
        default: "size-9",
        lg: "size-10",
        sm: "size-7",
        xs: "size-6 [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        outline: "border-border bg-background text-foreground hover:bg-muted",
      },
    },
  },
);

export type IconButtonVariants = VariantProps<typeof iconButtonVariants>;
