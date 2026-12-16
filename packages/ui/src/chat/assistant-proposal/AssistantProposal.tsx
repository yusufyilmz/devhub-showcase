import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Typography } from "../../typography/typography";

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
  const comparison = layout === "comparison";
  const panel = cn(
    "flex min-w-0 flex-col gap-3 rounded-xl border p-4",
    comparison && "@min-[640px]:min-h-[220px] @min-[640px]:p-6",
  );
  const copy = cn(
    "text-lg leading-[1.28] font-semibold tracking-tight text-foreground",
    comparison && "@min-[640px]:text-2xl @min-[640px]:leading-[1.2]",
  );
  const hasActions = onApply || onEdit || onDiscard;

  return (
    <article
      className={cn(
        "@container flex min-w-0 flex-col gap-3 rounded-2xl bg-card p-4 wrap-anywhere shadow-md inset-ring inset-ring-border",
        layout !== "stacked-comparison" && "sm:p-6",
        className,
      )}
      data-layout={layout}
      data-slot="assistant-proposal"
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <Typography
          as="h3"
          className="text-2xl leading-[1.2] font-semibold tracking-tight text-foreground"
          variant="inherit"
        >
          {title}
        </Typography>
        <span className="text-sm leading-normal font-medium text-primary">{status}</span>
      </header>
      {summary && (
        <Typography as="p" className="text-sm text-muted-foreground" variant="inherit">
          {summary}
        </Typography>
      )}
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
        <div className={cn("grid gap-3", comparison && "@min-[640px]:grid-cols-2")}>
          <div className={cn(panel, "border-border bg-muted/50")}>
            <span className="text-sm leading-normal font-medium text-primary">{currentLabel}</span>
            <Typography as="p" className={copy} variant="inherit">
              {currentCopy}
            </Typography>
          </div>
          <div className={cn(panel, "border-primary")}>
            <span className="text-sm leading-normal font-medium text-primary">
              {suggestedLabel}
            </span>
            <Typography as="p" className={copy} variant="inherit">
              {suggestedCopy}
            </Typography>
          </div>
        </div>
      )}
      {draftNote && (
        <Typography
          as="p"
          className="text-sm leading-normal font-medium text-primary"
          variant="inherit"
        >
          {draftNote}
        </Typography>
      )}
      {hasActions && (
        <div className="flex flex-wrap items-center gap-2">
          {onApply && (
            <Button onClick={onApply} type="button">
              Apply to draft
            </Button>
          )}
          {onEdit && (
            <Button onClick={onEdit} type="button" variant="outline">
              Edit first
            </Button>
          )}
          {onDiscard && (
            <Button onClick={onDiscard} type="button" variant="ghost">
              Discard
            </Button>
          )}
        </div>
      )}
    </article>
  );
}
