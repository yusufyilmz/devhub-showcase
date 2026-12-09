"use client";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";

import { Card } from "../../components/card";
import type { SectionItem } from "./types";

export function SectionItemCard({
  accordion = false,
  className,
  item,
}: {
  accordion?: boolean;
  className?: string;
  item: SectionItem;
}) {
  if (accordion) {
    return (
      <Card className={cn("gap-0 py-0", className)}>
        <details className="group/details px-4 py-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-1 font-semibold group-open/details:mb-2 [&::-webkit-details-marker]:hidden">
            <span>{item.title}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-theme group-open/details:rotate-180"
            />
          </summary>
          <div className="pb-2 text-sm leading-relaxed text-muted-foreground [&_p]:m-0">
            {item.content}
          </div>
        </details>
      </Card>
    );
  }

  return (
    <Card className={cn("h-full gap-2 p-4", className)} interactive>
      <h3 className="m-0 text-base leading-snug font-semibold">{item.title}</h3>
      <div className="text-sm leading-relaxed text-muted-foreground [&_p]:m-0">{item.content}</div>
    </Card>
  );
}
