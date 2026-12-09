import { safeLink } from "@shared/utils";

import { StudioButton } from "../../actions/studio-button";
import { Card } from "../../cards";
import { SectionContentFrame } from "../section/section-content-frame";

export interface BoardCollectionSectionProps {
  boards: readonly {
    id: string;
    title: string;
    description?: string;
    summary?: string;
    href: string;
  }[];
  description?: string;
  emptyLabel: string;
  openLabel: (title: string) => string;
  title: string;
}

export function BoardCollectionSection({
  title,
  description,
  boards,
  openLabel,
  emptyLabel,
}: BoardCollectionSectionProps) {
  return (
    <SectionContentFrame description={description} sectionType="board-collection" title={title}>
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
                <h3 className="font-semibold">{board.title}</h3>
                {board.description && (
                  <p className="text-sm text-muted-foreground">{board.description}</p>
                )}
                {board.summary && (
                  <p className="font-mono text-sm text-muted-foreground">{board.summary}</p>
                )}
                {(safeLink(board.href) || /^\/(?![\\/])/.test(board.href)) && (
                  <StudioButton className="justify-self-start" href={board.href} variant="outline">
                    {openLabel(board.title)}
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
