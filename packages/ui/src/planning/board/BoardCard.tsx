import { ArrowRightLeft, MessageSquare, Paperclip } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Avatar } from "../../feedback/avatar";
import { Badge } from "../../feedback/badge";
import { Progress } from "../../feedback/progress";
import { Checkbox } from "../../forms/checkbox";
import { Label } from "../../forms/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { Typography } from "../../typography/typography";
import { BoardMove } from "./BoardControls";

export type BoardCardState = "default" | "focused" | "moving" | "move-open" | "hover" | "selected";

export type BoardCardProps = {
  className?: string;
  /** Enables the decorative sweep on hover. */
  shimmer?: boolean;
  /** Supply a handler to make the card selectable. Keep selection in the host. */
  onSelectedChange?: (selected: boolean) => void;
  layout?: "standard" | "compact" | "detailed";
  assignee?: { name: string; initials: string; src?: string };
  attachmentCount?: number;
  commentCount?: number;
  /** Card title. */
  title: string;
  /** Secondary line, such as the due date and comment count. */
  meta?: string;
  /** Short, distinct category names. */
  labels?: readonly string[];
  /** Due date formatted by the host in the viewer's time zone. */
  due?: string;
  checklist?: readonly { id: string; title: string; checked: boolean }[];
  /** Omit for a read-only checklist. */
  onChecklistChange?: (itemId: string, checked: boolean) => void;
  /** Include the current list in moveTargets to show its disabled row. */
  currentColumnId?: string;
  moveTargets?: readonly { id: string; title: string }[];
  onMove?: (columnId: string) => void;
  /** Focused shows a ring; moving shows the lifted pickup preview. */
  state?: BoardCardState;
};

const stateClasses: Record<BoardCardState, string> = {
  default: "border-border/75 hover:border-ring",
  focused: "border-ring ring-2 ring-ring",
  hover: "border-ring",
  "move-open": "border-border",
  // Keep the text readable during pickup.
  moving: "border-primary/60 bg-card/60 shadow-lg",
  selected: "border-ring bg-muted",
};

