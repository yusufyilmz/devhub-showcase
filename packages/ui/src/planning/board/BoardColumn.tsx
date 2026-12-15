import type { ReactNode } from "react";

import { ArrowDown, Plus } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";
import { Tag, type TagProps } from "../../feedback/tag";
import { Separator } from "../../layout/separator";
import { Typography } from "../../typography/typography";
import { BoardComposer } from "./BoardControls";

export type BoardColumnState =
  | "filled"
  | "empty"
  | "loading"
  | "creating"
  | "creating-empty"
  | "drop-target";

export type BoardColumnProps = {
  className?: string;
  layout?: "standard" | "compact" | "detailed";
  count?: number;
  status?: TagProps["variant"];
  /** Column name, such as "Doing". */
  title: string;
  /** The host controls creation, drop feedback and the return to filled or empty. */
  state?: BoardColumnState;
  /** Board cards, shown in filled and creating states. */
  children?: ReactNode;
  /** Adds a card to this column. The host opens the form or saves it. */
  onAddCard?: () => void;
  /** Receives the trimmed title from the inline composer. */
  onCreateCard?: (title: string) => void;
  onCancelCreate?: () => void;
};

/** One column of a board. It lists its cards and offers an add-card control. */
export function BoardColumn({
  className,
  count,
  status,
  layout = "standard",
  title,
  state = "filled",
  children,
  onAddCard,
  onCreateCard,
  onCancelCreate,
}: BoardColumnProps) {
  const compact = layout === "compact";
  const creating = state === "creating" || state === "creating-empty";
  const showCards = state === "filled" || state === "creating";
  return (
    <section
      aria-busy={state === "loading"}
      className={cn(
        "flex max-w-full flex-col gap-s rounded-xl ring-1 ring-inset p-sm text-foreground shadow-lg wrap-anywhere",
        state === "drop-target" ? "ring-primary" : "ring-border",
        compact ? "w-64 bg-background" : "w-[284px] bg-muted",
        className,
      )}
      data-layout={layout}
      data-slot="board-column"
      data-state={state}
    >
      <header className="flex items-center justify-between gap-xs">
        <h3 className="flex min-w-0">
          <Tag
            className="h-auto min-h-5.5 whitespace-normal"
            label={title}
            size="s"
            variant={status ?? (compact ? "neutral" : "info")}
          />
        </h3>
        {state === "loading" ? (
          <Badge aria-hidden variant="outline">
            …
          </Badge>
        ) : (
          count !== undefined && <Badge variant="outline">{count}</Badge>
        )}
      </header>
      <Separator />
      {showCards && children != null ? <div className="flex flex-col gap-s">{children}</div> : null}
      {state === "empty" ? (
        <Typography as="p" color="muted" variant="small" weight="medium">
          No cards yet. Move one here or add a card.
        </Typography>
      ) : null}
      {state === "loading" ? (
        <Typography as="p" color="muted" role="status" variant="small" weight="medium">
          Loading cards…
        </Typography>
      ) : null}
      {creating && <BoardComposer onCancelCreate={onCancelCreate} onCreateCard={onCreateCard} />}
      {state === "drop-target" && (
        <Typography
          as="p"
          className={cn(
            "flex flex-col items-center justify-center gap-xs rounded-lg border border-dashed border-primary bg-card p-sm motion-safe:motion-fade",
            compact ? "min-h-18" : "min-h-[77px]",
          )}
          color="primary"
          role="status"
          variant="small"
          weight="medium"
        >
          <ArrowDown aria-hidden className="size-4" />
          Drop card here
        </Typography>
      )}
      {(state === "filled" || state === "empty") && onAddCard && (
        <Button
          aria-label="Add card"
          className="self-start"
          onClick={onAddCard}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <Plus aria-hidden />
        </Button>
      )}
    </section>
  );
}

/** Compatibility for existing imports. New boards use layout="compact". */
export type TrelloListColumnProps = Omit<
  BoardColumnProps,
  "state" | "layout" | "onCreateCard" | "onCancelCreate"
>;

export function TrelloListColumn(props: TrelloListColumnProps) {
  return <BoardColumn {...props} layout="compact" />;
}
