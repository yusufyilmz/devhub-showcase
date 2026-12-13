import { cn } from "cn";

import { Card } from "../../../cards";
export type MilestoneProps = {
  month?: string;
  period: string;
  title: string;
  body?: string;
  showMonth?: boolean;
  railAfter?: boolean;
  layout: "column" | "row";
  emphasis?: "none" | "current";
};
export function Milestone({
  month,
  period,
  title,
  body,
  showMonth = true,
  railAfter = true,
  layout,
  emphasis = "none",
}: MilestoneProps) {
  const row = layout === "row";
  return (
    <article
      aria-current={emphasis === "current" ? "step" : undefined}
      className={cn("grid min-w-0 items-start gap-3", row && "grid-cols-[2.5rem_1fr]")}
    >
      <div className={cn("relative flex items-center gap-2", row && "h-full flex-col")}>
        <span
          aria-hidden="true"
          className={cn(
            "z-1 size-2.5 shrink-0 rounded-full bg-muted-foreground",
            emphasis === "current" && "bg-primary ring-2 ring-primary/40",
          )}
        />
        {showMonth && month && (
          <span className="z-1 bg-background font-mono text-xs text-muted-foreground">{month}</span>
        )}
        {railAfter && (
          <span
            aria-hidden="true"
            className={cn("bg-border", row ? "min-h-4 w-px grow" : "h-px grow")}
          />
        )}
      </div>
      <Card
        className={cn("min-w-0 gap-2 p-5", emphasis === "current" && "border-primary/70")}
        interaction="static"
        layout="plain"
        surface="portfolio"
      >
        <p className="font-mono text-xs tracking-wide text-muted-foreground">{period}</p>
        <h3 className="text-lg font-semibold">{title}</h3>
        {body && <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>}
      </Card>
    </article>
  );
}
