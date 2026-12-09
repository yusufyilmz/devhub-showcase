import { cn } from "cn";

import { type AuctionStatusTone, StatusIndicator } from "../../components/status-indicator";

export function AuctionStatusIcon({
  className,
  label,
  tone,
}: {
  className?: string;
  label: string;
  tone: AuctionStatusTone;
}) {
  return (
    <span className={cn("group/status relative inline-flex", className)}>
      <span
        aria-label={label}
        className="grid size-9 place-items-center rounded-full border border-border/70 bg-card/90 shadow-sm backdrop-blur-sm"
        role="img"
      >
        <StatusIndicator size="md" tone={tone} />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-full z-20 ml-2 -translate-y-1/2 rounded-full border border-border/70 bg-card/95 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-foreground opacity-0 shadow-sm transition-opacity duration-theme group-hover/status:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
