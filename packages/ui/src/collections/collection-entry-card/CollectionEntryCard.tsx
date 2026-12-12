import type { ReactNode } from "react";

import { ActionGroup } from "../../actions/action-group";
import { Card } from "../../cards/card";
import { cn } from "../../theme/cn";
import { Typography } from "../../typography/typography";

export type CollectionEntryCardProps = {
  title: ReactNode;
  media?: ReactNode;
  content?: ReactNode;
  metadata?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  elevated?: boolean;
  /** Flush artwork for the original gallery and card layouts. */
  flush?: boolean;
};

/** A display-only entry. The host owns routes, status, permissions and mutations. */
export function CollectionEntryCard({
  title,
  media,
  content,
  metadata,
  status,
  actions,
  elevated,
  flush = false,
}: CollectionEntryCardProps) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl",
        !flush && "gap-sm border-0 p-sm inset-ring inset-ring-border/75",
      )}
      layout="custom"
      type={elevated ? "elevated" : "default"}
    >
      {media != null && (
        <div
          className={cn(
            flush
              ? "aspect-[3/2] [&>[data-slot=media]]:rounded-none"
              : "aspect-[41/26] rounded-3xl bg-card p-md shadow-lg [&>*]:rounded-2xl [&>*]:overflow-hidden",
            "w-full overflow-hidden [&>img]:size-full [&>img]:object-cover [&>[data-slot=media]]:size-full [&_[data-slot=media]>img]:size-full [&_[data-slot=media]>img]:rounded-none",
          )}
          data-slot="collection-media"
        >
          {media}
        </div>
      )}
      <div className={cn("grid min-w-0 flex-1 content-start gap-xs", flush && "px-md py-sm")}>
        {typeof status === "string" ? (
          <span className="text-xs font-medium text-primary">{status}</span>
        ) : (
          status
        )}
        <Typography
          as="h3"
          className={cn(
            "min-w-0 font-semibold wrap-anywhere text-foreground",
            !flush && "text-2xl leading-[1.2] tracking-tight",
          )}
          variant="inherit"
        >
          {title}
        </Typography>
        {metadata != null && (
          <div
            className={cn(
              "text-sm wrap-anywhere text-muted-foreground",
              !flush && "font-mono leading-[1.5]",
            )}
          >
            {metadata}
          </div>
        )}
        {content}
      </div>
      {actions != null && (
        <ActionGroup className={cn("mt-auto", flush ? "px-md pb-md" : "gap-xs")}>
          {actions}
        </ActionGroup>
      )}
    </Card>
  );
}
