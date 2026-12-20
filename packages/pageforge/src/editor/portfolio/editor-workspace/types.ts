import type { ReactNode } from "react";

import type { PortfolioProfile } from "@internal/types";

export type DraftPreviewPaneProps = {
  profile: PortfolioProfile;
  downloadHref: string;
  showSavedDownload?: boolean;
  children: ReactNode;
};
