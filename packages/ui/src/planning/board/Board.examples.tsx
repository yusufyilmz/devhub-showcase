import { useRef, useState } from "react";

import { Board } from "./Board";
import { BoardCard, type BoardCardProps } from "./BoardCard";
import { BoardColumn } from "./BoardColumn";

export const columns = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "Doing" },
  { id: "done", title: "Done" },
];

type Task = Pick<
  BoardCardProps,
  | "title"
  | "due"
  | "labels"
  | "checklist"
  | "meta"
  | "attachmentCount"
  | "commentCount"
  | "assignee"
> & {
  id: string;
  column: string;
};

const tasks: Task[] = [
  {
    assignee: { initials: "AL", name: "Ada Lee" },
    attachmentCount: 2,
    checklist: [
      { checked: true, id: "count", title: "Confirm guest count" },
      { checked: false, id: "send", title: "Send confirmation" },
    ],
    column: "todo",
    commentCount: 2,
    due: "Due Friday",
    id: "dinner",
    labels: ["Booking", "Priority"],
    title: "Confirm Friday booking",
  },
  {
    column: "todo",
    due: "Due Thursday",
    id: "flowers",
    labels: ["Venue"],
    title: "Pick up flowers",
  },
  {
    checklist: [
      { checked: true, id: "diet", title: "Check dietary requests" },
      { checked: false, id: "print", title: "Print menus" },
    ],
    column: "doing",
    due: "Due Wednesday",
    id: "menu",
    labels: ["Kitchen"],
    title: "Finalize the tasting menu",
  },
  {
    column: "done",
    id: "seats",
    labels: ["Venue"],
    meta: "Six guests by the window",
    title: "Plan table layout",
  },
];

/** The host keeps stable card IDs across moves and supplies only permitted destinations. */
export function BoardExample() {
  const [cards, setCards] = useState(tasks);
  const [selected, setSelected] = useState<string>();
  const [dragging, setDragging] = useState<Task>();
  const [adding, setAdding] = useState<string>();
  const [message, setMessage] = useState("");
  const focusColumn = useRef<string | null>(null);

  function toggleItem(cardId: string, itemId: string, checked: boolean) {
    setCards((current) =>
      current.map((card) => {
        if (card.id !== cardId) return card;
        const checklist = card.checklist?.map((item) =>
          item.id === itemId ? { ...item, checked } : item,
        );
        return { ...card, checklist };
      }),
    );
  }

  function announce(column: string, text: string) {
    focusColumn.current = column;
    setMessage(text);
  }

  function moveCard(card: Task, target: string) {
    const destination = columns.find((item) => item.id === target);
    if (!destination || card.column === target) return;
    setCards((current) => [
      ...current.filter((item) => item.id !== card.id),
      { ...card, column: target },
    ]);
    setDragging(undefined);
    announce(target, `${card.title} moved to ${destination.title}`);
  }

  return (
    <Board
      className="max-w-[934px]"
      heading={{
        description: "Track work from backlog to done.",
        level: 2,
        title: "Project board",
      }}
    >
      {columns.map(({ id, title }) => {
        const entries = cards.filter((card) => card.column === id);
        const canDrop = dragging && dragging.column !== id;
        const state = entries.length ? "filled" : canDrop ? "drop-target" : "empty";
        const composing = adding === id;
        return (
          <fieldset
            aria-label={title}
            className="w-[284px] min-w-0 max-w-full rounded-lg focus-visible:outline-2 focus-visible:outline-ring"
            key={id}
            onDragOver={(event) => {
              if (canDrop) event.preventDefault();
            }}
            onDrop={(event) => {
              if (!canDrop) return;
              event.preventDefault();
              moveCard(dragging, id);
            }}
            ref={(group) => {
              if (group && focusColumn.current === id) {
                focusColumn.current = null;
                group.focus();
              }
            }}
            tabIndex={-1}
          >
            <BoardColumn
              count={entries.length}
              layout="detailed"
              onAddCard={adding ? undefined : () => setAdding(id)}
              onCancelCreate={() => {
                setAdding(undefined);
                announce(id, "Card creation canceled");
              }}
              onCreateCard={(name) => {
                const card = { column: id, id: crypto.randomUUID(), title: name };
                setCards((current) => [...current, card]);
                setAdding(undefined);
                announce(id, `${name} added to ${title}`);
              }}
              state={composing ? (entries.length ? "creating" : "creating-empty") : state}
              status={id === "done" ? "success" : id === "todo" ? "neutral" : "info"}
              title={title}
            >
              {entries.map((card) => (
                <div
                  draggable={!adding}
                  key={card.id}
                  onDragEnd={() => setDragging(undefined)}
                  onDragStart={(event) => {
                    event.dataTransfer.setData("text/plain", card.id);
                    event.dataTransfer.effectAllowed = "move";
                    setDragging(card);
                  }}
                >
                  <BoardCard
                    {...card}
                    currentColumnId={id}
                    layout="detailed"
                    moveTargets={columns}
                    onChecklistChange={(itemId, checked) => toggleItem(card.id, itemId, checked)}
                    onMove={(target) => moveCard(card, target)}
                    onSelectedChange={(value) => setSelected(value ? card.id : undefined)}
                    state={
                      dragging?.id === card.id
                        ? "moving"
                        : selected === card.id
                          ? "selected"
                          : "default"
                    }
                  />
                </div>
              ))}
            </BoardColumn>
          </fieldset>
        );
      })}
      <span className="sr-only" role="status">
        {message}
      </span>
    </Board>
  );
}
