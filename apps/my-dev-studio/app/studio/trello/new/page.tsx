import { notFound } from "next/navigation";

import { requirePortfolioAdmin } from "@shared/lib/services/managed-portfolios";
import { TrelloBoardCreateForm } from "@shared/trello/pages";
import { Feedback } from "@shared/ui_old/feedback";
import { StudioHeading } from "@shared/ui_old/portfolio";
import { StudioButton } from "@shared/ui_old/studio-button";

import { trelloConfig } from "@/services/trello/get-config";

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
      <StudioHeading
        description="The board will be created under the Trello account connected to this Studio."
        eyebrow="Trello boards"
        title="Create a Trello board"
      />
      {trelloConfig() ? (
        <TrelloBoardCreateForm action={createTrelloBoard} boardsHref="/studio/trello" />
      ) : (
        <Feedback
          description="Configure server-side Trello credentials before creating boards."
          title="Trello is not connected"
          variant="info"
        >
          <StudioButton href="/studio/trello" variant="subtle">
            Back to boards
          </StudioButton>
        </Feedback>
      )}
    </main>
  );
}
