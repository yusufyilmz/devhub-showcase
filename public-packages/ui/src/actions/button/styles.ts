import { cva, type VariantProps } from "class-variance-authority";

/* Appearance layers sit behind the content and use only semantic tokens. */
const appearanceLayer = cva("pointer-events-none absolute inset-0 rounded-[inherit]", {
  variants: {
    appearance: {
      aurora:
        "bg-[radial-gradient(60%_50%_at_20%_20%,color-mix(in_oklab,var(--primary)_35%,transparent),transparent),radial-gradient(50%_45%_at_80%_30%,color-mix(in_oklab,var(--accent)_var(--button-aurora-tint,30%),transparent),transparent)]",
      glass: "border border-primary/35 bg-card/30 backdrop-blur-md",
      luminous:
        "motion-luminous p-[1.8px] [mask-image:linear-gradient(white_0_0),linear-gradient(white_0_0)] [mask-clip:content-box,border-box] [mask-composite:exclude]",
      signature:
        "bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_12%,transparent),transparent)]",
    },
  },
});

/*
 * Motion presets from the Figma "Motion & interaction" board. Lift and Glow follow the motion
 * scale; Sweep runs one light pass on hover and is hidden when motion is reduced. Glow is drawn
 * by theme effects/interactions.css from data-motion="glow".
 */
const motionClass = {
  glow: "",
  lift: "motion-lift",
  none: "",
  sweep:
    "after:pointer-events-none after:absolute after:inset-0 after:-translate-x-full after:bg-[linear-gradient(100deg,transparent_30%,color-mix(in_srgb,var(--primary-foreground)_30%,transparent)_50%,transparent_70%)] after:transition-transform after:duration-[calc(var(--transition-smooth)*var(--motion-scale,1))] after:ease-(--easing-standard) after:opacity-(--motion-scale) after:content-[''] hover:after:translate-x-full motion-reduce:after:hidden",
} as const;

/* Primary and subtle are the large Studio calls to action; the other types use compact sizes. */
const studioSize = {
  lg: "min-h-[52px] gap-3 px-8 text-sm",
  md: "min-h-[46px] gap-3 px-6 text-sm",
  sm: "min-h-10 gap-3 px-4 text-sm",
  xl: "min-h-[60px] gap-3 px-8 text-sm",
} as const;

const compactSize = {
  lg: "h-9 gap-1 px-3 text-sm",
  md: "h-8 gap-1 px-3 text-sm",
  sm: "h-7 gap-1 px-2.5 text-[13px]",
  xl: "h-10 gap-1 px-4 text-sm",
} as const;

const landingSize =
  "min-h-[48px] gap-[30px] rounded-[6px] px-[20px] py-[14px] text-[12px] leading-[calc(1.25/0.875)] font-[650] no-underline transition-[transform,box-shadow] duration-200 ease-[ease] motion-reduce:transition-none [&:hover]:[box-shadow:0_7px_24px_color-mix(in_srgb,var(--primary)_15%,transparent)] [&:hover]:[transform:translateY(-2px)] motion-reduce:[&:hover]:[transform:none]";

const landingLinkSize =
  "h-8 gap-[12px] border-b-border px-3 py-[9px] text-[12px] leading-[calc(1.25/0.875)] no-underline hover:no-underline [&:hover]:text-primary";

/* Studio types keep their colour at 60% when disabled; compact types turn muted. */
const studioDisabled = "font-semibold disabled:opacity-60";
const compactDisabled =
  "font-medium disabled:border-transparent disabled:bg-muted disabled:text-muted-foreground";

export const buttonVariants = Object.assign(
  cva(
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden whitespace-nowrap rounded-lg border border-transparent select-none cursor-pointer [--motion-press-duration:var(--transition-base)] transition-[color,background-color,border-color,box-shadow,scale,translate] duration-[calc(var(--transition-base)*var(--motion-scale,1))] ease-(--easing-standard) focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
      compoundVariants: [
        {
          // A pale accent behind a light label can overwhelm the primary fill on hover.
          appearance: "aurora",
          className: "[--button-aurora-tint:10%]",
          variant: ["primary", "default"],
        },
        {
          // On filled buttons the label sits above both the primary fill and the glass tint.
          appearance: "glass",
          className:
            "text-foreground dark:text-primary-foreground supports-[color:contrast-color(currentColor)]:text-[color:contrast-color(color-mix(in_srgb,var(--card)_30%,var(--primary)))]",
          variant: ["primary", "default"],
        },
        {
          appearance: ["glass", "luminous"],
          className: "border-transparent hover:border-transparent",
        },
        ...(["sm", "md", "lg", "xl"] as const).flatMap((size) => [
          ...(["primary", "subtle"] as const).map((variant) => ({
            className: studioSize[size],
            size,
            variant,
          })),
          ...(
            ["default", "outline", "secondary", "ghost", "text", "link", "destructive"] as const
          ).map((variant) => ({ className: compactSize[size], size, variant })),
        ]),
        // Large marketing-page call to action. Listed last, so it wins over the type classes.
        {
          className: landingSize,
          size: "landing",
          variant: ["primary", "outline", "default", "secondary", "subtle"],
        },
        { className: "text-background hover:bg-primary", size: "landing", variant: "primary" },
        // A quiet second action beside the filled one.
        { className: landingLinkSize, size: "landing", variant: "link" },
      ],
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
          default: compactSize.md,
          icon: "size-8",
          "icon-lg": "size-9",
          "icon-sm": "size-7 rounded-md",
          "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
          landing: "",
          lg: "",
          md: "",
          sm: "",
          xl: "",
          xs: "h-6 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        },
        variant: {
          default: `border-primary bg-primary text-primary-foreground hover:bg-primary/90 ${compactDisabled}`,
          destructive: `border-[color:var(--button-danger-fill,var(--destructive))] bg-[color:var(--button-danger-fill,var(--destructive))] text-[color:var(--button-danger-text,var(--destructive-foreground))] hover:bg-[color:var(--button-danger-fill,var(--destructive))]/90 ${compactDisabled}`,
          ghost: `text-muted-foreground hover:bg-muted hover:text-foreground ${compactDisabled}`,
          link: `text-foreground underline-offset-4 hover:underline ${compactDisabled}`,
          outline: `border-border/75 bg-background text-foreground hover:bg-muted ${compactDisabled}`,
          primary: `border-primary bg-primary text-primary-foreground hover:bg-primary/90 ${studioDisabled}`,
          secondary: `border-border/75 bg-transparent text-foreground hover:bg-foreground/5 ${compactDisabled}`,
          subtle: `border-border/75 bg-card text-foreground hover:border-border hover:bg-muted ${studioDisabled}`,
          text: `text-muted-foreground hover:bg-foreground/5 hover:text-foreground ${compactDisabled}`,
          unstyled: "",
        },
      },
    },
  ),
  { appearanceLayer, motionClass },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export const iconButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md border border-transparent cursor-pointer transition-colors motion-duration-fast focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
