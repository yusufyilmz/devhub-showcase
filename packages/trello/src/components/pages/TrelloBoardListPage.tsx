"use client";

import { type CSSProperties, type FC, type ReactNode, useEffect, useRef, useState } from "react";

import { shallow } from "zustand/shallow";

import { logger } from "@internal/utils/client-logger";
import { cn } from "@mydevstudio/ui/cn";
import { Flex } from "@mydevstudio/ui/flex";
import { Typography } from "@mydevstudio/ui/typography";

import { useTrelloStoreReady } from "../../hooks/useTrelloStoreReady";
import { trelloActions, trelloSelectors, useTrelloStore } from "../../stores/trelloStore";
import type { TrelloBoard as TrelloBoardType } from "../../types";
import { boardSurfaceStyle } from "../../utils";
import { TrelloBoard } from "../board/TrelloBoard";
import { TrelloBoardSidebar } from "../board/TrelloBoardSidebar";
import { TrelloErrorBoundary } from "../layout/TrelloErrorBoundary";

interface TrelloBoardListPageProps {
  className?: string;
  initialBoardId?: string;
  onCreateBoard?: () => void;
  style?: CSSProperties;
}

function PageMessage({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("trello-board-page p-5", className)} style={style}>
      {children}
    </div>
  );
}

function BoardPlaceholder({ primary, secondary }: { primary: string; secondary?: string }) {
  return (
    <Flex
      align="center"
      className="h-full w-full justify-center bg-muted/30 p-6 text-center"
      direction="column"
      justify="center"
    >
      <Typography color="muted" variant="large">
        {primary}
      </Typography>
      {secondary ? (
        <Typography className="mt-2" color="muted" variant="caption">
          {secondary}
        </Typography>
      ) : null}
    </Flex>
  );
}

/**
 * Multi-board Trello workspace: sidebar navigation plus the active board canvas.
 */
export const TrelloBoardListPage: FC<TrelloBoardListPageProps> = ({
  initialBoardId,
  onCreateBoard,
  className = "",
  style = {},
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const appliedInitialBoard = useRef<string | undefined>(undefined);

  const { isReady: storeReady, error: storeError } = useTrelloStoreReady();

  const storeState = useTrelloStore(
    (state) => ({
      boards: trelloSelectors.boards(state),
      error: trelloSelectors.error(state),
      hasBoards: trelloSelectors.hasBoards(state),
      loading: trelloSelectors.loading(state),
      selectedBoard: trelloSelectors.selectedBoard(state),
    }),
    shallow,
  );

  const { boards, selectedBoard, loading, error, hasBoards } = storeReady
    ? storeState
    : {
        boards: [],
        error: null,
        hasBoards: false,
        loading: {
          boards: true,
          cards: false,
          creating: false,
          currentMember: false,
          deleting: false,
          lists: false,
          members: false,
          updating: false,
        },
        selectedBoard: null,
      };

  useEffect(() => {
    const initializeApp = async () => {
      if (!storeReady) {
        logger("TrelloBoardListPage").info("Waiting for Trello store to be ready...");
        return;
      }
      if (!trelloActions?.healthCheck) {
        logger("TrelloBoardListPage").error("Trello store actions not available");
        return;
      }

      try {
        await trelloActions.healthCheck();
        await trelloActions.fetchCurrentMember();
        await trelloActions.fetchBoards();
      } catch (initError) {
        logger("TrelloBoardListPage").error("Failed to initialize app:", initError);
      }
    };

    initializeApp();
  }, [storeReady]);

  useEffect(() => {
    if (!storeReady || boards.length === 0) {
      return;
    }

    if (initialBoardId) {
      if (appliedInitialBoard.current === initialBoardId) return;
      const initialBoard = boards.find((board) => board.id === initialBoardId);
      if (initialBoard) {
        appliedInitialBoard.current = initialBoardId;
        trelloActions.setSelectedBoard(initialBoard);
      }
      return;
    }

    appliedInitialBoard.current = undefined;
    if (boards.length === 1 && !selectedBoard) {
      trelloActions.setSelectedBoard(boards[0] ?? null);
    }
  }, [storeReady, initialBoardId, boards, selectedBoard]);

  const pageStyle: CSSProperties = {
    display: "flex",
    flexDirection: "row",
    height: "calc(100dvh - 170px)",
    overflow: "hidden",
    width: "100%",
    ...style,
  };

  if (storeError) {
    return (
      <PageMessage className={className} style={style}>
        <Typography color="destructive" variant="large">
          Store initialization failed: {storeError}
        </Typography>
        <Typography className="mt-2" color="muted" variant="body2">
          Please check your configuration and try refreshing the page.
        </Typography>
      </PageMessage>
    );
  }

  if (!storeReady) {
    return (
      <PageMessage className={className} style={style}>
        <Typography color="muted" variant="large">
          Initializing Trello store…
        </Typography>
      </PageMessage>
    );
  }

  if (loading.boards && boards.length === 0) {
    return (
      <PageMessage className={className} style={style}>
        <Typography color="muted" variant="large">
          Loading your boards…
        </Typography>
      </PageMessage>
    );
  }

  if (error && !hasBoards) {
    return (
      <PageMessage className={className} style={style}>
        <Typography color="destructive" variant="large">
          {error}
        </Typography>
        <Typography className="mt-2" color="muted" variant="body2">
          Unable to load your boards. Please check your connection.
        </Typography>
      </PageMessage>
    );
  }

  return (
    <TrelloErrorBoundary>
      <div className={cn("trello-board-page", className)} style={pageStyle}>
        <TrelloErrorBoundary fallback={<div>Sidebar Error</div>}>
          <TrelloBoardSidebar
            collapsed={sidebarCollapsed}
            onBoardSelect={(board: TrelloBoardType) => trelloActions.setSelectedBoard(board)}
            onCreateBoard={onCreateBoard}
            onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
          />
        </TrelloErrorBoundary>

        <div className="min-w-0 flex-1 overflow-hidden">
          {selectedBoard ? (
            <TrelloErrorBoundary fallback={<div>Board Error</div>}>
              <TrelloBoard
                allowDragDrop
                board={selectedBoard}
                showActions
                style={boardSurfaceStyle(selectedBoard)}
              />
            </TrelloErrorBoundary>
          ) : (
            <BoardPlaceholder
              primary={hasBoards ? "Select a board" : "No open boards"}
              secondary={
                hasBoards ? "Choose a board from the sidebar." : "Create a board to get started."
              }
            />
          )}
        </div>
      </div>
    </TrelloErrorBoundary>
  );
};

export default TrelloBoardListPage;