/** One board task. The host owns the checklist, column order and persistence. */
export function BoardCard({
  className,
  shimmer = true,
  onSelectedChange,
  title,
  meta,
  labels = [],
  due,
  checklist = [],
  onChecklistChange,
  moveTargets = [],
  assignee,
  attachmentCount,
  commentCount,
  currentColumnId,
  onMove,
  layout = "standard",
  state = "default",
}: BoardCardProps) {
  const compact = layout === "compact";
  const canMove = onMove && moveTargets.some((target) => target.id !== currentColumnId);
  const moving = state === "moving";
  const detailed = layout === "detailed";
  const badges = (
    <div className="flex min-w-0 flex-wrap gap-xs">
      <CardLabels labels={labels} />
    </div>
  );
  const showShimmer = shimmer && (state === "default" || state === "hover");
  return (
    <article
      className={cn(
        "relative flex min-w-0 max-w-full flex-col rounded-lg border bg-card p-sm text-card-foreground shadow-md ring-0 ring-inset wrap-anywhere motion-safe:transition-[background-color,border-color,box-shadow] motion-duration-fast motion-reduce:transition-none",
        compact ? "w-full gap-xs" : "w-[260px] gap-1.5",
        stateClasses[state],
        showShimmer && "group/card",
        onSelectedChange && "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
        className,
      )}
      data-layout={layout}
      data-slot="board-card"
      data-state={state}
    >
      {showShimmer && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          data-slot="board-shimmer"
        >
          <span
            className={cn(
              "absolute inset-y-0 left-0 w-4/5 -translate-x-full bg-linear-100 from-transparent from-36% via-ring/28 to-transparent to-64% opacity-[calc(0.65*var(--motion-decor,1)*var(--motion-scale,1))] motion-safe:transition-transform motion-duration-fast motion-reduce:hidden",
              state === "hover" ? "translate-x-[52.5%]" : "group-hover/card:translate-x-[52.5%]",
            )}
          />
        </span>
      )}
      {detailed && canMove ? (
        <BoardMove
          currentColumnId={currentColumnId}
          key={state}
          moveTargets={moveTargets}
          onMove={onMove}
          state={state}
          title={title}
        >
          {badges}
        </BoardMove>
      ) : (
        (labels.length > 0 || canMove) && (
          <div className="relative z-10 flex items-center justify-between gap-s">
            {badges}
            {canMove && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    aria-label={`Move ${title}`}
                    disabled={moving}
                    size="icon-sm"
                    title="Move card"
                    type="button"
                    variant="ghost"
                  >
                    <ArrowRightLeft aria-hidden />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" label="Move to">
                  {moveTargets.map((target) => (
                    <DropdownMenuItem
                      disabled={target.id === currentColumnId}
                      key={target.id}
                      onSelect={() => onMove(target.id)}
                    >
                      {target.title}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        )
      )}
      <Typography
        as="h3"
        className={compact ? undefined : "leading-6"}
        variant={compact ? "small" : "body1"}
        weight={compact ? "medium" : "normal"}
      >
        {onSelectedChange && !moving ? (
          <button
            aria-pressed={state === "selected"}
            className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-lg"
            onClick={() => onSelectedChange(state !== "selected")}
            type="button"
          >
            {title}
          </button>
        ) : (
          title
        )}
      </Typography>
      {meta ? (
        <Typography as="p" color="muted" variant="small" weight="medium">
          {meta}
        </Typography>
      ) : null}
      <CardChecklist
        checklist={checklist}
        due={due}
        onChecklistChange={moving ? undefined : onChecklistChange}
        title={title}
      />
      <CardActivity
        assignee={assignee}
        attachmentCount={attachmentCount}
        commentCount={commentCount}
      />
    </article>
  );
}

function CardChecklist({
  due,
  title,
  checklist = [],
  onChecklistChange,
}: Pick<BoardCardProps, "due" | "title" | "checklist" | "onChecklistChange">) {
  const completed = checklist.filter((item) => item.checked).length;
  return (
    <>
      {(due || checklist.length > 0) && (
        <div className="flex flex-wrap justify-between gap-xs text-sm font-medium leading-normal text-muted-foreground">
          {due && <span>{due}</span>}
          {checklist.length > 0 && (
            <span aria-live="polite" className="tabular-nums">
              {completed}/{checklist.length} complete
            </span>
          )}
        </div>
      )}
      {checklist.length > 0 && (
        <Progress
          className="pointer-events-none w-full"
          label={`${title} checklist`}
          value={(completed * 100) / checklist.length}
        />
      )}
      {checklist.map((item) => (
        <Label
          className={cn(
            "relative flex min-h-7 items-center gap-s text-sm font-medium leading-normal text-foreground",
            onChecklistChange && "cursor-pointer",
          )}
          key={item.id}
          unstyled
        >
          <Checkbox
            checked={item.checked}
            disabled={!onChecklistChange}
            onCheckedChange={
              onChecklistChange ? (value) => onChecklistChange(item.id, value === true) : undefined
            }
          />
          {item.title}
        </Label>
      ))}
    </>
  );
}

function CardLabels({ labels }: { labels: readonly string[] }) {
  return labels.map((label, i) => (
    <Badge
      className="h-auto min-h-5.5 max-w-full whitespace-normal wrap-anywhere"
      key={label}
      variant={i ? "secondary" : "default"}
    >
      {label}
    </Badge>
  ));
}

function CardActivity({
  assignee,
  attachmentCount,
  commentCount,
}: Pick<BoardCardProps, "assignee" | "attachmentCount" | "commentCount">) {
  return (
    (assignee || attachmentCount !== undefined || commentCount !== undefined) && (
      <div className="flex flex-wrap items-center gap-s">
        {assignee && (
          <Avatar
            aria-label={`Assigned to ${assignee.name}`}
            className="shadow-sm"
            initials={assignee.initials}
            role="img"
            size="sm"
            src={assignee.src}
          />
        )}
        <div className="ml-auto flex flex-wrap gap-s text-sm font-medium leading-normal text-muted-foreground">
          {attachmentCount !== undefined && (
            <span className="inline-flex items-center gap-xs">
              <Paperclip aria-hidden className="size-3.5 text-foreground" />
              <span aria-hidden>{attachmentCount}</span>
              <span className="sr-only">
                {attachmentCount} {attachmentCount === 1 ? "attachment" : "attachments"}
              </span>
            </span>
          )}
          {commentCount !== undefined && (
            <span className="inline-flex items-center gap-xs">
              <MessageSquare aria-hidden className="size-3.5 text-foreground" />
              <span aria-hidden>{commentCount}</span>
              <span className="sr-only">
                {commentCount} {commentCount === 1 ? "comment" : "comments"}
              </span>
            </span>
          )}
        </div>
      </div>
    )
  );
}

/** Compatibility for existing imports. New boards use layout="compact". */
export type TrelloCardProps = Pick<BoardCardProps, "title" | "className"> & {
  description?: string;
  showDescription?: boolean;
};

export function TrelloCard({ description, showDescription = true, ...props }: TrelloCardProps) {
  return <BoardCard {...props} layout="compact" meta={showDescription ? description : undefined} />;
}
