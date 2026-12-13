import { cn } from "cn";

import { Card } from "../../../cards";
export type RoleEntryProps = {
  period: string;
  role: string;
  employer?: string;
  body?: string;
  showEmployer?: boolean;
  railAbove?: boolean;
  railBelow?: boolean;
  layout?: "wide" | "narrow";
};
export function RoleEntry({
  period,
  role,
  employer,
  body,
  showEmployer = true,
  railAbove = true,
  railBelow = true,
  layout,
}: RoleEntryProps) {
  return (
    <article
      className="@container grid grid-cols-[1.25rem_1fr] gap-3 text-foreground"
      data-layout={layout}
    >
      <div aria-hidden="true" className="relative grid justify-items-center">
        {railAbove && <span className="absolute top-0 h-9 w-px bg-border" />}
        <span className="relative mt-8 size-2.5 rounded-full bg-primary" />
        {railBelow && <span className="absolute inset-y-10 bottom-0 w-px bg-border" />}
      </div>
      <Card
        className={cn(
          "my-3 grid content-start gap-3 p-5",
          layout !== "narrow" && "@min-[38rem]:p-8",
        )}
        interaction="static"
        layout="plain"
        surface="portfolio"
      >
        <p className="font-mono text-xs tracking-wide text-primary">{period}</p>
        <h3 className="text-xl font-semibold">{role}</h3>
        {showEmployer && employer && <p className="font-medium">{employer}</p>}
        {body && <p className="leading-relaxed text-muted-foreground">{body}</p>}
      </Card>
    </article>
  );
}
