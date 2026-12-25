import type { ReactNode } from "react";

export type SearchFilters = {
  title: string;
  keywords: string;
  country: string;
  location: string;
  workplace: string;
  experience: string;
  employment: string;
  minimum: number | null;
  maximum: number | null;
  currency: string;
  preferredCompanies: string;
  excludedCompanies: string;
  excludedKeywords: string;
  sponsorship: boolean;
  postedDays: number;
};

export type SearchSettings = {
  name: string;
  filters: SearchFilters;
  hours: number;
  threshold: number;
  enabled: boolean;
};
export type Search = Omit<SearchSettings, "filters"> & {
  id: string;
  filters?: SearchFilters;
  due_at: string;
};
export type Listing = {
  title: string;
  company: string;
  location: string;
  description: string;
  source: string;
  url?: string;
  minimum: number | null;
  maximum: number | null;
  currency: string;
  date: string | null;
  dateKind: "posted" | "updated";
};
export type Match = {
  id: string;
  listing: Listing;
  score: number | null;
  state: string;
  notified_at: string | null;
  importedAt?: string;
  explanation: { reason: string; matchedSkills: string[]; missingRequirements: string[] };
};
export type Draft = {
  summary: string;
  coverLetter: string;
  answers: { question: string; answer: string }[];
};
export type LinkedInAlerts = {
  address: string | null;
  jobs: { id: string; sourceId: string; title: string; url: string }[];
};

export type JobsData = {
  linkedInAlerts: LinkedInAlerts | null;
  searches: Search[];
  jobs: Match[];
  runs: {
    id: string;
    search_id: string;
    created_at: string;
    examined: number;
    matched: number;
    issues: string[];
  }[];
  applications: { id: string; listing: Listing; status: string; draft: Draft | null }[];
};
export type JobTrackerLabels = Record<
  | "applied"
  | "dismissed"
  | "empty"
  | "interview"
  | "markApplied"
  | "markInterview"
  | "note"
  | "offer"
  | "open"
  | "opened"
  | "original"
  | "preparing"
  | "rejected"
  | "saved"
  | "tab"
  | "title"
  | "unavailable"
  | "withdrawn",
  string
>;
export type JobTrackerGroups = Record<
  "applied" | "interview" | "saved",
  readonly { id: string; listing: { title: string; company: string } }[]
>;
export type JobActions = {
  onOpen: (id: string) => void;
  onDraft: (id: string) => void;
  onEditDraft: (id: string, fields: FormData, draft: Draft) => void;
  onStateChange: (id: string, state: string) => void;
  onStatusChange: (id: string, status: string) => void;
  onRefresh: () => void;
  onForwardingChange: (enabled: boolean) => void;
  onReviewAlert: (id: string, form: FormData) => void;
  onDiscardAlert: (id: string) => void;
  onSaveSearch: (id: string | undefined, form: FormData) => Promise<boolean>;
  onDeleteSearch: (id: string) => void;
};
export type JobsDashboardProps = {
  initialTab?: "discover" | "saved" | "tracker" | "applications" | "settings" | "linkedin";
  data: JobsData;
  busy: boolean;
  feedback: string;
  actions: JobActions;
  text: JobTrackerLabels;
  groups: JobTrackerGroups;
  baseCvUrl: string;
  cvUrl: (id: string) => string;
  notificationPreferences?: ReactNode;
  push?: ((enabled: boolean) => void) | null;
  statuses: readonly string[];
};

export type JobInterviewPrepProps = {
  pending: boolean;
  overLimit: boolean;
  onGenerate: () => void;
  error: string;
  prep?: { summary: string; gaps: string[]; questions: string[] };
};
