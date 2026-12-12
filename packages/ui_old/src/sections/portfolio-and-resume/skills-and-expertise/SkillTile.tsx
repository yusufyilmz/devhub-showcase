import { cn } from "cn";

import { Card } from "../../../cards";
export type SkillTileProps = {
  title: string;
  body?: string;
  mark?: string;
  showMark?: boolean;
  layout?: "wide" | "narrow";
};
export function SkillTile({ title, body, mark, showMark = true, layout }: SkillTileProps) {
  return (
    <Card asChild interaction="static" layout="plain" surface="portfolio">
      <article
        className={cn(
          "min-w-0 content-start items-start gap-3 p-5 text-foreground",
          layout === "narrow" ? "grid grid-cols-[auto_1fr]" : "grid",
        )}
      >
        {mark && showMark && (
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-lg bg-primary/10 font-mono text-sm text-primary"
          >
            {mark}
          </span>
        )}
        <div className="grid min-w-0 gap-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          {body && <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>}
        </div>
      </article>
    </Card>
  );
}
