import type { ReactNode } from "react";

type Comparison = { before: unknown; after: unknown };
export type PublicationControlsProps = {
  message: string;
  publishedHref?: string;
  dirty: boolean;
  stale: boolean;
  error: string;
  busy: boolean;
  refreshDisabled: boolean;
  onRefresh: () => void;
  blocked: boolean;
  onReview: () => void;
  revision: number;
  comparison?: { website: Comparison; cv: Comparison };
  requiresPassword: boolean;
  password: string;
  onPasswordChange: (password: string) => void;
  publishDisabled: boolean;
  onPublish: () => void;
  onCancel: () => void;
  schedule?: ReactNode;
  onWithdraw: () => void;
};
export type PublicationScheduleViewProps = {
  records: readonly {
    id: string;
    revision: number;
    username: string;
    state: string;
    run_at: string;
    timezone: string;
    error: string | null;
    cancellable: boolean;
  }[];
  revision: number;
  busy: boolean;
  error: string;
  onRefresh: () => void;
  onCancel: (id: string) => void;
  reviewing: boolean;
  timezone: string;
  local: string;
  onLocalChange: (local: string) => void;
  instant?: string | null;
  confirmDisabled: boolean;
  onConfirm: () => void;
};
