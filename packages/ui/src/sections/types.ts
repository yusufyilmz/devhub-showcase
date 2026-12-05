import type {
  AuthorableSectionType,
  CustomSection,
  Language,
  SectionSourceField,
} from "@shared/config";

export type ItemMediaOptions = {
  item: CustomSection["items"][number];
  video: boolean;
  language?: SectionProps["language"];
};

export type ItemContentOptions = {
  item: CustomSection["items"][number];
  quote?: boolean;
  hideLink?: boolean;
  hideMedia?: boolean;
  hideMetadata?: boolean;
  video?: boolean;
  language?: SectionProps["language"];
};

export type CollectionViewOptions = SectionProps & { type: AuthorableSectionType };

export type SpecialViewOptions = SectionProps & { type: AuthorableSectionType };

export type SectionProps = {
  section: CustomSection;
  language?: Language;
  preview?: boolean;
  anchors?: { id: string; title: string }[];
};
export type SectionEditorProps = {
  section: CustomSection;
  onChange: (section: CustomSection) => void;
  sourceItems?: Partial<Record<SectionSourceField, { id: string; title: string }[]>>;
};
