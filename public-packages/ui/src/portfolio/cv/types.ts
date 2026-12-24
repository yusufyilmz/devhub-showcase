import type { ReactNode } from "react";

type CvLayoutOption = { id: string; name: string };
type CvPreferences = {
  fontSize: 9 | 10 | 11;
  includeLanguages: boolean;
  includeProjects: boolean;
  pageSize: "A4" | "LETTER";
  showEmail: boolean;
  showPhone: boolean;
};
export type CvSettingsEditorProps = {
  settings: CvPreferences;
  layout: string;
  layouts: readonly CvLayoutOption[];
  onLayoutChange: (layout: string) => void;
  onChange: (change: Partial<CvPreferences>) => void;
};
export type CvVersionsEditorProps = {
  error: string;
  createDisabled: boolean;
  onCreate: () => void;
  busy: boolean;
  selected: string;
  onSelect: (id: string) => void;
  variants: readonly { id: string; name: string }[];
  variant?: { sourceRevision: number };
  sourceRevision: number;
  onDuplicate: () => void;
  onRemove: () => void;
  children: ReactNode;
  downloadHref?: string;
  dirty: boolean;
  onSave: () => void;
};
export type CvJobReviewViewProps = {
  job: string;
  onJobChange: (job: string) => void;
  disabled: boolean;
  onReview: () => void;
  review?: readonly { key: string; title: string; matched: string[] }[];
  selected: string[];
  onSelect: (selected: string[]) => void;
  onCreate: () => void;
  children?: ReactNode;
};
export type CvVersionFieldsViewProps = {
  name: string;
  onNameChange: (name: string) => void;
  title: string;
  onTitleChange: (title: string) => void;
  summary: string;
  onSummaryChange: (summary: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
  layout: string;
  layouts: readonly CvLayoutOption[];
  onLayoutChange: (layout: string) => void;
  children?: ReactNode;
  order: readonly string[];
  onMoveUp: (index: number) => void;
  items: readonly { key: string; label: string; action: string; onExclude: () => void }[];
};

export type CvContentPreviewProps = {
  name: string;
  title: string;
  contact: string;
  summary: string;
  experienceLabel: string;
  experiences: {
    id: string;
    company: string;
    position: string;
    period: string;
    achievements: string[];
  }[];
  projects: { id: string; name: string; description: string; skills: string[] }[];
  education: { id: string; institution: string; degree: string; field: string; period: string }[];
  skills: Record<string, string[]>;
  languages: { id: string; language: string; proficiency: string }[];
};
