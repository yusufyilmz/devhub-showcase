import { cn } from "cn";

export type TrelloCardProps = {
  className?: string;
  /** Card title. */
  title: string;
  /** Short supporting line, such as the source and status. */
  description?: string;
  /** Set false to hide the description (Figma `Show description`). */
  showDescription?: boolean;
};

/** A compact Trello-style card for a list column. Presentation only. */
export function TrelloCard({
  className,
  title,
  description,
  showDescription = true,
}: TrelloCardProps) {
  const visibleDescription = showDescription && description ? description : null;
  return (
    <article
      className={cn(
        "flex w-full min-w-0 flex-col gap-1 rounded-lg border border-border bg-card p-(--spacing-sm) text-card-foreground shadow-sm",
        className,
      )}
      data-slot="trello-card"
    >
      <h3 className="text-sm font-medium leading-5 text-foreground">{title}</h3>
      {visibleDescription ? (
        <p className="text-sm font-medium leading-5 text-muted-foreground">{visibleDescription}</p>
      ) : null}
    </article>
  );
}
