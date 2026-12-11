import type { ComponentProps, ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";

const icons = {
  danger: CircleAlert,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
} as const;

const iconTones = {
  danger: "bg-destructive/15 text-destructive-text",
  info: "bg-info/15 text-info",
  success: "bg-success/15 text-success",
  warning: "bg-warning/20 text-warning",
} as const;

export const feedbackVariants = cva(
  "relative flex w-full items-start gap-s rounded-xl border border-border bg-card p-sm text-card-foreground",
  {
    defaultVariants: { presentation: "inline", type: "info" },
    variants: {
      presentation: {
        inline: "shadow-xs",
        toast: "shadow-lg",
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

export type FeedbackVariants = VariantProps<typeof feedbackVariants>;

export type FeedbackProps = Omit<ComponentProps<"div">, "title"> &
  FeedbackVariants & {
    /** Short heading that names the outcome. */
    title: ReactNode;
    /** Supporting sentence. Hidden when showDescription is false. */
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
export function Feedback({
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
}: FeedbackProps) {
  const Icon = icons[type ?? "info"];
  const isDanger = type === "danger";

  return (
    <div
      className={cn(feedbackVariants({ presentation, type }), className)}
      data-presentation={presentation}
      data-slot="feedback"
      data-type={type}
      role={isDanger ? "alert" : "status"}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-md",
          iconTones[type ?? "info"],
        )}
        data-slot="feedback-icon"
      >
        <Icon className="size-4" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="font-medium text-sm leading-[18px]" data-slot="feedback-title">
          {title}
        </p>
        {showDescription && description ? (
          <p className="text-muted-foreground text-sm leading-[18px]">{description}</p>
        ) : null}
      </div>
      {showClose ? (
        <button
          aria-label={closeLabel}
          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          data-slot="feedback-dismiss"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      ) : null}
    </div>
  );
}
