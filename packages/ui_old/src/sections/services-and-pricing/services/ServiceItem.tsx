import type { ReactNode } from "react";

import { ChevronDown } from "lucide-react";

import { Card } from "../../../cards";

export function ServiceItem({
  title,
  body,
  action,
  style = "card",
}: {
  title: string;
  body: ReactNode;
  action?: ReactNode;
  style?: "card" | "list" | "disclosure-open" | "disclosure-closed";
}) {
  const content = (
    <div className="grid min-w-0 gap-2">
      <p className="m-0 text-muted-foreground">{body}</p>
      {action}
    </div>
  );
  const heading = <h3 className="m-0 text-xl font-semibold">{title}</h3>;
  if (style === "disclosure-open" || style === "disclosure-closed")
    return (
      <Card asChild interaction="static" layout="plain">
        <details className="group p-md" open={style === "disclosure-open"}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-md rounded-sm focus-visible:outline-2 focus-visible:outline-ring">
            <span className="text-xl font-semibold">{title}</span>
            <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
          </summary>
          <div className="pt-sm">{content}</div>
        </details>
      </Card>
    );
  if (style === "list")
    return (
      <article className="grid min-w-0 gap-xs border-t border-border py-md">
        {heading}
        {content}
      </article>
    );
  return (
    <Card asChild interaction="static" layout="plain">
      <article className="grid min-w-0 gap-xs p-md">
        <div aria-hidden="true" className="mb-xs h-0.5 w-8 bg-primary" />
        {heading}
        {content}
      </article>
    </Card>
  );
}
