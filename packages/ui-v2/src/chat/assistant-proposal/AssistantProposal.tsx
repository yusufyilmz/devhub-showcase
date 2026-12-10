import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";

export type AssistantProposalLayout = "comparison" | "stacked-comparison" | "review-content";

export type AssistantProposalProps = Omit<ComponentProps<"article">, "title"> & {
  title?: ReactNode;
  /** Status badge, such as "Not applied". */
  status?: ReactNode;
  summary?: ReactNode;
  /** Facts the person must confirm before the change can be applied. */
  facts?: readonly string[];
  currentLabel?: ReactNode;
  currentCopy?: ReactNode;
  suggestedLabel?: ReactNode;
  suggestedCopy?: ReactNode;
  /** Reassurance line, such as "Nothing is published or saved automatically." */
  draftNote?: ReactNode;
  /** `comparison` puts both copies side by side; `stacked-comparison` stacks them; `review-content` shows `reviewContent`. */
  layout?: AssistantProposalLayout;
  /** Replaces the copy comparison when `layout` is `review-content`. */
  reviewContent?: ReactNode;
  /** Each action shows when its handler is given. */
  onApply?: () => void;
  onEdit?: () => void;
  onDiscard?: () => void;
};

/**
 * A change the assistant suggests for the draft. It shows the current and suggested copy, the
 * facts to confirm and the choices to apply, edit or discard. It never saves on its own.
 */
export function AssistantProposal({
  title = "Proposed change",
  status = "Not applied",
  summary,
  facts = [],
  currentLabel = "Now",
  currentCopy,
  suggestedLabel = "Suggested",
  suggestedCopy,
  draftNote,
  layout = "comparison",
  reviewContent,
  onApply,
  onEdit,
  onDiscard,
  className,
  ...props
}: AssistantProposalProps) {
  const hasActions = onApply || onEdit || onDiscard;

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs",
        className,
      )}
      data-layout={layout}
      data-slot="assistant-proposal"
      {...props}
    >
      <header className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <Badge variant="outline">{status}</Badge>
      </header>
      {summary && <p className="text-sm text-muted-foreground">{summary}</p>}
      {facts.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">Facts to confirm</span>
          <ul className="flex flex-wrap gap-2">
            {facts.map((fact) => (
              <li
                className="rounded-full border border-border px-2.5 py-0.5 text-xs text-foreground"
                key={fact}
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      )}
      {layout === "review-content" ? (
        reviewContent
      ) : (
        <div className={cn("grid gap-3", layout === "comparison" && "md:grid-cols-2")}>
          <div className="flex flex-col gap-1 rounded-xl bg-muted/50 p-3">
            <span className="text-xs font-medium text-muted-foreground">{currentLabel}</span>
            <p className="text-sm text-foreground">{currentCopy}</p>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border border-primary/30 p-3">
            <span className="text-xs font-medium text-primary">{suggestedLabel}</span>
            <p className="text-sm text-foreground">{suggestedCopy}</p>
          </div>
        </div>
      )}
      {draftNote && <p className="text-xs text-muted-foreground">{draftNote}</p>}
      {hasActions && (
        <div className="flex flex-wrap items-center gap-2">
          {onApply && (
            <Button onClick={onApply} size="sm" type="button">
              Apply to draft
            </Button>
          )}
          {onEdit && (
            <Button onClick={onEdit} size="sm" type="button" variant="outline">
              Edit first
            </Button>
          )}
          {onDiscard && (
            <Button onClick={onDiscard} size="sm" type="button" variant="ghost">
              Discard
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
