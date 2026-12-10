import { cva } from "class-variance-authority";

export const iconButtonVariants = cva(
  "ui-icon-button [&.profile-menu-trigger[data-state='open']]:border-primary inline-flex items-center justify-center rounded-lg border border-transparent text-sm font-medium motion-safe:transition-colors motion-safe:duration-150 outline-none pointer-coarse:min-h-11 pointer-coarse:min-w-11 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:border-transparent disabled:bg-muted disabled:text-muted-foreground disabled:opacity-55 disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "size-10",
        icon: "size-10",
        lg: "size-11",
        sm: "size-9",
      },
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground hover:bg-primary/90 data-[surface=portfolio]:border-border/75 data-[surface=portfolio]:bg-card data-[surface=portfolio]:text-card-foreground data-[surface=portfolio]:hover:border-border data-[surface=portfolio]:hover:bg-muted",
        destructive:
          "border-[color:var(--button-danger-fill,var(--destructive))] bg-[color:var(--button-danger-fill,var(--destructive))] text-[color:var(--button-danger-text,var(--destructive-foreground))] hover:bg-[color:var(--button-danger-fill,var(--destructive))]/90 focus-visible:outline-destructive",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
        link: "text-foreground underline-offset-4 hover:underline",
        outline: "border-border/75 bg-background text-foreground hover:bg-muted",
        secondary: "border-border/75 bg-transparent text-foreground hover:bg-foreground/5",
      },
    },
  },
);

export const styledIconButtonStyles = {
  classes:
    "relative motion-safe:transition-[color,background-color,border-color,box-shadow,scale,translate] motion-safe:duration-150",
  classes2: "border",
  classes3: "fixed end-8 bottom-8 z-50 size-14 shadow-2xl",
  classes4: "motion-safe:hover:-translate-y-0.5",
  classes5: "motion-safe:hover:scale-105",
  classes6: "hover:shadow-lg [--notification-tone:var(--primary)]",
  classes7: "motion-safe:animate-pulse shadow-lg [--notification-tone:var(--primary)]",
  element1:
    "absolute -end-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-medium text-destructive-foreground",
} as const;

export const colorSchemeClasses = {
  default: {
    default: "text-muted-foreground hover:bg-accent hover:text-foreground",
    filled: "bg-accent text-accent-foreground hover:bg-accent/90",
    ghost: "text-muted-foreground hover:bg-accent",
    outlined: "border-border text-foreground hover:bg-accent",
  },
  error: {
    default: "text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
    filled:
      "bg-[color:var(--button-danger-fill,var(--destructive))] text-[color:var(--button-danger-text,var(--destructive-foreground))] hover:bg-[color:var(--button-danger-fill,var(--destructive))]/90",
    ghost: "text-destructive hover:bg-destructive/10",
    outlined: "border-destructive text-destructive hover:bg-destructive/10",
  },
  info: {
    default: "text-muted-foreground hover:bg-info/10 hover:text-info",
    filled: "bg-info text-info-foreground hover:bg-info/90",
    ghost: "text-info hover:bg-info/10",
    outlined: "border-info text-info hover:bg-info/10",
  },
  primary: {
    default: "text-muted-foreground hover:bg-primary/10 hover:text-primary",
    filled: "bg-primary text-primary-foreground hover:bg-primary/90",
    ghost: "text-primary hover:bg-primary/10",
    outlined: "border-primary text-primary hover:bg-primary/10",
  },
  secondary: {
    default: "text-muted-foreground hover:bg-secondary/10 hover:text-secondary",
    filled: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    ghost: "text-secondary hover:bg-secondary/10",
    outlined: "border-secondary text-secondary hover:bg-secondary/10",
  },
  success: {
    default: "text-muted-foreground hover:bg-success/10 hover:text-success-text",
    filled: "bg-success text-success-foreground hover:bg-success/90",
    ghost: "text-success-text hover:bg-success/10",
    outlined: "border-success text-success-text hover:bg-success/10",
  },
  warning: {
    default: "text-muted-foreground hover:bg-warning/10 hover:text-warning-text",
    filled: "bg-warning text-warning-foreground hover:bg-warning/90",
    ghost: "text-warning-text hover:bg-warning/10",
    outlined: "border-warning text-warning-text hover:bg-warning/10",
  },
};
