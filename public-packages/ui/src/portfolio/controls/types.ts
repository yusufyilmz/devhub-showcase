import type { ComponentProps, ReactNode } from "react";
export type PortfolioSourcesProps = {
  sources: readonly { label: string; href: string }[];
  compact?: boolean;
};
export type ProposalComparisonProps = { before: unknown; after: unknown };
export type EditorFieldProps = {
  label: string;
  hint?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: ComponentProps<"input">["type"];
  required?: boolean;
  multiline?: boolean;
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

export type ProfileDetails = {
  about: string[];
  birthDate?: string;
  cvUrl?: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  name: string;
  phone: string;
  summary: string;
  title: string;
  website: string;
};
export type ProfileFieldsProps = {
  value: ProfileDetails;
  onChange: <K extends keyof ProfileDetails>(key: K, value: ProfileDetails[K]) => void;
  onImprove?: () => void;
};

export type LanguageSettingsProps<Id extends string> = {
  languages: readonly { id: Id; name: string }[];
  portfolio: Id;
  cv: Id;
  onPortfolioChange: (id: Id) => void;
  onCvChange: (id: Id) => void;
};

type Surface = "website" | "cv";
type Visibility = "public" | "unlisted" | "password";
export type FieldVisibilityProps<Key extends string> = {
  contactFields: readonly Key[];
  surfaces: readonly Surface[];
  visibility: Visibility;
  visible: (surface: Surface, key: Key) => boolean;
  onFieldChange: (surface: Surface, key: Key, checked: boolean) => void;
  onVisibilityChange: (visibility: Visibility) => void;
};
export type CompletionItem<Tab extends string> = {
  label: string;
  tab: Tab;
  complete: boolean;
  reason: string;
  essential: boolean;
};
export type EditorGuidanceProps<Tab extends string> = {
  items: readonly CompletionItem<Tab>[];
  onNavigate: (tab: Tab, label: string) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  disabled?: boolean;
};

export type PortfolioOption<Id extends string> = {
  id: Id;
  name: string;
  description: string;
  audience: string;
};
export type PortfolioTypePickerProps<Id extends string> = {
  options: readonly PortfolioOption<Id>[];
  value: Id;
  onChange: (id: Id) => void;
  legend?: string;
  description?: string;
  className?: string;
};
export type TemplatePickerProps = {
  templates: readonly { id: string; name: string; description: string; href: string }[];
  onSelect: (id: string) => void;
};
export type FooterLink = { id: string; href: string; label: string };
export type PortfolioFooterEditorProps = {
  description: string;
  placeholder: string;
  links: readonly FooterLink[];
  maxLinks: number;
  onAddLink: () => void;
  onLinksChange: (links: FooterLink[]) => void;
  onDescriptionChange: (description: string) => void;
};
export type GuidedOnboardingProps<Id extends string> = Pick<
  PortfolioTypePickerProps<Id>,
  "options" | "value" | "onChange"
> & {
  profession?: Id;
  onProfessionChange?: (profession: Id) => void;
  onContinue: () => void;
  onImport: () => void;
  onGoogleImport: () => void;
  onAskAssistant?: () => void;
  managed: boolean;
  children?: ReactNode;
  startStep?: "work" | "layout" | "start";
  onStartStep?: (step: "work" | "layout" | "start") => void;
  onOpen?: (step: "details" | "review") => void;
  reached?: number;
};
export type SetupNavigationProps = {
  disabled?: boolean;
  step: "details" | "review";
  onStep: (step: "details" | "review" | "done") => void;
  onImport: () => void;
  onManual: () => void;
  onAskAssistant?: () => void;
  onPreview?: () => void;
  onOpen?: (step: "work" | "layout" | "start") => void;
  canReview?: boolean;
  reached?: number;
};

export type CreatePortfolioFormProps<Id extends string> = {
  options: readonly { id: Id; name: string }[];
  name: string;
  email: string;
  username: string;
  layout: Id;
  busy: boolean;
  error?: string;
  importedName?: string;
  onLayoutChange: (id: Id) => void;
  onUsernameChange: (username: string) => void;
  onNameChange: (name: string) => void;
  onEmailChange: (email: string) => void;
  onImport: (file: File | undefined) => void;
  onClearImport: () => void;
  onSubmit: ComponentProps<"form">["onSubmit"];
};
