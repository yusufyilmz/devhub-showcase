import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";

export type AssistantFeedbackItemProps = Omit<ComponentProps<"li">, "children"> & {
  /** Name of the section the feedback is about, such as "Summary". */
  field: string;
  issue: ReactNode;
  recommendation: ReactNode;
  /** `needs-input` asks the person for facts or a decision; `supported` is an improvement they can review. */
  resolution?: "needs-input" | "supported";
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
  showEditAction = true,
  onEdit,
  className,
  ...props
}: AssistantFeedbackItemProps) {
  const needsInput = resolution === "needs-input";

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
        {needsInput ? "Needs your facts or decision" : "Supported improvement"}
      </Typography>
      {showEditAction && onEdit && (
        <div>
          <Button
            className="h-auto min-h-8 max-w-full whitespace-normal"
            onClick={onEdit}
            type="button"
            variant="outline"
          >
            Open editor to review {field.toLowerCase()}
          </Button>
        </div>
      )}
    </li>
  );
}
