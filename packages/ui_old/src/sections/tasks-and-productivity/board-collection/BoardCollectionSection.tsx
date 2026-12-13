import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Card } from "../../../cards";
import { Badge } from "../../../core/badge";
import { SectionContentFrame } from "../../section/section-content-frame";

export interface BoardCollectionSectionProps {
  boards: readonly {
    id: string;
    title: string;
    description?: string;
    summary?: string;
    preview?: { label: string; columns: readonly string[] };
    openLabel?: string;
    href: string;
  }[];
  description?: string;
  emptyLabel: string;
  eyebrow?: string;
  openLabel: (title: string) => string;
  title: string;
}

export function BoardCollectionSection({
  title,
  description,
  boards,
  eyebrow,
  openLabel,
  emptyLabel,
}: BoardCollectionSectionProps) {
  return (
    <SectionContentFrame
      description={description}
      eyebrow={eyebrow}
      sectionType="board-collection"
      title={title}
    >
      {boards.length === 0 ? (
        <p className="text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="m-0 grid min-w-0 list-none gap-md p-0 @min-[34rem]:grid-cols-2 @min-[62rem]:grid-cols-3">
          {boards.map((board) => (
            <Card
              asChild
              className="grid min-w-0 content-start gap-sm p-md wrap-anywhere"
              interaction="static"
              key={board.id}
              layout="plain"
              variant="outline"
            >
              <li>
                {board.preview ? (
                  <div className="grid min-w-0 gap-s rounded-lg border border-border bg-background p-sm">
                    <div className="flex items-center justify-between gap-xs text-xs text-muted-foreground">
                      <span aria-hidden="true">● ● ●</span>
                      <span>{board.preview.label}</span>
                    </div>
                    <h3 className="m-0 font-semibold">{board.title}</h3>
                    <div className="grid grid-flow-col auto-cols-fr gap-xs">
                      {board.preview.columns.map((column, i) => (
                        <div
                          className="min-w-0 rounded-sm bg-muted px-xs py-s text-xs"
                          key={column + i}
                        >
                          {column} <span aria-hidden="true">…</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <h3 className="font-semibold">{board.title}</h3>
                )}
                {board.description && (
                  <p className="text-sm text-muted-foreground">{board.description}</p>
                )}
                {board.summary &&
                  (board.preview ? (
                    <Badge className="justify-self-start" variant="secondary">
                      {board.summary}
                    </Badge>
                  ) : (
                    <p className="font-mono text-sm text-muted-foreground">{board.summary}</p>
                  ))}
                {(safeLink(board.href) || /^\/(?![\\/])/.test(board.href)) && (
                  <StudioButton className="justify-self-start" href={board.href} variant="outline">
                    {board.openLabel ?? openLabel(board.title)}
                  </StudioButton>
                )}
              </li>
            </Card>
          ))}
        </ul>
      )}
    </SectionContentFrame>
  );
}
