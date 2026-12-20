import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

const icons = {
  danger: CircleAlert,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
} as const;

const iconTones = {
  danger: "bg-destructive/15 text-destructive-text",
  info: "bg-status-info/15 text-status-info-icon dark:text-status-info",
  success: "bg-status-success/15 text-status-success-icon dark:text-status-success",
  warning: "bg-warning/20 text-warning-text",
} as const;

export const toastVariants = cva(
  "relative flex w-full gap-s rounded-xl border border-border bg-card text-card-foreground",
  {
    defaultVariants: { presentation: "inline", type: "info" },
    variants: {
      presentation: {
        compact: "min-h-8.5 items-center ps-(--spacing-sm) pe-1.5 py-0.5 shadow-lg",
        inline: "items-start p-sm shadow-md",
        toast: "items-start p-sm shadow-lg",
      },
      type: {
        danger: "",
        info: "",
        success: "",
        warning: "",
      },
    },
  },
);

export type ToastVariants = VariantProps<typeof toastVariants>;

export type ToastProps = Omit<ComponentProps<"div">, "title"> &
  ToastVariants & {
    /** Short heading that names the outcome. */
    title: ReactNode;
    /** Supporting sentence for inline and floating toast presentations. */
    description?: ReactNode;
    /** Hides the description while keeping the title. */
    showDescription?: boolean;
    /** Adds a dismiss button. Pass onClose to handle it. */
    showClose?: boolean;
    /** Called when the dismiss button is pressed. */
    onClose?: () => void;
    /** Accessible name for the dismiss button. */
    closeLabel?: string;
  };

/**
 * A message about an outcome, shown inline or as a toast. The icon and the title
 * carry the type, so colour is never the only signal.
 */
export function Toast({
  className,
  type = "info",
  presentation = "inline",
  title,
  description,
  showDescription = true,
  showClose = false,
  onClose,
  closeLabel = "Dismiss",
  ...props
}: ToastProps) {
  const Icon = icons[type ?? "info"];
  const isDanger = type === "danger";
  const compact = presentation === "compact";

  return (
    <div
      className={cn(toastVariants({ presentation, type }), className)}
      data-presentation={presentation}
      data-slot="toast"
      data-type={type}
      role={isDanger ? "alert" : "status"}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-md",
          iconTones[type ?? "info"],
          compact && "size-4 bg-transparent",
        )}
        data-slot="toast-icon"
      >
        <Icon className="size-4" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Typography
          as="p"
          className={cn(
            "wrap-anywhere",
            compact ? "text-sm leading-4.5" : "text-base leading-5.25 font-medium",
          )}
          data-slot="toast-title"
          variant="inherit"
        >
          {title}
        </Typography>
        {!compact && showDescription && description ? (
          <Typography
            as="p"
            className="text-muted-foreground text-xs leading-4 wrap-anywhere"
            variant="inherit"
          >
            {description}
          </Typography>
        ) : null}
      </div>
      {showClose ? (
        <Button
          aria-label={closeLabel}
          className={cn(
            "grid size-7 shrink-0 cursor-pointer place-items-center text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-ring",
            compact ? "rounded-md" : "rounded-lg",
          )}
          data-slot="toast-dismiss"
          onClick={onClose}
          type="button"
          unstyled
        >
          <X aria-hidden="true" className="size-4" />
        </Button>
      ) : null}
    </div>
  );
}
