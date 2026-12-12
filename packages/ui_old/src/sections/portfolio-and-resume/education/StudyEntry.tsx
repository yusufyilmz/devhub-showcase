import { cn } from "cn";
export type StudyEntryProps = {
  period: string;
  title: string;
  body?: string;
  layout?: "wide" | "narrow";
};
export function StudyEntry({ period, title, body, layout }: StudyEntryProps) {
  return (
    <article className="@container min-w-0 border-t border-border text-foreground">
      <div
        className={cn(
          "grid items-start gap-3 py-5",
          layout !== "narrow" && "@min-[38rem]:grid-cols-[minmax(9rem,1fr)_3fr] @min-[38rem]:py-7",
        )}
      >
        <p className="font-mono text-sm text-muted-foreground">{period}</p>
        <div className="grid gap-2">
          <h3 className="text-xl font-semibold">{title}</h3>
          {body && <p className="leading-relaxed text-muted-foreground">{body}</p>}
        </div>
      </div>
    </article>
  );
}
