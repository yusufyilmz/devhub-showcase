import type { ComponentProps, ReactNode } from "react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type AssistantFeedbackItemProps = Omit<ComponentProps<"li">, "children"> & {
  /** Name of the section the feedback is about, such as "Summary". */
  field: string;
  issue: ReactNode;
  recommendation: ReactNode;
  /** `needs-input` asks the person for facts or a decision; `supported` is an improvement they can review. */
  resolution?: "needs-input" | "supported";
  resolutionLabel?: ReactNode;
  /** Link to a separate editor when no inline edit callback is supplied. */
  editHref?: string;
  editLabel?: ReactNode;
  /** Set false to hide the edit action. */
  showEditAction?: boolean;
  onEdit?: () => void;
};

/**
 * One piece of feedback about a section of the draft: what the issue is, what to do about it,
 * and whether the person needs to act or can review a suggested edit.
 */
export function AssistantFeedbackItem({
  field,
  issue,
  recommendation,
  resolution = "needs-input",
  resolutionLabel,
  editHref,
  editLabel = `Open editor to review ${field.toLowerCase()}`,
  showEditAction = true,
  onEdit,
  className,
  ...props
}: AssistantFeedbackItemProps) {
  const needsInput = resolution === "needs-input";
  const action = onEdit
    ? { onClick: onEdit, type: "button" as const }
    : editHref
      ? { href: editHref }
      : undefined;

  return (
    <li
      className={cn(
        "flex min-w-0 flex-col gap-2 rounded-xl wrap-anywhere bg-card p-4 shadow-xs inset-ring inset-ring-border",
        className,
      )}
      data-resolution={resolution}
      data-slot="assistant-feedback-item"
      {...props}
    >
      <span className="text-lg leading-tight font-semibold text-foreground">{field}</span>
      <Typography
        as="p"
        className="text-sm leading-tight font-semibold text-foreground"
        variant="inherit"
      >
        {issue}
      </Typography>
      <Typography as="p" className="text-sm leading-normal text-foreground" variant="inherit">
        {recommendation}
      </Typography>
      <Typography as="p" color="muted" variant="small">
        {resolutionLabel ?? (needsInput ? "Needs your facts or decision" : "Supported improvement")}
      </Typography>
      {showEditAction && action && (
        <div>
          <Button
            className="h-auto min-h-8 max-w-full whitespace-normal"
            {...action}
            variant="outline"
          >
            {editLabel}
          </Button>
        </div>
      )}
    </li>
  );
}
