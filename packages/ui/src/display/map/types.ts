import type { PortfolioLanguage } from "@shared/types";

export interface LocationMapProps {
  language?: PortfolioLanguage;
  latitude: number;
  loadLabel?: string;
  longitude: number;
  title: string;
  viewLabel?: string;
  viewportClassName?: string;
}
