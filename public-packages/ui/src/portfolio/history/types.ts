export type RevisionHistoryViewProps = {
  list: {
    retention: { count: number; days: number };
    currentRevision: number;
    revisions: readonly { revision: number; created_at: string }[];
  } | null;
  busy: boolean;
  error: string;
  notice: string;
  selected: string;
  onSelect: (value: string) => void;
  onInspect: () => void;
  review: { revision: number; before: unknown; after: unknown } | null;
  stale: boolean;
  onRestore: () => void;
  onCancel: () => void;
};
