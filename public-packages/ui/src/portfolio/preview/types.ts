import type { ReactNode } from "react";

export type ResponsivePortfolioPreviewProps = {
  children: ReactNode;
  arrange?: { active: boolean; disabled?: boolean; onToggle: () => void; saveAction?: ReactNode };
  initiallyOpen?: boolean;
  openRequest?: number;
  isMobile?: boolean;
  appearance?: {
    theme?: string;
    accent?: string;
    defaultTheme?: "light" | "dark" | "system";
    variables?: Readonly<Record<string, string>>;
  };
};
