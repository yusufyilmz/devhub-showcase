import type { ReactNode } from "react";

import type { AuthorableSectionType, CustomSection } from "@internal/types";

import type { SectionEditorProps } from "../../sections/types";
export type ItemFieldsOptions = {
  item: CustomSection["items"][number];
  onChange: (item: CustomSection["items"][number]) => void;
  type: AuthorableSectionType;
  view: string;
};

export type OptionsEditorOptions = SectionEditorProps & { type: AuthorableSectionType };

export type SourceEditorOptions = SectionEditorProps & { type: AuthorableSectionType };

export type SectionContentEditorOptions = SectionEditorProps & {
  type: AuthorableSectionType;
};

export interface CollectionEditorProps<T extends { id: string }> {
  collapsible?: boolean;
  create: () => NoInfer<T>;
  getSummary?: (item: T) => string;
  getTitle: (item: T) => string;
  items: T[];
  maxItems?: number;
  onChange: (items: T[]) => void;
  onRemove?: (item: T) => void;
  render: (item: T, change: (item: T) => void) => ReactNode;
  title: string;
}
export interface CollectionEditorItem {
  id: string;
}
