import type { PortfolioProfile } from "@internal/types";
import type { ResponsivePortfolioPreviewProps as PreviewProps } from "@mystudio/ui/portfolio-preview";

export type ResponsivePortfolioPreviewProps = Omit<PreviewProps, "isMobile" | "appearance"> & {
  appearance?: PortfolioProfile["appearance"];
};
