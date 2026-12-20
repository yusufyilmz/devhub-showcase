import type { PortfolioProfile } from "@internal/types";
import type { ResponsivePortfolioPreviewProps as PreviewProps } from "@mydevstudio/ui/portfolio";

export type ResponsivePortfolioPreviewProps = Omit<PreviewProps, "isMobile" | "appearance"> & {
  appearance?: PortfolioProfile["appearance"];
};
