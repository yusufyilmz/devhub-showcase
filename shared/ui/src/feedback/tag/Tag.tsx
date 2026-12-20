import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";

export const tagVariants = cva(
  "inline-flex max-w-full items-center gap-s rounded-full border font-medium whitespace-nowrap shadow-sm",
  {
    defaultVariants: { size: "s", variant: "neutral" },
    variants: {
      size: {
        l: "h-8.5 px-sm text-sm leading-5",
        m: "h-6.5 px-s text-xs leading-4",
        s: "h-5.5 px-1.5 text-xs leading-4",
      },
      variant: {
        brand: "border-primary bg-primary/10 text-foreground",
        danger: "border-destructive bg-destructive/10 text-foreground",
        info: "border-status-info bg-status-info/10 text-foreground",
        neutral: "border-border bg-muted text-foreground",
        success: "border-status-success bg-status-success/10 text-foreground",
        warning: "border-warning bg-warning/10 text-foreground",
      },
    },
  },
);

export type TagVariants = VariantProps<typeof tagVariants>;

export type TagProps = Omit<ComponentProps<"span">, "children"> &
  TagVariants & {
    /** Chips keep a fixed height and expose selection and keyboard focus. */
    presentation?: "tag" | "chip";
    /** Preview the focus ring without moving browser focus. */
    focused?: boolean;
    /** Visible text of the tag. */
    label: ReactNode;
    /** Makes the label a button. Use only when the tag is an action, such as a filter. */
    onClick?: () => void;
    /** Shows a remove button. Use only when the tag can be removed. */
    onRemove?: () => void;
    /** Accessible name for the remove button. Defaults to "Remove <label>". */
    removeLabel?: string;
    /** Pressed state for a clickable, toggleable tag. */
    selected?: boolean;
    /** Adds the shiny highlight used for featured tags. Decorative only. */
    shiny?: boolean;
  };

/** A short label for a category, skill or attribute. Colour always comes with its text. */
export function Tag({
  className,
  label,
  onClick,
  onRemove,
  removeLabel,
  presentation = "tag",
  focused = false,
  selected = presentation === "chip" ? true : undefined,
  shiny = false,
  size = presentation === "chip" ? "m" : "s",
  variant = presentation === "chip" && selected ? "brand" : "neutral",
  ...props
}: TagProps) {
  const chip = presentation === "chip";
  const content = <span className="min-w-0 wrap-anywhere">{label}</span>;

  return (
    <span
      className={cn(
        tagVariants({ size: chip ? (size ?? "m") : size, variant }),
        chip && "h-6 text-xs leading-4",
        "has-[button]:min-h-6",
        focused && "ring-2 ring-ring ring-offset-2 ring-offset-background",
        selected === false && "bg-transparent",
        selected === false && (variant === "neutral" || variant == null) && "text-muted-foreground",
        selected !== undefined && "transition-colors motion-duration-fast",
        onClick && "cursor-pointer motion-press",
        shiny &&
          "motion-shine after:bg-linear-100 after:from-36% after:from-transparent after:via-current/28 after:to-64% after:to-transparent",
        className,
      )}
      data-presentation={presentation}
      data-shiny={shiny || undefined}
      data-slot="tag"
      data-variant={variant}
      {...props}
    >
      {onClick ? (
        <Button
          aria-pressed={selected}
          className="min-h-6 min-w-6 cursor-pointer rounded-full px-1 focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring"
          onClick={onClick}
          type="button"
          unstyled
        >
          {content}
        </Button>
      ) : (
        content
      )}
      {onRemove ? (
        <Button
          aria-label={removeLabel ?? `Remove ${typeof label === "string" ? label : "tag"}`}
          className="-me-1 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring"
          onClick={onRemove}
          type="button"
          unstyled
        >
          <X aria-hidden="true" className="size-3" />
        </Button>
      ) : null}
    </span>
  );
}
