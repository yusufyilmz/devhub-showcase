import { notFound } from "next/navigation";

import { PortfolioVisitorChat } from "@internal/assistant/chat/ui";
import { readPublicProfileByUsername } from "@internal/lib/services/published-profile";
import { publicChatSources } from "@internal/types";
import { PortfolioSources } from "@mydevstudio/ui/portfolio/controls";

import { premiumChatAvailable } from "@/features/assistant/visitor-chat/get-access";

import { handlePremiumChatAction } from "../../actions";

export const metadata = {
  robots: { follow: false, index: false },
  title: "Portfolio assistant",
};

export default async function PortfolioChatPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const snapshot = await readPublicProfileByUsername(username);
  if (!snapshot?.id || !snapshot.isPublic || snapshot.profile.publicationVisibility === "password")
    notFound();
  const isMainPortfolio = snapshot.id === "main";
  if (!isMainPortfolio && !(await premiumChatAvailable(snapshot.id))) notFound();

  return (
    <PortfolioVisitorChat
      answerPremiumChat={handlePremiumChatAction}
      identity={{ id: snapshot.id, name: snapshot.profile.name, revision: snapshot.revision }}
      isMainPortfolio={isMainPortfolio}
      key={`${snapshot.id}:${snapshot.revision}`}
      sources={<PortfolioSources sources={publicChatSources(snapshot)} />}
      username={username}
    />
  );
}
