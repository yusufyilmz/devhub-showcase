import type { CvVariant, PortfolioProfile } from "@internal/types";
export type CvLibrary = { variants: CvVariant[]; revision: number };
export type InterviewPrepRequest = { job: string; evidence: { title: string; facts: string[] }[] };
export type InterviewPrep = { gaps: string[]; questions: string[]; summary: string };
export type RequestInterviewPrep = (
  input: InterviewPrepRequest,
  signal: AbortSignal,
) => Promise<InterviewPrep>;
export type CvVersionsProps = {
  profile: PortfolioProfile;
  sourceRevision: number;
  load: () => Promise<CvLibrary>;
  save: (library: CvLibrary) => Promise<CvLibrary>;
  downloadHref: (id: string) => string;
  requestInterviewPrep?: RequestInterviewPrep;
};
export type CvVersionFieldsProps = { variant: CvVariant; onChange: (variant: CvVariant) => void };
export type CvJobReviewProps = {
  variant: CvVariant;
  onCreate: (variant: CvVariant) => void;
  disabled: boolean;
  requestInterviewPrep?: RequestInterviewPrep;
};

export type CvLibraryResult =
  | { ok: true; revision: number; variants: CvVariant[] }
  | { ok: false; error: string };

/** Server-backed CV version operations an app passes to its CV versions screen. */
export type CvLibraryActions = {
  load: () => Promise<CvLibraryResult>;
  save: (input: { revision: number; variants: CvVariant[] }) => Promise<CvLibraryResult>;
};
