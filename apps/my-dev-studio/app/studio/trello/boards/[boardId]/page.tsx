import { notFound } from "next/navigation";

import { TrelloBoardWorkspace } from "@shared/trello/pages";
import { Button } from "@shared/ui/button";
import { Toast } from "@shared/ui/toast";

import { openBoard } from "@/services/trello/get-board-access";

import { readComments, updateBoard } from "./actions";

export const metadata = { title: "Trello board" };

export default async function TrelloWorkspacePage({
  params,
}: {
  params: Promise<{ boardId: string }>;
}) {
  const { boardId } = await params;
  const access = await openBoard(boardId);
  if (!access) notFound();
  const [lists, cards] = access.ok
    ? await Promise.all([
        access.service.getListsOnBoard(boardId),
        access.service.getCardsOnBoard(boardId),
      ])
    : [];

  return (
    <main
      className="studio mx-auto grid w-full max-w-screen-2xl gap-5 px-4 py-8 sm:px-8"
      id="admin-content"
    >
      <div>
        <Button href="/studio/trello" presentation="expressive" size="sm" variant="ghost">
          ← All boards
        </Button>
      </div>
      {access.ok &&
      lists?.success &&
      Array.isArray(lists.data) &&
      cards?.success &&
      Array.isArray(cards.data) ? (
        <TrelloBoardWorkspace
          action={updateBoard.bind(null, boardId)}
          board={access.board}
          cards={cards.data.filter(({ closed }) => !closed)}
          lists={lists.data.filter(({ closed }) => !closed)}
          readComments={readComments.bind(null, boardId)}
        />
      ) : (
        <Toast
          description={
            <>
              Check the connection and reload the board.
              <span className="mt-xs block">
                <Button
                  href={`/studio/trello/boards/${boardId}`}
                  presentation="expressive"
                  variant="subtle"
                >
                  Try again
                </Button>
              </span>
            </>
          }
          title="Could not load this board"
          type="danger"
        />
      )}
    </main>
  );
}
