import { Badge } from "@mydevstudio/ui/badge";
import { Button } from "@mydevstudio/ui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@mydevstudio/ui/card";
import { EmptyState } from "@mydevstudio/ui/empty-state";
import { ExternalLink, Inbox, LayoutDashboard } from "@mydevstudio/ui/icons";

import { trelloBoardHref } from "../../board-creation";
import type { TrelloBoard } from "../../types";

const visibility = new Map([
  ["org", "Workspace"],
  ["private", "Private"],
  ["public", "Public"],
]);

function localHref(href?: string) {
  if (!href?.startsWith("/") || href.startsWith("//") || href.includes("\\")) return;
  const parsed = URL.parse(href, "https://studio.invalid");
  return parsed?.origin === "https://studio.invalid" ? href : undefined;
}

export function TrelloBoardDirectory({
  boards,
  createHref,
  boardHref,
  formatActivity,
}: {
  boards: TrelloBoard[];
  createHref?: string;
  boardHref?: (boardId: string) => string;
  formatActivity?: (date: Date) => string;
}) {
  const open = boards.filter((board) => !board.closed);
  if (!open.length) {
    const create = localHref(createHref);
    return (
      <EmptyState
        actions={create && <Button href={create}>Create board</Button>}
        description={create ? "Create a board for your next project." : undefined}
        icon={<Inbox />}
        title="No open boards"
      />
    );
  }

  return (
    <ul className="grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {open.map((board) => {
        const href = trelloBoardHref(board);
        const workspaceHref = localHref(boardHref?.(board.id));
        const lastActivity = Date.parse(board.dateLastActivity);
        const permission = board.prefs?.permissionLevel;
        const label = permission ? visibility.get(permission) : undefined;

        return (
          <li className="min-w-0" key={board.id}>
            <Card
              className="group flex h-full flex-col gap-0 overflow-hidden border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md"
              interaction="static"
              layout="custom"
            >
              <CardHeader className="grid gap-3 border-b border-border/60 bg-linear-to-br from-primary/12 via-primary/4 to-card p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-lg border border-primary/15 bg-card text-primary [&_svg]:size-5">
                    <LayoutDashboard aria-hidden="true" />
                  </span>
                  {label && <Badge variant="secondary">{label}</Badge>}
                </div>
                <h2 className="min-w-0 wrap-anywhere text-lg leading-snug font-semibold tracking-tight">
                  {board.name}
                </h2>
              </CardHeader>
              {(board.desc || Number.isFinite(lastActivity)) && (
                <CardBody className="grid gap-sm px-5 pt-4 text-sm text-muted-foreground">
                  {board.desc && <p className="line-clamp-3 wrap-anywhere">{board.desc}</p>}
                  {Number.isFinite(lastActivity) && (
                    <time className="font-mono text-xs" dateTime={board.dateLastActivity}>
                      {formatActivity?.(new Date(lastActivity)) ??
                        new Date(lastActivity).toISOString().slice(0, 10)}
                    </time>
                  )}
                </CardBody>
              )}
              <CardFooter className="mt-auto flex flex-wrap justify-between gap-2 p-4">
                {workspaceHref && (
                  <Button
                    aria-label={`Open board: ${board.name}`}
                    href={workspaceHref}
                    size="sm"
                    variant="outline"
                  >
                    Open board
                  </Button>
                )}
                {href && (
                  <Button
                    aria-label={`Open ${board.name} in Trello`}
                    href={href}
                    size="sm"
                    variant={workspaceHref ? "ghost" : "outline"}
                  >
                    Open in Trello <ExternalLink aria-hidden="true" />
                  </Button>
                )}
              </CardFooter>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
