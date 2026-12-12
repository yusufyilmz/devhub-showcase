import type { ReactNode } from "react";

import { cn } from "cn";

import { Badge } from "../../feedback/badge";

export type TrelloListColumnProps = {
  className?: string;
  /** List name, such as "Backlog". */
  title: string;
  /** Number of cards in the list. Shown as a badge when given. */
  count?: number;
  /** Cards in the list. */
  children?: ReactNode;
};

/** One list column of a Trello-style board, with its name, count and cards. */
export function TrelloListColumn({ className, title, count, children }: TrelloListColumnProps) {
  return (
    <section
      className={cn(
        "flex w-[256px] max-w-full flex-col gap-(--spacing-s) rounded-lg border border-border bg-background p-(--spacing-sm) text-foreground shadow-sm",
        className,
      )}
      data-slot="trello-list-column"
    >
      <header className="flex items-center justify-between gap-(--spacing-xs)">
        <h3 className="text-sm font-medium leading-5 text-foreground">{title}</h3>
        {count !== undefined ? <Badge variant="outline">{count}</Badge> : null}
      </header>
      {children}
    </section>
  );
}
