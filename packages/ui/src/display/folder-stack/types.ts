import type { ReactNode } from "react";

export type FolderStackDirection = "vertical" | "horizontal";

export type FolderStackEntry = {
  id: string;
  title: string;
  metadata?: string;
  content: ReactNode;
};

export type FolderStackProps = {
  direction?: FolderStackDirection;
  entries: readonly FolderStackEntry[];
  label: string;
  resetLabel: string;
};
