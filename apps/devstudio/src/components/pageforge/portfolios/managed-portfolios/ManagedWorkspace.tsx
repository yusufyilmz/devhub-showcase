"use client";

import { useRouter } from "next/navigation";
import { type ComponentProps, useState } from "react";

import type { ProfileSnapshot } from "@internal/types";

import { PortfolioActionsProvider } from "@/providers/portfolios/PortfolioActionsProvider";
import type { PortfolioActions } from "@/providers/portfolios/portfolio-actions-context";

import { ProfileEditor } from "../editor/index";
import { PreviewContent } from "../editor/PreviewContent";
import { TransferPortfolio } from "./transfer-portfolio";

export function ManagedWorkspace({
  initial,
  id,
  portfolioActions,
  transferAction,
}: {
  initial: ProfileSnapshot;
  id: string;
  portfolioActions: PortfolioActions;
  transferAction: ComponentProps<typeof TransferPortfolio>["transferAction"];
}) {
  const router = useRouter();

  const [revision, setRevision] = useState(initial.revision);

  const handleTransferred = () => {
    router.push("/studio/portfolios");
    router.refresh();
  };

  return (
    <PortfolioActionsProvider actions={portfolioActions}>
      <ProfileEditor
        downloadHref={`/studio/portfolios/${id}/cv.pdf`}
        initial={initial}
        managed
        managedId={id}
        onSaved={(saved) => setRevision(saved.revision)}
        preview={PreviewContent}
      />
      <div className="studio [max-width:1160px] [padding:var(--studio-top,_36px)_40px_var(--studio-bottom,_80px)] [margin:auto] max-[767px]:[padding:var(--studio-top,_20px)_18px_var(--studio-bottom,_50px)] [&.studio-editor]:[max-width:none] [padding:0_32px_96px_0] max-[767px]:[&.studio-editor]:[padding:20px_16px_104px] [--studio-bottom:0px]">
        <TransferPortfolio
          onTransferred={handleTransferred}
          revision={revision}
          transferAction={transferAction}
        />
      </div>
    </PortfolioActionsProvider>
  );
}
