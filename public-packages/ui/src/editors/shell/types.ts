import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

export type EditorNavigationGroup = {
  label: string;
  items: readonly string[];
};

export type EditorWorkspaceProps = {
  mobile?: boolean;
  active: string;
  actions?: ReactNode;
  notice?: ReactNode;
  view?: "edit" | "preview";
  onViewChange?: (view: "edit" | "preview") => void;
  groups: readonly EditorNavigationGroup[];
  heading?: ReactNode;
  sectionIcons?: Readonly<Record<string, LucideIcon>>;
  username: string;
  disabled?: boolean;
  locked?: boolean;
  onNavigate: (section: string) => void;
  preview: ReactNode;
  children: ReactNode;
};

export type DraftPreviewPaneProps = {
  cv: ReactNode;
  children: ReactNode;
  downloadHref?: string;
};
