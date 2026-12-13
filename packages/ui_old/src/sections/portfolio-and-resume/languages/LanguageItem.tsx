import type { ReactNode } from "react";

import { Languages as LanguagesIcon } from "lucide-react";

import { Card } from "../../../cards";

export function LanguageItem({ language, level }: { language: string; level?: ReactNode }) {
  return (
    <Card asChild interaction="static" layout="plain" surface="portfolio">
      <article className="flex min-w-0 flex-row items-center gap-md border-border/75 p-md">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
          <LanguagesIcon aria-hidden="true" className="size-5" />
        </span>
        <div className="flex min-w-0 flex-col items-start gap-xs">
          <h3 className="m-0 wrap-anywhere text-lg font-semibold leading-snug">{language}</h3>
          <div className="min-w-0 text-sm text-muted-foreground wrap-anywhere empty:hidden [&_p]:m-0">
            {level}
          </div>
        </div>
      </article>
    </Card>
  );
}
