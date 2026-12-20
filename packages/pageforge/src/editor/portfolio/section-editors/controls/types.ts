import type { AuthorableSectionType, CustomSection } from "@internal/types";

import type { SectionEditorProps } from "../types";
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
