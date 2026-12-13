"use client";

import { BoardColumn, type BoardColumnProps } from "../../../planning/board";
import { SectionContentFrame } from "../../section/section-content-frame";

export interface KanbanBoardSectionProps {
  columns: readonly (Pick<BoardColumnProps, "cards" | "loading" | "onAddCard" | "title"> & {
    id: string;
  })[];
  description?: string;
  eyebrow?: string;
  title: string;
}

export function KanbanBoardSection({
  title,
  description,
  eyebrow,
  columns,
}: KanbanBoardSectionProps) {
  return (
    <SectionContentFrame
      description={description}
      eyebrow={eyebrow}
      sectionType="kanban-board"
      title={title}
    >
      <div className="grid min-w-0 items-start gap-md @min-[48rem]:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
        {columns.map(({ id, ...column }) => (
          <BoardColumn {...column} className="w-full min-w-0" key={id} />
        ))}
      </div>
    </SectionContentFrame>
  );
}
