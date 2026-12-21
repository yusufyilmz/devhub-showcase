import { notFound } from "next/navigation";

import { requirePortfolioAdmin } from "@internal/lib/services/managed-portfolios";
import { TrelloBoardCreateForm } from "@internal/trello/pages";
import { Button } from "@mydevstudio/ui/button";
import { StudioPageHeading } from "@mydevstudio/ui/studio";
import { Toast } from "@mydevstudio/ui/toast";

import { trelloConfig } from "@/features/boards/services/get-config";

import { createTrelloBoard } from "./actions";

export const metadata = { title: "Create Trello board" };

export default async function CreateTrelloBoardPage() {
  const admin = await requirePortfolioAdmin().catch(() => null);
  if (!admin) notFound();

  return (
    <main
      className="studio mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-8"
      id="admin-content"
    >
      <StudioPageHeading
        description="The board will be created under the Trello account connected to this Studio."
        eyebrow="Trello boards"
        title="Create a Trello board"
      />
      {trelloConfig() ? (
        <TrelloBoardCreateForm action={createTrelloBoard} boardsHref="/studio/trello" />
      ) : (
        <Toast
          description={
            <>
              Configure server-side Trello credentials before creating boards.
              <span className="mt-xs block">
                <Button href="/studio/trello" variant="subtle">
                  Back to boards
                </Button>
              </span>
            </>
          }
          title="Trello is not connected"
          type="info"
        />
      )}
    </main>
  );
}
