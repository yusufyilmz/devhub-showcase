import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { X } from "lucide-react";

export const tagVariants = cva(
  "inline-flex max-w-full items-center gap-1 rounded-full border border-transparent font-medium whitespace-nowrap",
  {
    defaultVariants: { size: "s", variant: "neutral" },
    variants: {
      size: {
        l: "h-7 px-3 text-sm leading-5",
        m: "h-6 px-2.5 text-sm leading-5",
        s: "h-5 px-2 text-xs leading-4",
      },
      variant: {
        brand: "bg-primary/10 text-primary",
        danger: "bg-destructive/15 text-destructive-text",
        info: "bg-info/15 text-foreground",
        neutral: "bg-muted text-foreground",
        success: "bg-success/15 text-foreground",
        warning: "bg-warning/20 text-foreground",
      },
    },
  },
);

export type TagVariants = VariantProps<typeof tagVariants>;

export type TagProps = Omit<ComponentProps<"span">, "children"> &
  TagVariants & {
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
  selected,
  shiny = false,
  size = "s",
  variant = "neutral",
  ...props
}: TagProps) {
  const content = <span className="min-w-0 wrap-anywhere">{label}</span>;

  return (
    <span
      className={cn(
        tagVariants({ size, variant }),
        selected === false && "bg-transparent text-muted-foreground border-border",
        onClick && "cursor-pointer motion-press",
        className,
      )}
      data-shiny={shiny || undefined}
      data-slot="tag"
      data-variant={variant}
      {...props}
    >
      {onClick ? (
        <button
          aria-pressed={selected}
          className="min-w-0 cursor-pointer rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring"
          onClick={onClick}
          type="button"
        >
          {content}
        </button>
      ) : (
        content
      )}
      {onRemove ? (
        <button
          aria-label={removeLabel ?? `Remove ${typeof label === "string" ? label : "tag"}`}
          className="grid size-4 shrink-0 cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-ring"
          onClick={onRemove}
          type="button"
        >
          <X aria-hidden="true" className="size-3" />
        </button>
      ) : null}
    </span>
  );
}
