import type { PortfolioLanguage } from "@shared/types";

export interface LocationMapProps {
  language?: PortfolioLanguage;
  latitude: number;
  longitude: number;
  title: string;
}
