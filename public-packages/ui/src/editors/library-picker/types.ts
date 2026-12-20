import type { ReactNode } from "react";

export type LibraryPickerItem = {
  id: string;
  title: string;
  description?: string;
  content: ReactNode;
  thumbnail?: ReactNode;
  previewLabel?: string;
};

export type LibraryPickerProps = {
  items: readonly LibraryPickerItem[];
  resultsLabel: string;
  initialSelection?: string;
  className?: string;
} & (
  | {
      mode?: "catalog";
      filterLabel: string;
      emptyMessage: string;
      previewTitle?: string;
      footer?: ReactNode;
    }
  | { mode: "editor" }
);
