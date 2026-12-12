import { Badge } from "../../../core/badge";

export interface SetLogRowProps {
  detail: string;
  label: string;
  state: string;
}

export function SetLogRow({ label, detail, state }: SetLogRowProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-sm gap-y-xs py-xs text-sm">
      <span className="font-semibold">{label}</span>
      <span className="min-w-0 flex-1 text-muted-foreground wrap-anywhere">{detail}</span>
      <Badge variant="secondary">{state}</Badge>
    </div>
  );
}
