import type { ReactNode } from "react";

import { cn } from "cn";
import { Plus } from "lucide-react";

import { Button } from "../../actions/button";

export type BoardColumnState = "filled" | "empty" | "loading";

export type BoardColumnProps = {
  className?: string;
  /** Column name, such as "Doing". */
  title: string;
  /** Filled shows the cards; empty and loading show a status line instead. */
  state?: BoardColumnState;
  /** Board cards, shown in the filled state. */
  children?: ReactNode;
  /** Adds a card to this column. The host opens the form or saves it. */
  onAddCard?: () => void;
};

/** One column of a board. It lists its cards and offers an add-card control. */
export function BoardColumn({
  className,
  title,
  state = "filled",
  children,
  onAddCard,
}: BoardColumnProps) {
  return (
    <section
      aria-busy={state === "loading"}
      className={cn(
        "flex w-[284px] max-w-full flex-col gap-(--spacing-sm) rounded-lg border border-border bg-muted p-(--spacing-sm) shadow-sm",
        className,
      )}
      data-slot="board-column"
      data-state={state}
    >
      <h3 className="px-1 text-base font-medium leading-6 text-foreground">{title}</h3>
      {state === "filled" ? (
        <div className="flex flex-col gap-(--spacing-xs)">{children}</div>
      ) : null}
      {state === "empty" ? (
        <p className="px-1 text-sm leading-5 text-muted-foreground">
          No cards yet. Move one here or add a card.
        </p>
      ) : null}
      {state === "loading" ? (
        <p className="px-1 text-sm leading-5 text-muted-foreground" role="status">
          Loading cards…
        </p>
      ) : null}
      <Button className="justify-start" onClick={onAddCard} type="button" variant="ghost">
        <Plus aria-hidden />
        Add card
      </Button>
    </section>
  );
}
