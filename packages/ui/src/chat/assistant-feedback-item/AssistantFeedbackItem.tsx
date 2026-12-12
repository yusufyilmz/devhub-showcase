import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";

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
        "flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs",
        className,
      )}
      data-resolution={resolution}
      data-slot="assistant-feedback-item"
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-foreground">{field}</span>
        <Badge variant={needsInput ? "outline" : "default"}>
          {needsInput ? "Needs your facts or decision" : "Supported improvement"}
        </Badge>
      </div>
      <p className="text-sm text-foreground">{issue}</p>
      <p className="text-sm text-muted-foreground">{recommendation}</p>
      {showEditAction && onEdit && (
        <div>
          <Button onClick={onEdit} size="sm" type="button" variant="outline">
            Open editor to review {field.toLowerCase()}
          </Button>
        </div>
      )}
    </li>
  );
}
